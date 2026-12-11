import { Image } from "expo-image";
import { SymbolView } from "expo-symbols";
import { type Ref, useCallback, useImperativeHandle, useLayoutEffect, useState } from "react";
import { type LayoutChangeEvent, Platform, Pressable, StyleSheet, View } from "react-native";
import { GestureDetector, usePanGesture, usePinchGesture, useSimultaneousGestures } from "react-native-gesture-handler";
import Animated, {
  cancelAnimation,
  useAnimatedReaction,
  useAnimatedStyle,
  useSharedValue,
  withDecay,
} from "react-native-reanimated";
import { scheduleOnRN } from "react-native-worklets";

import { fitView, type MapPadding, type MapView, type Place, TILE, toWorld } from "@/lib/map";
import { symbolProps } from "@/lib/symbols";
import { palette, type Tone } from "@/lib/theme";

export type MapPin = { key: string; place: Place; tones: Tone[]; label: string };
export type VarnaMapHandle = { zoomBy: (steps: number) => void };

type Props = {
  ref?: Ref<VarnaMapHandle>;
  pins: MapPin[];
  /** The places the opening view takes in; the pins can then change without the map moving. */
  frame: Place[];
  selectedKey: string | null;
  onSelect: (key: string) => void;
  /** Room the opening view leaves around the pins for what floats over the map. */
  padding: MapPadding;
  /** The colour shown while a piece of the map is still loading. */
  ground: string;
};

const MIN_ZOOM = 12;
const MAX_ZOOM = 18;
const OPENING_MAX_ZOOM = 16;
// How far the map moves before the pieces around the new centre are fetched.
const STEP = 96;
// The map stays on Varna: its centre cannot leave this box (north-west and south-east corners).
const EDGE = {
  min: toWorld({ latitude: 43.27, longitude: 27.82 }),
  max: toWorld({ latitude: 43.14, longitude: 28.05 }),
};
// OpenStreetMap asks apps to say who they are.
const tileHeaders = Platform.OS === "web" ? undefined : { "User-Agent": "VarnaDayAndNight/1.0 (phone app)" };

function clamp(value: number, min: number, max: number) {
  "worklet";
  return Math.min(max, Math.max(min, value));
}

/**
 * A street map of Varna drawn from OpenStreetMap tiles, with a pin for each place. It needs no map module on the
 * phone: drag to move, pinch or use `zoomBy` to zoom.
 */
