import {test} from "node:test";
import assert from "node:assert/strict";
import {particleCapacity,particleCount,workgroups,fieldShader} from "../app/canvas/fieldShader.js";
test("El campo respeta presupuesto de partículas y grupos",()=>{assert.equal(particleCount(390),1536);assert.equal(particleCount(1280),particleCapacity);assert.equal(workgroups(1536),24);assert.equal(workgroups(4096),64);assert.equal(workgroups(65),2);});
test("El shader contiene etapas de cálculo y representación",()=>{assert.match(fieldShader,/@compute @workgroup_size\(64\)/);assert.match(fieldShader,/@vertex/);assert.match(fieldShader,/@fragment/);assert.match(fieldShader,/var<storage, read_write>/);});
