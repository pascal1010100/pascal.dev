import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center bg-transparent p-6">
      <div className="glass-card p-12 rounded-3xl text-center space-y-8 max-w-2xl w-full border-primary/10 bg-background/40">
        <div className="space-y-2">
          <h1 className="text-8xl font-black text-primary/20 select-none font-display">404</h1>
          <h2 className="text-3xl font-display font-bold bg-gradient-to-r from-primary to-purple-600 bg-clip-text text-transparent">
            Página no encontrada
          </h2>
        </div>

        <p className="text-lg text-muted-foreground max-w-md mx-auto">
          Parece que te has perdido en el ciberespacio. La página que buscas no existe o ha sido movida a otra dimensión.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center pt-2">
          <Button asChild size="lg" className="glass-button">
            <Link href="/">
              Regresar a la Base
            </Link>
          </Button>

          <Button asChild variant="outline" size="lg" className="border-primary/20 hover:bg-primary/5">
            <Link href="/buscar">
              <span className="mr-2">🔍</span> Buscar Contenido
            </Link>
          </Button>
        </div>

        <div className="pt-8 border-t border-border/50">
          <p className="text-muted-foreground text-sm">
            ¿Error del sistema? Reportalo a{' '}
            <a
              href="mailto:soporte@pascal.dev"
              className="text-primary hover:text-primary/80 transition-colors font-medium"
            >
              soporte@pascal.dev
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
