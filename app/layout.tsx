import type { ReactNode } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { ThemeProvider } from "@/components/ThemeProvider";
import { BASE_URL } from "@/lib/constants";
import "./globals.css";
import styles from "./lab.module.css";

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: "Pascal.dev — Laboratorio de diseño",
  description: "Experimentos interactivos de diseño, código creativo e ingeniería de experiencias en la web.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="es" suppressHydrationWarning>
      <body className={`${GeistSans.variable} ${GeistMono.variable} antialiased bg-background text-foreground font-sans`} suppressHydrationWarning>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          <a href="#content" className={styles.skip}>Saltar al contenido</a>
          <div className="flex min-h-screen flex-col">
            <header className={styles.masthead}>
              <Link href="/" className={styles.wordmark} aria-label="Pascal.dev, inicio">Pascal<span>.dev</span></Link>
              <nav aria-label="Navegación principal">
                <Link href="/#experimentos">Experimentos</Link>
                <Link href="/archivo">Archivo</Link>
              </nav>
            </header>
            <main id="content" className="flex-grow" tabIndex={-1}>{children}</main>
            <footer className={styles.footer}>
              <Link href="/">Laboratorio Pascal.dev</Link>
              <Link href="/#experimentos">Ver experimentos</Link>
            </footer>
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
