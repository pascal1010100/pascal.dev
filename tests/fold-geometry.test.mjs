import { test } from "node:test";
import assert from "node:assert/strict";
import { fold } from "../app/laboratorio/foldGeometry.ts";

test("Pliegue conserva el número de fibras y muestras", () => {
  assert.equal(fold.length, 66);
  for (const strand of fold) assert.equal(strand.points.length, 211);
});

test("La geometría proyectada y sus normales son finitas", () => {
  for (const { hue, points } of fold) {
    assert.ok(Number.isFinite(hue));
    for (const { x, y, nx, ny, nz } of points) {
      assert.ok([x, y, nx, ny, nz].every(Number.isFinite));
      assert.ok(Math.abs(Math.hypot(nx, ny, nz) - 1) < 1e-8);
    }
  }
});

test("La paleta por fibra conserva los extremos y su orden", () => {
  assert.equal(fold[0].hue, 185);
  assert.equal(fold.at(-1).hue, 340);
  for (let i = 1; i < fold.length; i++) assert.ok(fold[i].hue > fold[i - 1].hue);
});
