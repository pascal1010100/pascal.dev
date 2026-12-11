import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import FoldPrint from "../../laboratorio/FoldPrint";
import styles from "../../lab.module.css";

export default function Home() {
  return (
    <div className={styles.surface}>
      <section className={styles.hero} aria-labelledby="lab-title">
        <div className={styles.intro}>
          <h1 id="lab-title">Laboratorio<br />de diseño<span>.</span></h1>
          <div>
            <p>Probamos cómo se puede sentir, leer y recorrer la web. Cada pieza pone una idea en tus manos.</p>
            <Link href="#experimentos" className={styles.action}>Ver experimentos <ArrowDown aria-hidden="true" size={18} /></Link>
          </div>
        </div>
        <Link className={styles.feature} href="/laboratorio">
          <div className={styles.featureArt}><FoldPrint /></div>
          <div className={styles.featureCaption}>
            <div><h2>Pliegue</h2><p>Mueve la luz. Descubre la forma.</p></div>
            <ArrowUpRight aria-hidden="true" size={30} />
          </div>
        </Link>
      </section>

      <section id="experimentos" className={styles.collection} aria-labelledby="collection-title">
        <h2 id="collection-title">Experimentos</h2>
        <ol className={styles.catalog}>
          <li>
            <Link href="/laboratorio" className={styles.entry}>
              <div aria-hidden="true" className={styles.foldThumb}><FoldPrint thumbnail /></div>
              <div><h3>Pliegue</h3><p>¿Basta cambiar la luz para que las mismas líneas parezcan otra materia?</p></div>
              <ArrowUpRight aria-hidden="true" />
            </Link>
          </li>
          <li>
            <Link href="/laboratorio/contrapeso" className={styles.entry}>
              <div aria-hidden="true" className={styles.typeThumb}><span>Con</span><strong>tra</strong><span>peso</span></div>
              <div><h3>Contrapeso</h3><p>¿Cuánto puede cambiar la lectura si mueves el peso de una palabra a otra?</p></div>
              <ArrowUpRight aria-hidden="true" />
            </Link>
          </li>
        </ol>
      </section>
      <section className={styles.collection} aria-labelledby="research-title">
        <h2 id="research-title">Investigación</h2>
        <p className={styles.researchLead}>La obra abre una pregunta. El estudio permite investigar cómo funciona.</p>
        <Link className={styles.researchLink} href="/laboratorio/estudio"><div><span>01 / Forma y materia</span><h3>Una forma. Dos medios.</h3><p>Explora Pliegue y compara SVG con Canvas 2D.</p></div><ArrowUpRight aria-hidden="true" /></Link>
      </section>
    </div>
  );
}
