import { test } from "node:test";
import assert from "node:assert/strict";
import { scenes, materials, compositions, initialState, sceneIndex, materialIndex, clampInput, parseState, parseVariations } from "../app/canvas/model.ts";
test("Los estados y materiales conservan sus índices",()=>{assert.deepEqual(scenes.map(s=>sceneIndex(s.id)),[0,1,2]);assert.deepEqual(materials.map(m=>materialIndex(m.id)),[0,1,2]);});
test("Los gestos se limitan al intervalo válido",()=>{assert.equal(clampInput(9),1);assert.equal(clampInput(-9),-1);assert.equal(clampInput(NaN),0);assert.equal(clampInput(.4),.4);});
test("Las tres composiciones son únicas",()=>assert.equal(new Set(compositions.map(c=>c.id)).size,3));
test("Una variación conserva el contenido, el material y el gesto",()=>{const state={...initialState,mode:"espacio",material:"cobre",composition:"immersive",x:.3,y:-.8,title:"Una aplicación"};assert.deepEqual(parseState(JSON.parse(JSON.stringify(state))),state);});
test("Estados incompatibles y entradas corruptas no se restauran",()=>{assert.equal(parseState(null),null);assert.equal(parseState({...initialState,mode:"otro"}),null);assert.equal(parseState({...initialState,x:Infinity}),null);assert.deepEqual(parseVariations({}),[]);});
test("Variaciones duplicadas se descartan y límites se aplican",()=>{const item={id:"1",name:"Prueba",state:{...initialState,x:5,title:"a".repeat(90)}};const result=parseVariations([item,item,{id:"2",name:"bad",state:null}]);assert.equal(result.length,1);assert.equal(result[0].state.x,1);assert.equal(result[0].state.title.length,80);});
