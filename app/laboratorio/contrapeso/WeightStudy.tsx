"use client";

import { useState } from "react";
import styles from "./type.module.css";

const words = ["La", "forma", "guía", "la", "mirada."];
const accents = [
  { name: "Forma", position: 25 },
  { name: "Guía", position: 50 },
  { name: "Mirada", position: 100 },
];

export default function WeightStudy() {
  const [position, setPosition] = useState(50);
  const nearest = Math.round(position / 100 * (words.length - 1));

  return (
    <figure className={styles.panel}>
      <figcaption className={styles.controls}>
        <label>
          <span>Desplazar el énfasis</span>
          <input type="range" min={0} max={100} value={position} aria-valuetext={`Énfasis cerca de ${words[nearest].replace(".", "")}, ${position} por ciento`} onChange={event => setPosition(Number(event.target.value))} />
        </label>
        <div aria-label="Posiciones del énfasis" role="group">
          {accents.map(({name, position: stop}) => (
            <button key={name} type="button" aria-pressed={position === stop} onClick={() => setPosition(stop)}>{name}</button>
          ))}
        </div>
      </figcaption>
      <p className={styles.specimen}>
        <span className="sr-only">{words.join(" ")}</span>
        {words.map((word, index) => {
          const distance = Math.abs(index / (words.length - 1) - position / 100);
          const weight = Math.round(260 + 640 * Math.exp(-19 * distance ** 2));
          return <span key={index} aria-hidden="true" style={{ fontWeight: weight }}>{word}</span>;
        })}
      </p>
    </figure>
  );
}
