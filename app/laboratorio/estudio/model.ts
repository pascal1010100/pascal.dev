import type { createFold } from "../foldGeometry";

export const viewport = { width: 5.8, height: 4.4, stroke: .008 };
export type Treatment = "color" | "light";
export type Stroke = { d: string; color: string; opacity: number };

const tones = ["#333148", "#44394c", "#584252", "#745259", "#926760", "#b0806c", "#cfa27f", "#e4c199", "#f4d9b4", "#fff0d7"];
const coord = ({ x, y }: { x: number; y: number }) => x.toFixed(3) + " " + y.toFixed(3);

export function makeStrokes(fold: ReturnType<typeof createFold>, treatment: Treatment, angle: number): Stroke[] {
  if (treatment === "color") return fold.map(({ hue, points }) => ({
    d: points.map((point, i) => (i ? "L" : "M") + coord(point)).join(" "),
    color: "hsl(" + hue + ", 90%, 72%)", opacity: .65,
  }));
  const radians = angle * Math.PI / 180;
  const lx = .87 * Math.sin(radians), lz = .87 * Math.cos(radians);
  const buckets = tones.map(() => [] as string[]);
  for (const { points } of fold) {
    for (let i = 1; i < points.length; i++) {
      const p = points[i];
      const response = Math.abs(p.nx * lx - p.ny * .49 + p.nz * lz);
      const index = Math.min(tones.length - 1, Math.floor(response ** 1.8 * tones.length));
      buckets[index].push("M" + coord(points[i - 1]) + "L" + coord(p));
    }
  }
  return buckets.map((paths, i) => ({ d: paths.join(" "), color: tones[i], opacity: 1 })).filter(s => s.d.length > 0);
}
