import { expect, test } from "bun:test";

import { fitView, TILE, toWorld } from "./map";

const opera = { latitude: 43.2035052, longitude: 27.912229 };
const dolphinarium = { latitude: 43.2126971, longitude: 27.9434314 };
const seaStation = { latitude: 43.1965814, longitude: 27.9183581 };

test("east is further right and north is further up", () => {
  expect(toWorld(dolphinarium).u).toBeGreaterThan(toWorld(opera).u);
  expect(toWorld(dolphinarium).v).toBeLessThan(toWorld(opera).v);
});

test("the opening view shows every place inside the padding", () => {
  const width = 390;
  const height = 844;
  const padding = { top: 80, right: 32, bottom: 260, left: 32 };
  const view = fitView([opera, dolphinarium, seaStation], width, height, padding, 16);
  const world = TILE * 2 ** view.zoom;
  for (const place of [opera, dolphinarium, seaStation]) {
    const point = toWorld(place);
    const x = (point.u - view.u) * world + width / 2;
    const y = (point.v - view.v) * world + height / 2;
    expect(x).toBeGreaterThanOrEqual(padding.left - 0.5);
    expect(x).toBeLessThanOrEqual(width - padding.right + 0.5);
    expect(y).toBeGreaterThanOrEqual(padding.top - 0.5);
    expect(y).toBeLessThanOrEqual(height - padding.bottom + 0.5);
  }
});
