"use client";

import React, { useEffect, useRef } from 'react';
import { motion, useAnimation, useInView } from 'framer-motion';
import { Button } from '@/components/ui';
import { ArrowRight, Code, Sparkles } from 'lucide-react';
import Link from 'next/link';
import dynamic from 'next/dynamic';

// Importar el fondo mejorado con p5.js
const HeroBackground = dynamic(
  () => import('./OceanBackground'),
  {
    ssr: false,
    loading: () => <div className="absolute inset-0 bg-background/50" />
  }
);

const features = [
  {
    icon: <Sparkles className="h-4 w-4" />,
    text: 'Automatización'
  },
  {
    icon: <Code className="h-4 w-4" />,
    text: 'Desarrollo Web'
  },
  {
    icon: <ArrowRight className="h-4 w-4" />,
    text: 'Estrategias'
  },
  {
    icon: <div className="h-4 w-4 rounded-full bg-primary" />,
    text: 'IA Avanzada'
  },
];

export default function HeroSection() {
  const controls = useAnimation();
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });

  useEffect(() => {
    if (isInView) {
      controls.start("visible");
    }
  }, [controls, isInView]);

  return (
    <section
      ref={ref}
      className="relative overflow-hidden py-16 md:py-28 lg:py-32 px-4 sm:px-6 lg:px-8 min-h-[90vh] flex items-center z-10"
      aria-label="Inicio - Estrategias de automatización con IA"
    >
      {/* Fondo animado mejorado */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-background via-background/95 to-primary/10 dark:to-primary/5" />
        <HeroBackground />
        <div className="absolute inset-0 bg-gradient-to-br from-transparent via-background/10 to-background/30" />
      </div>

      <div className="container mx-auto max-w-7xl relative z-10">
        <div className="flex flex-col items-center justify-center text-center max-w-4xl mx-auto">
          {/* Badge destacado */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-8 animate-pulse hover:animate-none transition-all duration-300 border border-primary/20 backdrop-blur-sm"
          >
            <Sparkles className="h-4 w-4 flex-shrink-0" />
            <span>Nuevo: Estrategias con IA 2025</span>
          </motion.div>

          {/* Título principal */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-5xl sm:text-6xl lg:text-7xl font-bold leading-tight tracking-tight text-foreground mb-6"
          >
            Domina la era digital
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-primary via-blue-400 to-cyan-400 mt-2 pb-2">
              con IA y automatización
            </span>
          </motion.h1>

          {/* Descripción */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-lg md:text-xl text-muted-foreground max-w-2xl mb-10 leading-relaxed"
          >
            Estrategias prácticas para crear ingresos pasivos y vivir con libertad geográfica.
            <span className="block mt-2 text-sm text-muted-foreground/80">
              Sin tecnicismos, solo resultados reales y comprobados.
            </span>
          </motion.p>

          {/* Características */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-wrap justify-center gap-3 mb-12"
          >
            {features.map((feature, index) => (
              <motion.div
                key={index}
                whileHover={{ y: -2, scale: 1.05 }}
                className="flex items-center gap-2 px-4 py-2 bg-background/40 backdrop-blur-md border border-white/10 rounded-full text-sm font-medium transition-all duration-200 cursor-default hover:bg-background/60 hover:border-primary/30"
              >
                <span className="text-primary flex-shrink-0">{feature.icon}</span>
                <span className="text-foreground/90">{feature.text}</span>
              </motion.div>
            ))}
          </motion.div>

          {/* Botones de acción */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4 w-full justify-center"
          >
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Button
                size="lg"
                className="h-14 px-8 text-base rounded-full shadow-lg shadow-primary/20 hover:shadow-primary/40 transition-all duration-300 min-w-[200px]"
                asChild
              >
                <Link href="/estrategias">
                  Ver estrategias
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Button
                variant="outline"
                size="lg"
                className="h-14 px-8 text-base rounded-full border-2 hover:bg-muted/50 transition-all duration-300 min-w-[200px]"
                asChild
              >
                <Link href="/blog">
                  Ver casos de éxito
                </Link>
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
