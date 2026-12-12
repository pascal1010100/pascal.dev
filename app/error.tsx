'use client';

import { useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { AlertCircle } from 'lucide-react';

export default function Error({
    error,
    reset,
}: {
    error: Error & { digest?: string };
    reset: () => void;
}) {
    useEffect(() => {
        // Log the error to an error reporting service
        console.error(error);
    }, [error]);

    return (
        <div className="min-h-[60vh] flex items-center justify-center p-4">
            <div className="glass-card max-w-md w-full p-8 text-center rounded-2xl border-destructive/20 bg-destructive/5">
                <div className="flex justify-center mb-6">
                    <div className="h-16 w-16 bg-destructive/10 rounded-full flex items-center justify-center ring-4 ring-destructive/5">
                        <AlertCircle className="h-8 w-8 text-destructive" />
                    </div>
                </div>

                <h2 className="text-2xl font-bold mb-3 font-display">
                    Algo salió mal
                </h2>

                <p className="text-muted-foreground mb-8 text-sm leading-relaxed">
                    Ha ocurrido un error inesperado. Nuestro equipo ha sido notificado.
                    Por favor, intenta recargar la página.
                </p>

                <div className="flex gap-4 justify-center">
                    <Button
                        onClick={() => reset()}
                        variant="default"
                        className="glass-button"
                    >
                        Intentar de nuevo
                    </Button>
                    <Button
                        onClick={() => window.location.href = '/'}
                        variant="ghost"
                    >
                        Volver al inicio
                    </Button>
                </div>
            </div>
        </div>
    );
}
