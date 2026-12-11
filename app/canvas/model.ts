export const scenes = [
  { id: "forma", index: "01", name: "Forma", title: "La forma no es fija.", description: "Un organismo digital cambia de perspectiva con tu gesto.", note: "Geometría procedural · percepción" },
  { id: "materia", index: "02", name: "Materia", title: "La luz define la materia.", description: "Una misma estructura adquiere otra identidad cuando cambia su superficie.", note: "GLSL · materialidad óptica" },
  { id: "espacio", index: "03", name: "Espacio", title: "El contenido habita el espacio.", description: "Transforma el lienzo en una interfaz funcional sin abandonar su lenguaje visual.", note: "Composición · continuidad" },
] as const;
export type SceneId = typeof scenes[number]["id"];
export const materials = [
  { id: "mineral", name: "Mineral", color: "#9dc8b5", character: "Difusión mineral · reflejo suave" },
  { id: "cobre", name: "Cobre", color: "#d99a72", character: "Conductor · reflejos cálidos y concentrados" },
  { id: "perla", name: "Perla", color: "#e1d9ed", character: "Interferencia cromática · brillo angular" },
] as const;
export type MaterialId = typeof materials[number]["id"];
export function sceneIndex(id: SceneId) { return scenes.findIndex(s => s.id === id); }
export function materialIndex(id: MaterialId) { return materials.findIndex(m => m.id === id); }
export function clampInput(value: number) { return Number.isFinite(value) ? Math.max(-1, Math.min(1, value)) : 0; }

export const compositions = [
  { id: "split", name: "Equilibrio", description: "Imagen y contenido en diálogo." },
  { id: "immersive", name: "Inmersiva", description: "El arte toma el espacio; el contenido se superpone." },
  { id: "editorial", name: "Editorial", description: "La lectura ocupa el plano principal." },
] as const;
export type CompositionId = typeof compositions[number]["id"];
export const forms = [
  { id: "fold", name: "Pliegue", description: "Una cinta cerrada, plegada sobre sí misma." },
  { id: "core", name: "Núcleo", description: "Un volumen orgánico de lóbulos entrelazados." },
  { id: "ribbon", name: "Membrana", description: "Una superficie alargada de tensión y torsión." },
] as const;
export type FormId = typeof forms[number]["id"];
export function formIndex(id: FormId) { return forms.findIndex(f => f.id === id); }

export type CanvasState = { mode: SceneId; material: MaterialId; form: FormId; x: number; y: number; composition: CompositionId; title: string; description: string };
export const initialState: CanvasState = { mode: "forma", material: "mineral", form: "fold", x: 0, y: 0, composition: "split", title: "El contenido habita el espacio.", description: "Una identidad visual que cambia con la función de la aplicación." };
export type Variation = { id: string; name: string; state: CanvasState };
export const storageKey = "pascal.living-canvas.variations.v1";

export function parseState(input: unknown): CanvasState | null {
  if (!input || typeof input !== "object") return null;
  const s = input as Partial<CanvasState>;
  if (!scenes.some(v => v.id === s.mode) || !materials.some(v => v.id === s.material) || !compositions.some(v => v.id === s.composition)) return null;
  if (s.form !== undefined && !forms.some(f => f.id === s.form)) return null;
  if (typeof s.x !== "number" || !Number.isFinite(s.x) || typeof s.y !== "number" || !Number.isFinite(s.y) || typeof s.title !== "string" || typeof s.description !== "string") return null;
  return { mode: s.mode!, material: s.material!, form: s.form ?? 'fold', composition: s.composition!, x: clampInput(s.x), y: clampInput(s.y), title: s.title.slice(0, 80), description: s.description.slice(0, 240) };
}

export function parseVariations(input: unknown): Variation[] {
  if (!Array.isArray(input)) return [];
  const result: Variation[] = [];
  for (const item of input.slice(0, 24)) {
    if (!item || typeof item !== "object" || typeof item.id !== "string" || typeof item.name !== "string") continue;
    const state = parseState(item.state);
    if (state && !result.some(v => v.id === item.id)) result.push({ id: item.id.slice(0, 100), name: item.name.slice(0, 48), state });
  }
  return result;
}
