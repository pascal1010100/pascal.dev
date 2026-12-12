import {test} from "node:test";
import assert from "node:assert/strict";
import {initialState,parseState} from "../app/canvas/model.ts";
import {studioCompositions,collectionEntries,previewState} from "../app/canvas/collection.ts";
test("Composiciones del estudio son estados válidos y diferentes",()=>{assert.equal(new Set(studioCompositions.map(e=>e.id)).size,3);for(const e of studioCompositions)assert.deepEqual(parseState(e.state),e.state);});
test("La previsualización no modifica el borrador",()=>{const draft={...initialState,title:"Personal"};const entries=collectionEntries([]);assert.equal(previewState(draft,entries,"studio:signal").form,"core");assert.equal(draft.title,"Personal");assert.equal(previewState(draft,entries,null),draft);});
test("Las creaciones personales tienen identificadores independientes",()=>{const entries=collectionEntries([{id:"studio:signal",name:"Personal",state:initialState}]);assert.equal(new Set(entries.map(e=>e.id)).size,4);assert.equal(entries.at(-1).origin,"personal");});
