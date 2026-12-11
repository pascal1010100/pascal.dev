import type { Metadata } from "next";
import Link from "next/link";
import FoldStudy from "./FoldStudy";
import styles from "./study.module.css";

export const metadata: Metadata = { title: "Pliegue / Estudio 01 — Pascal.dev", description: "Investiga geometría, luz y dos representaciones de una misma forma." };

export default function StudyPage() {
  return <article className={styles.study}>
    <header className={styles.header}>
      <div><Link href="/laboratorio">← Volver a la obra</Link><p className={styles.kicker}>INVESTIGACIÓN 01 / FORMA Y MATERIA</p><h1>Una forma.<br/>Dos medios.</h1></div>
      <div><p>¿Qué cambia cuando conservamos la geometría y cambiamos su representación?</p><span className={styles.status}>Nivel 2 · Exploración en curso</span></div>
    </header>
    <FoldStudy />
    <section className={styles.notes} aria-labelledby="method">
      <div><p className={styles.kicker}>01 / MÉTODO</p><h2 id="method">Aísla una variable.</h2><p>Restablece los parámetros y modifica solo la densidad, la torsión o la fase. Observa cómo la misma estructura cambia en ambas vistas. Después activa Luz y mueve el azimut sin modificar la forma.</p></div>
      <div><p className={styles.kicker}>02 / MECANISMO</p><h2>De ecuaciones a trazos.</h2><p>Una superficie paramétrica genera puntos y normales. Una proyección los lleva a dos dimensiones. El tratamiento de luz usa el producto escalar entre la normal y la dirección luminosa, agrupado en diez tonos; no es un material físico completo.</p><p>SVG conserva trazos vectoriales. Canvas 2D dibuja los mismos caminos sobre un búfer de píxeles.</p></div>
      <div><p className={styles.kicker}>03 / EVIDENCIA</p><h2>Lo que falta demostrar.</h2><p>Hipótesis: con los mismos datos y encuadre, las diferencias se concentrarán en rasterización y coste de actualización. No hemos medido rendimiento ni percepción humana todavía.</p><a href="https://github.com/pascal1010100/pascal.dev/tree/engineering/visual-lab-foundation/app/laboratorio/estudio">Consultar implementación ↗</a></div>
    </section>
  </article>;
}
