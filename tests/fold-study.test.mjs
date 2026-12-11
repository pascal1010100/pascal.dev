import { test } from "node:test";
import assert from "node:assert/strict";
import { baseline, createFold, fold } from "../app/laboratorio/foldGeometry.ts";
import { makeStrokes } from "../app/laboratorio/estudio/model.ts";

test("El estudio conserva exactamente la geometría de referencia", () => {
  assert.deepEqual(createFold(baseline), fold);
});

test("Los parámetros cambian la forma sin alterar el muestreo", () => {
  const result = createFold({ ...baseline, strands: 18, twist: 2 });
  assert.equal(result.length, 18);
  assert.equal(result[0].points.length, 211);
  assert.notDeepEqual(result[0].points, fold[0].points);
  for (const strand of result) for (const p of strand.points) assert.ok(Object.values(p).every(Number.isFinite));
});

test("El tratamiento vectorial tiene un trazo por fibra y la luz conserva todos los segmentos", () => {
  const geometry = createFold({ ...baseline, strands: 18 });
  assert.equal(makeStrokes(geometry, "color", 0).length, 18);
  const light = makeStrokes(geometry, "light", 0);
  assert.ok(light.length <= 10);
  assert.equal(light.reduce((n, s) => n + (s.d.match(/L/g) || []).length, 0), 18 * 210);
  assert.notDeepEqual(light, makeStrokes(geometry, "light", 90));
});
