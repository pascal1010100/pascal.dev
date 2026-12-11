import type { Metadata } from "next";
import Link from "next/link";
import WeightStudy from "./WeightStudy";
import styles from "./type.module.css";

export const metadata: Metadata = {
  title: "Contrapeso — Laboratorio Pascal.dev",
  description: "Un experimento sobre cómo el peso tipográfico dirige la lectura.",
};

export default function Counterweight() {
  return (
    <article className={styles.study}>
      <header>
        <Link href="/#experimentos">Experimentos</Link>
        <h1>Contrapeso</h1>
        <p>¿Cuánto cambia una frase cuando el peso recae en otra palabra?</p>
      </header>
      <WeightStudy />
      <section className={styles.note} aria-labelledby="counterweight-note">
        <h2 id="counterweight-note">El orden se conserva. El énfasis cambia.</h2>
        <p>El control desplaza el punto de mayor peso a través de la frase. Las otras palabras pierden peso a medida que se alejan de ese punto.</p>
      </section>
    </article>
  );
}
