import type { Metadata } from "next";
import { Suspense } from "react";
import RecursosClient from "./RecursosClient";

// Tipos
type Category = 'herramientas' | 'librerias' | 'tutoriales' | 'guias' | 'plantillas';

interface Resource {
  id: string;
  title: string;
  description: string;
  url: string;
  category: Category;
  tags: string[];
  featured?: boolean;
  createdAt?: string;
}

// Datos de ejemplo - reemplazar con tu fuente de datos real
const resources: Resource[] = [
  {
    id: '1',
    title: 'Visual Studio Code',
    description: 'El editor de código más popular para desarrollo web, con miles de extensiones.',
    url: 'https://code.visualstudio.com/',
    category: 'herramientas',
    tags: ['editor', 'microsoft', 'gratis'],
    featured: true,
    createdAt: '2023-01-01'
  },
  {
    id: '2',
    title: 'Tailwind CSS',
    description: 'Framework de CSS utilitario para construir interfaces modernas rápidamente.',
    url: 'https://tailwindcss.com/',
    category: 'librerias',
    tags: ['css', 'frontend', 'ui'],
    featured: true,
    createdAt: '2023-01-02'
  },
  {
    id: '3',
    title: 'Next.js Documentation',
    description: 'Documentación oficial del framework de React para producción.',
    url: 'https://nextjs.org/docs',
    category: 'tutoriales',
    tags: ['react', 'nextjs', 'fullstack'],
    featured: false,
    createdAt: '2023-01-03'
  },
  {
    id: '4',
    title: 'Lucide Icons',
    description: 'Hermosa librería de iconos vectoriales open source para tus proyectos.',
    url: 'https://lucide.dev/',
    category: 'plantillas', // Usando 'plantillas' como categoría visual para assets
    tags: ['iconos', 'svg', 'diseño'],
    featured: false,
    createdAt: '2023-01-04'
  },
  {
    id: '5',
    title: 'Guía de Arquitectura React',
    description: 'Best practices y patrones para escalar aplicaciones React.',
    url: 'https://react.dev/learn',
    category: 'guias',
    tags: ['react', 'arquitectura', 'senior'],
    featured: true,
    createdAt: '2023-01-05'
  },
  {
    id: '6',
    title: 'Framer Motion',
    description: 'Librería de animaciones lista para producción para React.',
    url: 'https://www.framer.com/motion/',
    category: 'librerias',
    tags: ['animaciòn', 'react', 'ux'],
    featured: true,
    createdAt: '2023-01-06'
  }
];

export const metadata: Metadata = {
  title: "Recursos para Desarrolladores | Pascal Dev",
  description: "Colección de recursos útiles para desarrolladores: herramientas, librerías, tutoriales y más.",
  openGraph: {
    title: "Recursos para Desarrolladores | Pascal Dev",
    description: "Colección de recursos útiles para desarrolladores: herramientas, librerías, tutoriales y más.",
    url: "https://pascal-dev.vercel.app/recursos",
    siteName: "Pascal Dev",
    locale: "es_ES",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Recursos para Desarrolladores | Pascal Dev",
    description: "Colección de recursos útiles para desarrolladores: herramientas, librerías, tutoriales y más.",
  },
  alternates: {
    canonical: "https://pascal-dev.vercel.app/recursos",
  },
};

function RecursosSkeleton() {
  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header Skeleton */}
      <div className="mb-12 text-center">
        <div className="h-12 bg-muted rounded-lg w-3/4 mx-auto mb-4 animate-pulse"></div>
        <div className="h-6 bg-muted rounded w-1/2 mx-auto"></div>
      </div>

      {/* Search and Filters Skeleton */}
      <div className="mb-8 space-y-4">
        <div className="h-12 bg-muted rounded-lg w-full animate-pulse"></div>
        <div className="flex flex-wrap gap-2">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="h-10 bg-muted rounded-md w-24 animate-pulse"></div>
          ))}
        </div>
      </div>

      {/* Grid Skeleton */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {[...Array(6)].map((_, i) => (
          <div key={i} className="space-y-4 p-6 border rounded-lg bg-card">
            <div className="h-6 w-3/4 bg-muted rounded animate-pulse"></div>
            <div className="h-4 w-full bg-muted rounded animate-pulse"></div>
            <div className="h-4 w-5/6 bg-muted rounded animate-pulse"></div>
            <div className="flex gap-2 pt-2">
              <div className="h-6 w-16 bg-muted rounded animate-pulse"></div>
              <div className="h-6 w-20 bg-muted rounded animate-pulse"></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function RecursosPage() {
  return (
    <main className="min-h-screen bg-background">
      <Suspense fallback={<RecursosSkeleton />}>
        <RecursosClient resources={resources} />
      </Suspense>
    </main>
  );
}
