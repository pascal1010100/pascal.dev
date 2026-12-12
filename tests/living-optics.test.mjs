import { test } from "node:test";
import assert from "node:assert/strict";
import { opticalProfile, opticalProfiles } from "../app/canvas/optics.ts";
test("Los materiales tienen respuestas ópticas distintas",()=>{
 assert.ok(opticalProfile(1).metallic > opticalProfile(0).metallic);
 assert.ok(opticalProfile(2).iridescence > opticalProfile(1).iridescence);
 assert.ok(opticalProfile(0).roughness > opticalProfile(1).roughness);
});
test("Transiciones ópticas interpolan sin saltos y limitan valores",()=>{
 assert.deepEqual(opticalProfile(-5),opticalProfiles[0]);
 assert.deepEqual(opticalProfile(7),opticalProfiles[2]);
 assert.deepEqual(opticalProfile(NaN),opticalProfiles[0]);
 assert.ok(Math.abs(opticalProfile(.5).metallic-.51)<1e-10);
 for(let i=0;i<=2;i+=.02)for(const v of Object.values(opticalProfile(i)))assert.ok(Number.isFinite(v)&&v>=0&&v<=1);
});
