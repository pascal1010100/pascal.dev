import { Suspense } from 'react';
import { Loader2 } from 'lucide-react';
import { getAllStrategies } from "@/lib/mdx";
import { EstrategiasClient } from './EstrategiasClient';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Estrategias | Pascal Dev',
  description: 'Descubre estrategias probadas para hacer crecer tu negocio en el mundo digital utilizando IA.',
};

export default async function EstrategiasPage() {
  const estrategias = getAllStrategies();

  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center"><Loader2 className="animate-spin text-primary" /></div>}>
      <EstrategiasClient initialStrategies={estrategias} />
    </Suspense>
  );
}
