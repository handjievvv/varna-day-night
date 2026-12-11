export type Place = { latitude: number; longitude: number };
export type MapView = { zoom: number; u: number; v: number };
export type MapPadding = { top: number; right: number; bottom: number; left: number };

/** The side of one map tile at a whole zoom level, in points. */
export const TILE = 256;

/** A place as a fraction of the whole map of the world: `u` runs west to east, `v` north to south. */
export function toWorld(place: Place): { u: number; v: number } {
  const latitude = (place.latitude * Math.PI) / 180;
  return {
    u: (place.longitude + 180) / 360,
    v: (1 - Math.log(Math.tan(latitude) + 1 / Math.cos(latitude)) / Math.PI) / 2,
  };
}

/** The closest view that shows every place inside the padding of a `width` by `height` map. */
export function fitView(places: Place[], width: number, height: number, padding: MapPadding, maxZoom: number): MapView {
  const points = places.map(toWorld);
  const minU = Math.min(...points.map((point) => point.u));
  const maxU = Math.max(...points.map((point) => point.u));
  const minV = Math.min(...points.map((point) => point.v));
  const maxV = Math.max(...points.map((point) => point.v));
  const roomX = Math.max(1, width - padding.left - padding.right);
  const roomY = Math.max(1, height - padding.top - padding.bottom);
  const zoom = Math.min(
    maxZoom,
    Math.log2(roomX / (TILE * Math.max(maxU - minU, 1e-9))),
    Math.log2(roomY / (TILE * Math.max(maxV - minV, 1e-9))),
  );
  const world = TILE * 2 ** zoom;
  return {
    zoom,
    u: (minU + maxU) / 2 - (padding.left - padding.right) / 2 / world,
    v: (minV + maxV) / 2 - (padding.top - padding.bottom) / 2 / world,
  };
}
