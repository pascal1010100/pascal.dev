import {test} from "node:test";import assert from "node:assert/strict";import {fiberVertices,fiberBudget} from "../app/organism/fiberGeometry.js";
test("Fiber geometry deterministic, bounded and connected",()=>{const a=fiberVertices(2,3,4);assert.equal(a.length,2*3*4*8);assert.deepEqual(a,fiberVertices(2,3,4));assert.ok(a.every(Number.isFinite));assert.equal(a[4],a[8]);assert.throws(()=>fiberVertices(0,3,4),RangeError);});
test("Mobile budget lower than desktop",()=>assert.ok(fiberBudget(390)<fiberBudget(1280)));
