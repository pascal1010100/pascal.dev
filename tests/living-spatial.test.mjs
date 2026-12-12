import {test} from "node:test";
import assert from "node:assert/strict";
import {cameraFor,chapterFromHash} from "../app/canvas/spatial.ts";
test("Los capítulos conservan acceso directo y un destino seguro",()=>{assert.equal(chapterFromHash("#materia"),"materia");assert.equal(chapterFromHash("#espacio"),"espacio");assert.equal(chapterFromHash("#no-existe"),"forma");});
test("La cámara reencuadra la escena según la función",()=>{assert.ok(cameraFor("espacio","editorial").camera<.5);assert.ok(cameraFor("espacio","immersive").camera>.5);assert.ok(cameraFor("materia","split").zoom>cameraFor("forma","split").zoom);});
