import {test} from "node:test";
import assert from "node:assert/strict";
import {titleTokens,fieldContours,choreography} from "../app/canvas/artDirection.ts";
test("La tipografía conserva el texto completo y limita el desfase",()=>{const title="La forma  no es fija. Una experiencia viva.";const tokens=titleTokens(title);assert.equal(tokens.map(t=>t.text).join(""),title);assert.ok(tokens.every(t=>t.delay>=0&&t.delay<=choreography.maximumDelay));});
test("El campo atmosférico es determinista y cerrado",()=>{const paths=fieldContours();assert.equal(paths.length,18);assert.deepEqual(paths,fieldContours());assert.ok(paths.every(p=>p.startsWith("M")&&p.endsWith("Z")&&!/NaN|Infinity/.test(p)));});
