import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Contacto — Archivo Pascal.dev",
  robots: { index: false, follow: true },
};

export default function ContactPage() {
  return (
    <section className="mx-auto max-w-3xl px-6 py-16">
      <h1 className="text-3xl font-semibold tracking-tight">Contacto</h1>
      <p className="mt-4 text-muted-foreground">Esta ruta pertenece a la etapa editorial anterior. El laboratorio no dispone de un formulario de contacto activo y no recoge mensajes desde esta página.</p>
      <Link href="/archivo" className="mt-6 inline-flex min-h-11 items-center underline underline-offset-4">Volver al archivo</Link>
    </section>
  );
}
