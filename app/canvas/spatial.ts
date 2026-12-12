import type { CompositionId, SceneId } from "./model";
export type CameraTarget = { camera: number; zoom: number };
export function cameraFor(mode: SceneId, composition: CompositionId): CameraTarget {
  if (mode === "forma") return { camera: .69, zoom: 1.10 };
  if (mode === "materia") return { camera: .70, zoom: 1.23 };
  if (composition === "editorial") return { camera: .30, zoom: .94 };
  if (composition === "immersive") return { camera: .68, zoom: 1.35 };
  return { camera: .70, zoom: 1.03 };
}
export function chapterFromHash(hash: string): SceneId {
  const id=hash.replace(/^#/,"");
  return id === "materia" || id === "espacio" ? id : "forma";
}
export const chapterDescriptions: Record<SceneId,string> = {forma:"Geometría viva",materia:"Luz y superficie",espacio:"Composición funcional"};

export function originCameraFor(mode:SceneId,composition:CompositionId):CameraTarget{if(mode==="forma")return {camera:.54,zoom:1.36};if(mode==="materia")return {camera:.55,zoom:1.40};if(composition==="editorial")return {camera:.30,zoom:1.02};return {camera:.57,zoom:composition==="immersive"?1.40:1.17};}
