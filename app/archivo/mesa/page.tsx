import Link from "next/link";
import { ArrowRight } from "lucide-react";
import AutomationBench from "@/components/editorial/AutomationBench";
import AiChatbot from "@/components/AiChatbot";
import NewsletterSignup from "@/components/NewsletterSignup";
import { getAllBlogPosts } from "@/lib/mdx";
import styles from "@/components/editorial/bench.module.css";

export const metadata = {
  title: "Pascal.dev — Laboratorio editorial de IA y automatización",
  description: "Guías, estrategias y recursos para aplicar IA y automatización en proyectos digitales.",
};

const sections = [
  { href: "/blog", title: "Guías", description: "Aprende a usar herramientas y automatizar tareas." },
  { href: "/estrategias", title: "Estrategias", description: "Explora ideas y los pasos para llevarlas a la práctica." },
  { href: "/recursos", title: "Recursos", description: "Consulta herramientas para armar tus propios flujos." },
];

export default function Home() {
  const posts = getAllBlogPosts().slice(0, 3);

  return (
    <div className={styles.editorial}>
      <div className={styles.sheet}>
        <div className={styles.hero}>
          <header className={styles.intro}>
            <h1>Automatizar,<br />paso a paso.</h1>
            <p>Guías, estrategias y recursos para aplicar IA y automatización a tu trabajo y tus proyectos digitales.</p>
          </header>
          <AutomationBench />
        </div>
      </div>

      <section className={styles.index} aria-labelledby="index-title">
        <div className={styles.indexInner}>
          <h2 id="index-title"><Link href="/blog/automatiza-tu-trabajo">Automatiza tu trabajo <ArrowRight aria-hidden="true" /></Link></h2>
          {sections.map(({href, title, description}) => (
            <Link href={href} key={href} className={styles.indexLink}>
              <strong>{title}</strong>
              <span>{description}</span>
              <ArrowRight size={19} aria-hidden="true" />
            </Link>
          ))}
        </div>
      </section>

      <section className={styles.reading} aria-labelledby="reading-title">
        <h2 id="reading-title">Últimas guías</h2>
        <ul>
          {posts.map(post => (
            <li key={post.slug}>
              <Link href={`/blog/${post.slug}`}>
                <span>{post.category}</span>
                <strong>{post.title}</strong>
                <ArrowRight aria-hidden="true" size={20} />
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className={styles.newsletter} aria-label="Boletín">
        <NewsletterSignup />
      </section>
      <div className="fixed bottom-4 right-4 z-50"><AiChatbot /></div>
    </div>
  );
}
