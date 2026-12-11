"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import type { PointerEvent } from "react";
import FoldPrint from "./FoldPrint";
import { drawFold } from "./foldRenderer";
import styles from "./field.module.css";

const initialAngle = -34;
export default function FoldField() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [treatment, setTreatment] = useState<"color" | "light">("light");
  const [angle, setAngle] = useState(initialAngle);
  const [ready, setReady] = useState(false);
  const [dragging, setDragging] = useState(false);
  const frame = useRef(0);
  const renderState = useRef({ treatment, angle });

  const draw = useCallback(() => {
    cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => {
      const element = canvas.current;
      if (!element) return;
      const state = renderState.current;
      setReady(drawFold(element, state.treatment, state.angle));
    });
  }, []);

  useEffect(() => {
    renderState.current = { treatment, angle };
    draw();
  }, [treatment, angle, draw]);

  useEffect(() => {
    const element = canvas.current;
    if (!element) return;
    const invalidate = (event: Event) => {
      event.preventDefault();
      cancelAnimationFrame(frame.current);
      setReady(false);
    };
    const observer = new ResizeObserver(draw);
    observer.observe(element);
    element.addEventListener("contextlost", invalidate);
    element.addEventListener("contextrestored", draw);
    draw();
    return () => {
      observer.disconnect();
      element.removeEventListener("contextlost", invalidate);
      element.removeEventListener("contextrestored", draw);
      cancelAnimationFrame(frame.current);
    };
  }, [draw]);

  function moveLight(event: PointerEvent<HTMLDivElement>) {
    const bounds = event.currentTarget.getBoundingClientRect();
    const position = Math.max(0, Math.min(1, (event.clientX - bounds.left) / bounds.width));
    setAngle(Math.round(position * 220 - 110));
  }

  return (
    <article className={styles.lab}>
      <header className={styles.intro}>
        <div><Link href="/#experimentos">Experimentos</Link><h1>Pliegue</h1></div>
        <p>¿Qué revela la luz cuando recorre una superficie hecha de líneas?</p>
      </header>

      <figure className={styles.stage}>
        <div
          className={styles.viewport}
          role="img"
          aria-label="Superficie plegada formada por 66 líneas"
          data-interactive={ready && treatment === "light"}
          data-dragging={dragging}
          onPointerDown={event => {
            if (!ready || treatment !== "light" || !event.isPrimary || event.button !== 0) return;
            event.currentTarget.setPointerCapture(event.pointerId);
            setDragging(true);
            moveLight(event);
          }}
          onPointerMove={event => {
            if (event.currentTarget.hasPointerCapture(event.pointerId)) moveLight(event);
          }}
          onLostPointerCapture={() => setDragging(false)}
        >
          <FoldPrint className={styles.fallback} hidden={ready} />
          <canvas ref={canvas} aria-hidden="true" data-ready={ready} />
        </div>
        <figcaption className={styles.controls}>
          {ready ? (
            <>
              <fieldset>
                <legend>Tratamiento de la superficie</legend>
                <label><input type="radio" name="fold-treatment" checked={treatment === "color"} onChange={() => setTreatment("color")} /> Color por fibra</label>
                <label><input type="radio" name="fold-treatment" checked={treatment === "light"} onChange={() => setTreatment("light")} /> Luz rasante</label>
              </fieldset>
              <label className={styles.angle}>
                <span>Ángulo de la luz</span>
                <output aria-hidden="true">{angle}°</output>
                <input type="range" min="-110" max="110" value={angle} aria-valuetext={`${angle} grados`} disabled={treatment !== "light"} onChange={event => setAngle(Number(event.target.value))} />
              </label>
              <button onClick={() => { setTreatment("light"); setAngle(initialAngle); }}>Restablecer</button>
            </>
          ) : <p>Vista estática de la superficie.</p>}
        </figcaption>
      </figure>

      <section className={styles.notes} aria-labelledby="fold-note">
        <h2 id="fold-note">La figura se queda quieta.</h2>
        <p>En Color por fibra, cada línea conserva su color. En Luz rasante, arrastra sobre la figura o usa el control de ángulo. Los reflejos revelan dónde cambia la orientación de la superficie. <Link href="/laboratorio/estudio" className="underline underline-offset-4">Abrir estudio de geometría y renderizado ↗</Link></p>
      </section>
    </article>
  );
}