export function VarnaMap({ ref, pins, frame, selectedKey, onSelect, padding, ground }: Props) {
  const [size, setSize] = useState<{ w: number; h: number } | null>(null);
  // Where the map was centred when the zoom last changed; dragging moves the layer, not this.
  const [view, setView] = useState<MapView | null>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const tx = useSharedValue(0);
  const ty = useSharedValue(0);
  const scale = useSharedValue(1);
  const zoom = useSharedValue(14);
  const limits = useSharedValue({ minX: 0, maxX: 0, minY: 0, maxY: 0 });

  useLayoutEffect(() => {
    if (!view) return;
    const world = TILE * 2 ** view.zoom;
    cancelAnimation(tx);
    cancelAnimation(ty);
    tx.value = 0;
    ty.value = 0;
    scale.value = 1;
    zoom.value = view.zoom;
    limits.value = {
      minX: (view.u - EDGE.max.u) * world,
      maxX: (view.u - EDGE.min.u) * world,
      minY: (view.v - EDGE.max.v) * world,
      maxY: (view.v - EDGE.min.v) * world,
    };
    setOffset({ x: 0, y: 0 });
  }, [view, tx, ty, scale, zoom, limits]);

  const rezoom = useCallback((steps: number, x: number, y: number) => {
    setView((current) => {
      if (!current) return current;
      const world = TILE * 2 ** current.zoom;
      return {
        zoom: clamp(current.zoom + steps, MIN_ZOOM, MAX_ZOOM),
        u: clamp(current.u - x / world, EDGE.min.u, EDGE.max.u),
        v: clamp(current.v - y / world, EDGE.min.v, EDGE.max.v),
      };
    });
  }, []);
  const moved = useCallback((x: number, y: number) => setOffset({ x, y }), []);

  useImperativeHandle(ref, () => ({ zoomBy: (steps) => rezoom(steps, tx.value, ty.value) }), [rezoom, tx, ty]);

  const pan = usePanGesture({
    onBegin: () => {
      cancelAnimation(tx);
      cancelAnimation(ty);
    },
    onUpdate: (e) => {
      const edge = limits.value;
      tx.value = clamp(tx.value + e.changeX / scale.value, edge.minX, edge.maxX);
      ty.value = clamp(ty.value + e.changeY / scale.value, edge.minY, edge.maxY);
    },
    onDeactivate: (e) => {
      const edge = limits.value;
      tx.value = withDecay({ velocity: e.velocityX, clamp: [edge.minX, edge.maxX] });
      ty.value = withDecay({ velocity: e.velocityY, clamp: [edge.minY, edge.maxY] });
    },
  });
  const pinch = usePinchGesture({
    onUpdate: (e) => {
      scale.value = clamp(e.scale, 2 ** (MIN_ZOOM - zoom.value), 2 ** (MAX_ZOOM - zoom.value));
    },
    onDeactivate: () => {
      scheduleOnRN(rezoom, Math.log2(scale.value), tx.value, ty.value);
    },
  });
  const gesture = useSimultaneousGestures(pan, pinch);

  useAnimatedReaction(
    () => ({ x: Math.round(tx.value / STEP) * STEP, y: Math.round(ty.value / STEP) * STEP }),
    (now, before) => {
      if (!before || now.x !== before.x || now.y !== before.y) scheduleOnRN(moved, now.x, now.y);
    },
  );

  // Scale last in the list so a pinch grows the map from the middle of the screen.
  const layer = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }, { translateX: tx.value }, { translateY: ty.value }],
  }));

  const onLayout = (e: LayoutChangeEvent) => {
    const { width, height } = e.nativeEvent.layout;
    if (width === 0 || height === 0) return;
    setSize({ w: width, h: height });
    setView((current) => current ?? fitView(frame, width, height, padding, OPENING_MAX_ZOOM));
  };

  const tiles: { key: string; uri: string; left: number; top: number; side: number }[] = [];
  let world = 0;
  if (size && view) {
    world = TILE * 2 ** view.zoom;
    const level = Math.round(view.zoom);
    const count = 2 ** level;
    const side = world / count;
    const centreX = view.u * world - offset.x;
    const centreY = view.v * world - offset.y;
    const firstX = Math.floor((centreX - size.w / 2) / side) - 1;
    const lastX = Math.floor((centreX + size.w / 2) / side) + 1;
    const firstY = Math.floor((centreY - size.h / 2) / side) - 1;
    const lastY = Math.floor((centreY + size.h / 2) / side) + 1;
    for (let y = Math.max(0, firstY); y <= Math.min(count - 1, lastY); y++) {
      for (let x = Math.max(0, firstX); x <= Math.min(count - 1, lastX); x++) {
        tiles.push({
          key: `${level}/${x}/${y}`,
          uri: `https://tile.openstreetmap.org/${level}/${x}/${y}.png`,
          left: Math.floor(x * side - view.u * world + size.w / 2),
          top: Math.floor(y * side - view.v * world + size.h / 2),
          // One point of overlap hides the seams between pieces at in-between zooms.
          side: Math.ceil(side) + 1,
        });
      }
    }
  }

  return (
    <GestureDetector gesture={gesture}>
      <View onLayout={onLayout} style={{ flex: 1, overflow: "hidden", backgroundColor: ground }}>
        {size && view ? (
          <Animated.View style={[StyleSheet.absoluteFill, layer]}>
            {tiles.map((tile) => (
              <Image
                key={tile.key}
                source={{ uri: tile.uri, headers: tileHeaders }}
                cachePolicy="disk"
                accessible={false}
                style={{
                  position: "absolute",
                  left: tile.left,
                  top: tile.top,
                  width: tile.side,
                  height: tile.side,
                  pointerEvents: "none",
                }}
              />
            ))}
            {pins.map((pin) => {
              const point = toWorld(pin.place);
              const selected = pin.key === selectedKey;
              return (
                <Pressable
                  key={pin.key}
                  accessibilityRole="button"
                  accessibilityLabel={pin.label}
                  accessibilityState={{ selected }}
                  aria-selected={selected}
                  onPress={() => onSelect(pin.key)}
                  className="active:opacity-80"
                  style={{
                    position: "absolute",
                    left: (point.u - view.u) * world + size.w / 2 - 22,
                    top: (point.v - view.v) * world + size.h / 2 - 22,
                    width: 44,
                    height: 44,
                    alignItems: "center",
                    justifyContent: "center",
                    zIndex: selected ? 2 : 1,
                  }}
                >
                  <PinMark tones={pin.tones} size={selected ? 40 : 28} />
                </Pressable>
              );
            })}
          </Animated.View>
        ) : null}
      </View>
    </GestureDetector>
  );
}

/** A round mark in the colours of its page: a sun on harbour blue for the day, a moon on night indigo for the night. */
export function PinMark({ tones, size }: { tones: Tone[]; size: number }) {
  const day = tones.includes("day");
  const night = tones.includes("night");
  const icon = Math.round(size * 0.58);
  return (
    <View
      style={{
        width: size,
        height: size,
        borderRadius: size / 2,
        borderWidth: 2,
        borderColor: palette.light.card,
        backgroundColor: night ? palette.dark.background : palette.light.primary,
        alignItems: "center",
        justifyContent: "center",
        overflow: "hidden",
      }}
    >
      {day && night ? (
        // A place with both: half day blue, half night indigo.
        <View style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: "50%", backgroundColor: palette.light.primary }} />
      ) : (
        <SymbolView
          {...symbolProps(night ? "moon.fill" : "sun.max.fill")}
          size={icon}
          tintColor={night ? palette.dark.primary : palette.light.primaryForeground}
          style={{ width: icon, height: icon }}
        />
      )}
    </View>
  );
}
