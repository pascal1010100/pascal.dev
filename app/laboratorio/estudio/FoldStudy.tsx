"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { baseline, createFold } from "../foldGeometry";
import { makeStrokes, viewport } from "./model";
import type { Stroke, Treatment } from "./model";
import styles from "./study.module.css";

function Vector({ strokes }: { strokes: Stroke[] }) {
  return <svg aria-hidden="true" viewBox={[-viewport.width / 2, -viewport.height / 2, viewport.width, viewport.height].join(" ")} fill="none" strokeWidth={viewport.stroke}>
    {strokes.map((s, i) => <path key={i} d={s.d} stroke={s.color} strokeOpacity={s.opacity} />)}
  </svg>;
}

function Raster({ strokes }: { strokes: Stroke[] }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    let frame = 0;
    const draw = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        try {
          const bounds = canvas.getBoundingClientRect();
          if (!bounds.width || !bounds.height) return;
          const context = canvas.getContext("2d");
          if (!context) { setReady(false); return; }
          const ratio = Math.min(window.devicePixelRatio || 1, 2);
          const w = Math.max(1, Math.round(bounds.width * ratio));
          const h = Math.max(1, Math.round(bounds.height * ratio));
          if (canvas.width !== w) canvas.width = w;
          if (canvas.height !== h) canvas.height = h;
          context.resetTransform();
          context.clearRect(0, 0, w, h);
          const scale = Math.min(w / viewport.width, h / viewport.height);
          context.setTransform(scale, 0, 0, scale, w / 2, h / 2);
          context.lineWidth = viewport.stroke;
          for (const stroke of strokes) {
            context.strokeStyle = stroke.color;
            context.globalAlpha = stroke.opacity;
            context.stroke(new Path2D(stroke.d));
          }
          context.globalAlpha = 1;
          setReady(true);
        } catch { setReady(false); }
      });
    };
    const lose = (event: Event) => { event.preventDefault(); cancelAnimationFrame(frame); setReady(false); };
    const observer = typeof ResizeObserver !== "undefined" ? new ResizeObserver(draw) : null;
    observer?.observe(canvas);
    window.addEventListener("resize", draw);
    canvas.addEventListener("contextlost", lose);
    canvas.addEventListener("contextrestored", draw);
    draw();
    return () => {
      cancelAnimationFrame(frame);
      observer?.disconnect();
      window.removeEventListener("resize", draw);
      canvas.removeEventListener("contextlost", lose);
      canvas.removeEventListener("contextrestored", draw);
    };
  }, [strokes]);
  return <><div className={styles.frame}><canvas ref={ref} aria-hidden="true" style={{ visibility: ready ? "visible" : "hidden" }} />{!ready && <Vector strokes={strokes}/>}</div><p className={styles.engineStatus}>{ready ? "Canvas 2D · representación rasterizada" : "Alternativa SVG · Canvas aún no disponible"}</p></>;
}

export default function FoldStudy() {
  const [parameters, setParameters] = useState(baseline);
  const [treatment, setTreatment] = useState<Treatment>("color");
  const [angle, setAngle] = useState(-34);
  const geometry = useMemo(() => createFold(parameters), [parameters]);
  const strokes = useMemo(() => makeStrokes(geometry, treatment, angle), [geometry, treatment, angle]);
  const change = (key: "strands" | "twist" | "phase", value: number) => setParameters(previous => ({ ...previous, [key]: value }));
  const reset = () => { setParameters(baseline); setTreatment("color"); setAngle(-34); };
  return <div className={styles.workspace}>
    <div className={styles.main}>
      <div className={styles.pair}>
        <figure><figcaption><span>01 / VECTOR</span><strong>SVG</strong></figcaption><div className={styles.frame}><Vector strokes={strokes}/></div><p className={styles.engineStatus}>Trazos vectoriales en el DOM</p></figure>
        <figure><figcaption><span>02 / RASTER</span><strong>Canvas</strong></figcaption><Raster strokes={strokes}/></figure>
      </div>
      <dl className={styles.metrics}>
        <div><dt>Fibras</dt><dd>{parameters.strands}</dd></div>
        <div><dt>Segmentos</dt><dd>{(parameters.strands * parameters.segments).toLocaleString("es-GT")}</dd></div>
        <div><dt>Trazos</dt><dd>{strokes.length}</dd></div>
      </dl>
      <p className={styles.small}>Ambas vistas reciben exactamente los mismos trazos y colores. La rasterización y el antialiasing pueden diferir. Estos recuentos describen la escena, no son una medición de rendimiento.</p>
    </div>
    <aside className={styles.controls} aria-label="Parámetros de la investigación">
      <div className={styles.controlTitle}><h2>Variables</h2><button onClick={reset} type="button">Restablecer</button></div>
      <fieldset><legend>Tratamiento</legend><div className={styles.options}>
        <label><input type="radio" name="study-treatment" checked={treatment === "color"} onChange={() => setTreatment("color")}/>Fibra</label>
        <label><input type="radio" name="study-treatment" checked={treatment === "light"} onChange={() => setTreatment("light")}/>Luz</label>
      </div></fieldset>
      <label className={styles.range}><span>Densidad <output>{parameters.strands}</output></span><input type="range" min={18} max={84} step={6} value={parameters.strands} onChange={e => change("strands", Number(e.target.value))}/><small>Número de curvas sobre la superficie.</small></label>
      <label className={styles.range}><span>Torsión <output>{parameters.twist.toFixed(2)}</output></span><input type="range" min={0} max={3} step={.05} value={parameters.twist} onChange={e => change("twist", Number(e.target.value))}/><small>Giro del desplazamiento transversal.</small></label>
      <label className={styles.range}><span>Fase <output>{parameters.phase.toFixed(2)} rad</output></span><input type="range" min={0} max={6.3} step={.01} value={parameters.phase} onChange={e => change("phase", Number(e.target.value))}/><small>Desplazamiento de las funciones periódicas.</small></label>
      <label className={styles.range}><span>Azimut <output>{angle}°</output></span><input type="range" min={-110} max={110} value={angle} disabled={treatment !== "light"} onChange={e => setAngle(Number(e.target.value))}/><small>Dirección de luz en el modelo simplificado.</small></label>
    </aside>
  </div>;
}
