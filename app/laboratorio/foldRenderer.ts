import { fold } from "./foldGeometry";

type Treatment = "color" | "light";

const tones = [
  "#333148", "#44394c", "#584252", "#745259", "#926760",
  "#b0806c", "#cfa27f", "#e4c199", "#f4d9b4", "#fff0d7",
];

export function drawFold(canvas: HTMLCanvasElement, treatment: Treatment, azimuth: number) {
  const bounds = canvas.getBoundingClientRect();
  if (!bounds.width || !bounds.height) return false;

  const context = canvas.getContext("2d");
  if (!context) return false;

  const ratio = Math.min(window.devicePixelRatio || 1, 2);
  const width = Math.round(bounds.width * ratio);
  const height = Math.round(bounds.height * ratio);
  if (canvas.width !== width || canvas.height !== height) {
    canvas.width = width;
    canvas.height = height;
  }

  context.clearRect(0, 0, width, height);
  const scale = Math.min(width * .195, height * .265);
  context.setTransform(scale, 0, 0, scale, width / 2, height / 2);
  context.lineWidth = Math.max(ratio * .72, 1) / scale;

  if (treatment === "color") {
    for (const { hue, points } of fold) {
      context.beginPath();
      context.moveTo(points[0].x, points[0].y);
      for (const { x, y } of points.slice(1)) context.lineTo(x, y);
      context.strokeStyle = `hsla(${hue}, 90%, 72%, 0.65)`;
      context.stroke();
    }
  } else {
    const radians = azimuth * Math.PI / 180;
    const lx = .87 * Math.sin(radians);
    const lz = .87 * Math.cos(radians);
    const buckets = tones.map(() => new Path2D());
    for (const { points } of fold) {
      for (let sample = 1; sample < points.length; sample++) {
        const from = points[sample - 1];
        const to = points[sample];
        const response = Math.abs(to.nx * lx - to.ny * .49 + to.nz * lz);
        const bucket = buckets[Math.min(tones.length - 1, Math.floor(response ** 1.8 * tones.length))];
        bucket.moveTo(from.x, from.y);
        bucket.lineTo(to.x, to.y);
      }
    }

    buckets.forEach((path, index) => {
      context.strokeStyle = tones[index];
      context.stroke(path);
    });
  }

  context.resetTransform();
  return true;
}
