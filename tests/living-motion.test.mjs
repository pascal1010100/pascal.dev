import { test } from "node:test";
import assert from "node:assert/strict";
import { springStep, createMotion, stepMotion, isSettled } from "../app/canvas/motion.ts";
test("El resorte depende del tiempo transcurrido, no de la frecuencia de cuadros",()=>{
 const axis={value:0,velocity:0};
 const once=springStep(axis,1,.1);
 let twice=springStep(axis,1,.05);twice=springStep(twice,1,.05);
 assert.ok(Math.abs(once.value-twice.value)<1e-12);
 assert.ok(Math.abs(once.velocity-twice.velocity)<1e-12);
});
test("Una transición converge y deja de moverse",()=>{
 let state={value:0,velocity:0};for(let i=0;i<240;i++)state=springStep(state,2,1/60);
 assert.deepEqual(state,{value:2,velocity:0});
});
test("Cambiar el destino conserva la velocidad y permite interrumpir",()=>{
 const state=springStep({value:0,velocity:0},1,.08);
 const reversed=springStep(state,-1,0);
 assert.deepEqual(reversed,state);
 let current=state;for(let i=0;i<240;i++)current=springStep(current,-1,1/60);
 assert.deepEqual(current,{value:-1,velocity:0});
});
test("Modo reducido o pausado salta al destino sin interpolación",()=>{
 const from={scene:0,material:0,x:0,y:0,form:0,camera:.69,zoom:1.1},to={scene:2,material:1,x:.5,y:-.5,form:2,camera:.3,zoom:.94};
 assert.ok(isSettled(stepMotion(createMotion(from),to,.016,true),to));
});
