"use client";

import React from 'react';
import { ArrowRight, Sparkles, Zap, DollarSign } from 'lucide-react';
import { Button } from '@/components/ui';
import Link from 'next/link';

type CTAType = 'newsletter' | 'course' | 'service' | 'generic';

interface SmartCTAProps {
    type?: CTAType;
    title?: string;
    description?: string;
    buttonText?: string;
    href?: string;
}

const ctaConfig = {
    newsletter: {
        icon: Sparkles,
        title: 'Únete a la Élite Digital',
        description: 'Recibe estrategias de monetización probadas cada semana.',
        buttonText: 'Suscribirme Gratis',
        href: '/newsletter',
        color: 'from-blue-500/20 to-purple-500/20',
        borderColor: 'border-blue-500/30'
    },
    course: {
        icon: Zap,
        title: 'Domina la IA en 30 Días',
        description: 'Acelera tu carrera con nuestro curso intensivo de automatización.',
        buttonText: 'Ver Curso',
        href: '/cursos/ia-mastery',
        color: 'from-amber-500/20 to-orange-500/20',
        borderColor: 'border-amber-500/30'
    },
    service: {
        icon: DollarSign,
        title: '¿Necesitas Ayuda Personalizada?',
        description: 'Agenda una consultoría estratégica para escalar tu negocio.',
        buttonText: 'Agendar Llamada',
        href: '/contacto',
        color: 'from-green-500/20 to-emerald-500/20',
        borderColor: 'border-green-500/30'
    },
    generic: {
        icon: ArrowRight,
        title: 'Siguiente Paso',
        description: 'Descubre más recursos para potenciar tu crecimiento.',
        buttonText: 'Explorar',
        href: '/recursos',
        color: 'from-gray-500/20 to-slate-500/20',
        borderColor: 'border-gray-500/30'
    }
};

export function SmartCTA({ type = 'generic', title, description, buttonText, href }: SmartCTAProps) {
    const config = ctaConfig[type] || ctaConfig.generic;
    const Icon = config.icon;

    return (
        <div className={`my-12 p-1 rounded-2xl bg-gradient-to-r ${config.color} p-[1px]`}>
            <div className={`rounded-xl bg-background/90 backdrop-blur-sm p-8 border ${config.borderColor}`}>
                <div className="flex flex-col md:flex-row items-center gap-6 text-center md:text-left">
                    <div className={`p-4 rounded-full bg-gradient-to-br ${config.color} flex-shrink-0`}>
                        <Icon className="h-8 w-8 text-foreground" />
                    </div>

                    <div className="flex-1">
                        <h3 className="text-xl font-bold mb-2 font-display">{title || config.title}</h3>
                        <p className="text-muted-foreground">{description || config.description}</p>
                    </div>

                    <Button size="lg" className="rounded-full shadow-lg hover:shadow-primary/20 transition-all font-semibold" asChild>
                        <Link href={href || config.href}>
                            {buttonText || config.buttonText}
                            <ArrowRight className="ml-2 h-4 w-4" />
                        </Link>
                    </Button>
                </div>
            </div>
        </div>
    );
}
