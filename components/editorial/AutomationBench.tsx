"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, CalendarDays, Cpu, Database, FileText, ScanLine, Upload } from "lucide-react";
import styles from "./bench.module.css";

const stages = [
  {
    label: "Entrada",
    icon: FileText,
    title: "Prepara el encargo editorial",
    description: "Reúne el tema, las referencias y la fecha prevista. Ese contexto permite generar un borrador ajustado a lo que quieres explicar.",
  },
  {
    label: "Proceso",
    icon: Cpu,
    title: "De la idea al borrador con IA",
    description: "El flujo combina tus ideas, el calendario y las referencias para generar un borrador. Define el encargo y revisa el texto antes de programarlo.",
  },
  {
    label: "Salida",
    icon: Upload,
    title: "Revisa y programa el artículo",
    description: "Verifica las fuentes, corrige el texto y pásalo al gestor de contenidos. Programa la publicación una vez que el borrador esté listo.",
  },
];

export default function AutomationBench() {
  const [active, setActive] = useState(1);
  const stage = stages[active];

  return (
    <section className={styles.bench} aria-labelledby="bench-title">
      <h2 id="bench-title">Blog automatizado con IA</h2>
      <fieldset className={styles.stages}>
        <legend className="sr-only">Etapa del flujo</legend>
        {stages.map(({label, icon: Icon}, index) => (
          <label key={label} className={styles.stage}>
            <input type="radio" name="automation-stage" checked={active === index} onChange={() => setActive(index)} />
            <Icon size={23} strokeWidth={1.65} aria-hidden="true" />
            {label}
          </label>
        ))}
      </fieldset>

      <div className={styles.detail}>
        <div className={styles.diagram} aria-hidden="true">
          <div className={styles.inputs} data-current={active === 0}>
            <span><FileText />Ideas de contenido</span>
            <span><CalendarDays />Calendario editorial</span>
            <span><Database />Referencias</span>
          </div>
          <ArrowRight className={styles.connector} strokeWidth={1.4} />
          <div className={styles.node} data-current={active === 1}><Cpu />IA</div>
          <ArrowRight className={styles.connector} strokeWidth={1.4} />
          <div className={styles.node} data-current={active === 2}><ScanLine />Borrador</div>
        </div>
        <div className={styles.explanation}>
          <div aria-live="polite">
            <h3>{stage.title}</h3>
            <p>{stage.description}</p>
          </div>
          <Link href="/estrategias/blog-automatizado-ia" className={styles.textLink}>
            Leer la estrategia <ArrowRight aria-hidden="true" size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
}
