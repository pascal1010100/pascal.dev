export const scenes = [
  { id: "forma", index: "01", name: "Forma", title: "La forma no es fija.", description: "Un organismo digital cambia de perspectiva con tu gesto.", note: "Geometría procedural · percepción" },
  { id: "materia", index: "02", name: "Materia", title: "La luz define la materia.", description: "Una misma estructura adquiere otra identidad cuando cambia su superficie.", note: "GLSL · luz y color" },
  { id: "espacio", index: "03", name: "Espacio", title: "El contenido habita el espacio.", description: "El objeto se desplaza para dar lugar al contenido. La interfaz cambia de función sin abandonar el mundo visual.", note: "Composición · continuidad" },
] as const;
export type SceneId = typeof scenes[number]["id"];
export const materials = [
  { id: "mineral", name: "Mineral", color: "#9dc8b5" },
  { id: "cobre", name: "Cobre", color: "#d99a72" },
  { id: "perla", name: "Perla", color: "#e1d9ed" },
] as const;
export type MaterialId = typeof materials[number]["id"];
export const works = [
  { title: "Pliegue", category: "Geometría y luz", href: "/laboratorio" },
  { title: "Contrapeso", category: "Lenguaje y percepción", href: "/laboratorio/contrapeso" },
  { title: "Estudio 01", category: "SVG y Canvas", href: "/laboratorio/estudio" },
] as const;
export function sceneIndex(id: SceneId) { return scenes.findIndex(s => s.id === id); }
export function materialIndex(id: MaterialId) { return materials.findIndex(m => m.id === id); }
export function clampInput(value: number) { return Number.isFinite(value) ? Math.max(-1, Math.min(1, value)) : 0; }
