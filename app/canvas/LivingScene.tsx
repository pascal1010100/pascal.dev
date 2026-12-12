"use client";
import { useEffect, useRef, useState } from "react";
import FoldPrint from "../laboratorio/FoldPrint";
import Atmosphere from "./Atmosphere";
import { createRenderer } from "./renderer";
import type { Renderer, SceneFrame } from "./renderer";
type FieldRenderer = { draw: (frame: SceneFrame, now: number) => boolean; dispose: () => void };
import { createMotion, stepMotion, isSettled } from "./motion";
import type { MotionTarget } from "./motion";
import styles from "./canvas.module.css";

export default function LivingScene({ frame, ambient, origin = false, study = false }: { frame: MotionTarget; ambient: boolean; origin?: boolean; study?: boolean }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const fieldCanvas = useRef<HTMLCanvasElement>(null);
  const target = useRef(frame);
  const atmosphere = useRef(ambient);
  const request = useRef<() => void>(() => {});
  const [ready, setReady] = useState(false);
  const [generation, setGeneration] = useState(0);
  useEffect(() => { target.current = frame; atmosphere.current = ambient; request.current(); }, [frame, ambient]);
  useEffect(() => {
    const el = canvas.current;
    if (!el) return;
    let renderer: Renderer | null = null;
    let field: FieldRenderer | null = null;
    let raf = 0, active = true, visible = true, lost = false;
    let current = createMotion(target.current);
    let previous = 0, lastDraw = 0, time = 0, lastReady = false;
    // A context recreation must not expose the previous canvas as ready.
    setReady(false);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const stop = () => { cancelAnimationFrame(raf); raf = 0; previous = 0; lastDraw = 0; };
    const report = (value: boolean) => { if (value !== lastReady) { lastReady = value; setReady(value); } };
    const draw = (now: number) => {
      raf = 0;
      if (!active || !visible || lost || document.hidden || !renderer) return;
      // A temporary zero-size layout is not a GPU failure. Resize/visibility observers will request the latest frame.
      if (!el.clientWidth || !el.clientHeight) return;
      const next = target.current;
      const moving = atmosphere.current && !reduced.matches;
      const interval = moving ? 1000 / 30 : 0;
      if (lastDraw && now - lastDraw < interval - 2) { raf = requestAnimationFrame(draw); return; }
      const dt = previous ? Math.min(.1, (now - previous) / 1000) : 1/60;
      previous = now; lastDraw = now;
      current = stepMotion(current, next, dt, reduced.matches || !atmosphere.current);
      if (moving) time = (time + dt) % (Math.PI * 200);
      const settled = isSettled(current, next);
      try {
        const sample = { scene: current.scene.value, material: current.material.value, form: current.form.value, camera: current.camera.value, zoom: current.zoom.value, x: current.x.value, y: current.y.value, time: reduced.matches ? 0 : time, quality: moving ? .55 : 1 };
        const ok = renderer.draw(sample);
        if(field&&!field.draw(sample,now))field=null;
        report(ok);
        if (!ok) { stop(); return; }
      } catch { report(false); stop(); return; }
      if (moving || !settled) raf = requestAnimationFrame(draw);
      else { previous = 0; lastDraw = 0; }
    };
    const queue = () => { if (active && visible && !lost && !document.hidden && !raf) raf = requestAnimationFrame(draw); };
    request.current = queue;
    try { renderer = createRenderer(el, origin, study); } catch { renderer = null; }
    const resize = typeof ResizeObserver !== "undefined" ? new ResizeObserver(queue) : null;
    resize?.observe(el);
    if(el.parentElement)resize?.observe(el.parentElement);
    const intersection = typeof IntersectionObserver !== "undefined" ? new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; if (visible) queue(); else stop(); }) : null;
    const visibilityTarget=origin ? (el.closest("[data-spatial-stage]") || el) : el;
    intersection?.observe(visibilityTarget);
    const visibility = () => { if (document.hidden) stop(); else queue(); };
    const onLost = (e: Event) => { e.preventDefault(); lost = true; stop(); report(false); };
    const onRestore = () => setGeneration(g => g + 1);
    window.addEventListener("resize", queue);
    document.addEventListener("visibilitychange", visibility);
    reduced.addEventListener("change", queue);
    el.addEventListener("webglcontextlost", onLost);
    el.addEventListener("webglcontextrestored", onRestore);
    if (renderer) queue();
    const fieldElement=fieldCanvas.current;
    if(!study&&!origin&&fieldElement&&Reflect.get(navigator,"gpu")){
      import("./gpuField").then(async({createGpuField})=>{
        if(!active)return;
        const next=await createGpuField(fieldElement,()=>{field=null;});
        if(!active){next?.dispose();return;}
        field=next;queue();
      }).catch(()=>{});
    }
    return () => {
      active = false; stop(); request.current = () => {};
      resize?.disconnect(); intersection?.disconnect();
      window.removeEventListener("resize", queue);
      document.removeEventListener("visibilitychange", visibility);
      reduced.removeEventListener("change", queue);
      el.removeEventListener("webglcontextlost", onLost);
      el.removeEventListener("webglcontextrestored", onRestore);
      renderer?.dispose();field?.dispose();
    };
  }, [generation,origin,study]);
  return <div className={styles.sceneSurface}>
    <Atmosphere/>
    <div className={styles.fallback} aria-hidden="true" hidden={ready}><FoldPrint/></div>
    <canvas ref={fieldCanvas} aria-hidden="true" className={styles.gpuField} data-field-ready="false"/>
    <canvas ref={canvas} aria-hidden="true" data-main-canvas="" data-ready={ready}/>
    <span className={styles.renderLabel}>{ready ? "CAMPO PROCEDURAL / GPU" : "VISTA VECTORIAL / ALTERNATIVA"}</span>
  </div>;
}
