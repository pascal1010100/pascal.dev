"use client";

import React, { useState } from 'react';
import { Calculator, TrendingUp } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Slider } from '@/components/ui/slider';

interface ROICalculatorProps {
    baseIncome?: number;
    growthRate?: number;
}

export const ROICalculator: React.FC<ROICalculatorProps> = () => {
    const [traffic, setTraffic] = useState(1000);
    const [conversion, setConversion] = useState(2);
    const [ticket, setTicket] = useState(25);

    const estimatedRevenue = Math.round((traffic * (conversion / 100)) * ticket);

    return (
        <Card className="my-8 border-primary/20 bg-gradient-to-br from-background to-primary/5 overflow-hidden shadow-lg">
            <CardHeader className="bg-primary/5 pb-4">
                <div className="flex items-center gap-2 text-primary">
                    <Calculator className="w-5 h-5" />
                    <CardTitle className="text-lg">Calculadora de Ganancias</CardTitle>
                </div>
            </CardHeader>
            <CardContent className="p-6 space-y-6">
                <div className="space-y-4">
                    <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                            <span className="text-muted-foreground">Visitas Mensuales</span>
                            <span className="font-medium text-foreground">{traffic.toLocaleString()}</span>
                        </div>
                        <Slider
                            value={[traffic]}
                            min={100}
                            max={50000}
                            step={100}
                            onValueChange={(v: number[]) => setTraffic(v[0])}
                        />
                    </div>

                    <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                            <span className="text-muted-foreground">Tasa de Conversión (%)</span>
                            <span className="font-medium text-foreground">{conversion}%</span>
                        </div>
                        <Slider
                            value={[conversion]}
                            min={0.1}
                            max={10}
                            step={0.1}
                            onValueChange={(v: number[]) => setConversion(v[0])}
                        />
                    </div>

                    <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                            <span className="text-muted-foreground">Valor por Venta ($)</span>
                            <span className="font-medium text-foreground">${ticket}</span>
                        </div>
                        <Slider
                            value={[ticket]}
                            min={5}
                            max={500}
                            step={5}
                            onValueChange={(v: number[]) => setTicket(v[0])}
                        />
                    </div>
                </div>

                <div className="mt-8 p-4 bg-background rounded-lg border border-primary/10 flex items-center justify-between">
                    <span className="font-medium text-muted-foreground">Ingreso Estimado:</span>
                    <div className="flex items-center gap-2 text-2xl font-bold text-primary">
                        <TrendingUp className="w-6 h-6" />
                        ${estimatedRevenue.toLocaleString()} <span className="text-sm font-normal text-muted-foreground">/mes</span>
                    </div>
                </div>
            </CardContent>
        </Card>
    );
};
