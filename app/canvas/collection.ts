import type { CanvasState, Variation } from "./model";
const initialState: CanvasState = { mode:"forma", material:"mineral", form:"fold", x:0, y:0, composition:"split", title:"", description:"" };

export type CompositionEntry = Variation & { origin: "studio" | "personal" };
export const studioCompositions: CompositionEntry[] = [
  { id: "studio:origin", name: "Origen", origin: "studio", state: { ...initialState, mode:"espacio", title:"La materia encuentra su forma.", description:"Una identidad de equilibrio entre naturaleza y tecnología." } },
  { id: "studio:signal", name: "Señal", origin: "studio", state: { ...initialState, mode:"espacio", form:"core", material:"cobre", composition:"immersive", title:"Todo comienza con un pulso.", description:"Una experiencia de presentación centrada en energía y presencia." } },
  { id: "studio:membrane", name: "Umbral", origin: "studio", state: { ...initialState, mode:"espacio", form:"ribbon", material:"perla", composition:"editorial", title:"Otra manera de mirar.", description:"Una composición de lectura donde la forma acompaña al contenido." } },
];
export function collectionEntries(variations: Variation[]): CompositionEntry[] {
  return [...studioCompositions, ...variations.map(v=>({...v,id:"personal:"+v.id,origin:"personal" as const}))];
}
export function previewState(draft: CanvasState, entries: CompositionEntry[], selected: string | null): CanvasState {
  return entries.find(e=>e.id===selected)?.state ?? draft;
}
