import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import styles from "../lab.module.css";

export const metadata: Metadata = {
  title: "Archivo — Laboratorio Pascal.dev",
  description: "Material de etapas anteriores del proyecto.",
};

const collections = [
  { href: "/archivo/mesa", title: "Mesa de pruebas", description: "La primera portada editorial y su diagrama interactivo." },
  { href: "/blog", title: "Guías", description: "Artículos y tutoriales de la etapa editorial." },
  { href: "/estrategias", title: "Estrategias", description: "El catálogo anterior de ideas y flujos de trabajo." },
  { href: "/recursos", title: "Recursos", description: "Herramientas reunidas durante esa etapa." },
];

export default function Archive() {
  return (
    <section className={`${styles.surface} ${styles.archive}`}>
      <h1>Archivo</h1>
      <p>Material de etapas anteriores de Pascal.dev.</p>
      <ul className={styles.archiveList}>
        {collections.map(({ href, title, description }) => (
          <li key={href}>
            <Link href={href}>
              <div><h2>{title}</h2><p>{description}</p></div>
              <ArrowUpRight aria-hidden="true" />
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
