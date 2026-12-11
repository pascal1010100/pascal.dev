import { fold } from "./foldGeometry";

const print = fold.filter((_, index) => index % 2 === 0).map(({ hue, points }) => ({
  hue,
  path: points.filter((_, sample) => sample % 3 === 0)
    .map(({ x, y }, sample) => `${sample ? "L" : "M"}${x.toFixed(3)} ${y.toFixed(3)}`).join(" "),
}));

export default function FoldPrint({ className, hidden, thumbnail = false }: { className?: string; hidden?: boolean; thumbnail?: boolean }) {
  if (hidden) return null;
  return (
    <svg viewBox="-2.25 -1.75 4.8 3.5" aria-hidden="true" className={className} fill="none" strokeWidth=".008">
      {print.filter((_, index) => !thumbnail || index % 3 === 0).map(({ hue, path }) => <path key={path} d={path} stroke={`var(--print-ink, hsl(${hue} 80% 75%))`} />)}
    </svg>
  );
}
