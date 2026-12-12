import {buildPortableHTML} from "./portable";
import {vertexSource,fragmentSource} from "./shader";
import {opticalProfile} from "./optics";
import {cameraFor} from "./spatial";
import {parseState,initialState,formIndex,materialIndex,sceneIndex} from "./model";
import type {CanvasState} from "./model";
export function exportPortableComposition(value:CanvasState){
 const state=parseState(value);if(!state)throw new Error("Composición inválida");
 // The export represents a content-bearing experience, with the chosen shape and material.
 const material=materialIndex(state.material),profile=opticalProfile(material);
 return buildPortableHTML({title:state.title||initialState.title,description:state.description||initialState.description,layout:state.composition,scene:sceneIndex("espacio"),form:formIndex(state.form),material,x:state.x,y:state.y,...cameraFor("espacio",state.composition),optics:[profile.roughness,profile.metallic,profile.iridescence,profile.coat],vertex:vertexSource,fragment:fragmentSource});
}
