"use client";

import { motion } from "framer-motion";
import { BorderBeamCard } from "@/components/ui/border-beam-card";
import { GlowButton } from "@/components/ui/glow-button";
import { ArrowRight, Sparkles, TrendingUp, Zap, Lock } from "lucide-react";
import Link from "next/link";

const featuredArticles = [
  {
    title: "Blog Automatizado con IA",
    excerpt: "Guía paso a paso para crear un imperio de contenido usando Next.js y OpenAI.",
    link: "/estrategias/blog-automatizado-ia",
    category: "Automatización",
    icon: <Zap className="h-4 w-4 text-yellow-400" />,
    metric: "Nuevo",
  },
  {
    title: "Freelancer a Agencia IA",
    excerpt: "Cómo escalar tus servicios usando agentes autónomos y reducir tu carga laboral.",
    link: "/estrategias?category=Automatización", // Fallback to category for coming soon
    category: "Escalabilidad",
    icon: <TrendingUp className="h-4 w-4 text-green-400" />,
    metric: "Proximamente",
  },
  {
    title: "Sistemas de Ingresos Pasivos",
    excerpt: "Arquitectura de sistemas que generan dinero mientras duermes (Setup 2025).",
    link: "/estrategias?category=Automatización", // Pointing to valid category instead of broken slug
    category: "Riqueza Digital",
    icon: <Lock className="h-4 w-4 text-blue-400" />,
    metric: "Premium",
  },
];

export default function FeaturedPosts() {
  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Decorative gradient cleaner transition from Hero */}
      <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-background/0 to-background" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium mb-4 uppercase tracking-wider border border-primary/20">
            <Sparkles className="h-3 w-3" />
            Estrategias Elite
          </div>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-6 bg-gradient-to-r from-foreground via-foreground/90 to-muted-foreground bg-clip-text text-transparent">
            Inteligencia Práctica
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Profundiza en las tácticas que están redefiniendo la libertad financiera digital.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {featuredArticles.map((article, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <BorderBeamCard className="h-full bg-background/40 backdrop-blur-sm border-white/5 hover:border-white/10 transition-all duration-300">
                <div className="p-8 flex flex-col h-full relative z-10">
                  {/* Category Chip */}
                  <div className="flex justify-between items-center mb-6">
                    <div className="flex items-center gap-2 px-2.5 py-1 rounded-md bg-secondary/30 border border-white/5 text-xs font-medium text-foreground/80">
                      {article.icon}
                      {article.category}
                    </div>
                    <span className={`text-xs font-mono px-2 py-0.5 rounded ${article.metric === 'Nuevo' ? 'bg-primary/20 text-primary' : 'text-muted-foreground'}`}>
                      {article.metric}
                    </span>
                  </div>

                  <div className="flex-1">
                    <h3 className="text-xl font-bold mb-3 leading-tight group-hover:text-primary transition-colors">
                      {article.title}
                    </h3>
                    <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                      {article.excerpt}
                    </p>
                  </div>

                  <div className="mt-6">
                    <GlowButton asChild variant={article.metric === 'Proximamente' ? "ghost" : "default"} className="w-full justify-between group/btn" disabled={article.metric === 'Proximamente'}>
                      <Link href={article.link} className={article.metric === 'Proximamente' ? 'pointer-events-none opacity-50' : ''}>
                        {article.metric === 'Proximamente' ? 'Disponible pronto' : 'Leer estrategia'}
                        {article.metric !== 'Proximamente' && <ArrowRight className="h-4 w-4 ml-2 transition-transform group-hover/btn:translate-x-1" />}
                      </Link>
                    </GlowButton>
                  </div>
                </div>
              </BorderBeamCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
