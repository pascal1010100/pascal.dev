import {test} from "node:test";
import assert from "node:assert/strict";
import {forms,formIndex,initialState,parseState} from "../app/canvas/model.ts";
import {createMotion,stepMotion,isSettled} from "../app/canvas/motion.ts";
test("Tres formas persistentes con índices estables",()=>assert.deepEqual(forms.map(f=>formIndex(f.id)),[0,1,2]));
test("La configuración anterior se migra sin perder contenido",()=>{const {form,...legacy}=initialState;assert.deepEqual(parseState(legacy),initialState);assert.equal(parseState({...initialState,form:"unknown"}),null);assert.equal(parseState({...initialState,form:"ribbon"}).form,"ribbon");});
test("La transición geométrica es interrumpible y converge",()=>{const from={scene:0,material:0,x:0,y:0,form:0,camera:.69,zoom:1.1},target={...from,form:2};let m=createMotion(from);for(let i=0;i<20;i++)m=stepMotion(m,target,1/60,false);assert.ok(m.form.value>0&&m.form.value<2);for(let i=0;i<240;i++)m=stepMotion(m,from,1/60,false);assert.ok(isSettled(m,from));});
