import { test } from "node:test";
import assert from "node:assert/strict";
import { scenes, materials, sceneIndex, materialIndex, clampInput, works } from "../app/canvas/model.ts";
test("Los estados de experiencia y los materiales tienen índices estables",()=>{assert.deepEqual(scenes.map(s=>sceneIndex(s.id)),[0,1,2]);assert.deepEqual(materials.map(m=>materialIndex(m.id)),[0,1,2]);});
test("Los gestos se mantienen en un intervalo seguro",()=>{assert.equal(clampInput(9),1);assert.equal(clampInput(-9),-1);assert.equal(clampInput(NaN),0);assert.equal(clampInput(.4),.4);});
test("Los enlaces de investigación son únicos y locales",()=>{assert.equal(new Set(works.map(w=>w.href)).size,works.length);assert.ok(works.every(w=>w.href.startsWith("/laboratorio")));});
