import type { ReactNode } from "react";
import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { BASE_URL } from "@/lib/constants";
import "./globals.css";
import styles from "./lab.module.css";

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: "Pascal.dev — Laboratorio de aplicaciones inmersivas",
  description: "Un lienzo vivo para crear y transformar aplicaciones inmersivas con arte computacional.",
};
export default function RootLayout({ children }: { children: ReactNode }) {
  return <html lang="es" className="dark"><body className={`${GeistSans.variable} ${GeistMono.variable} antialiased font-sans`}><a href="#content" className={styles.skip}>Saltar al contenido</a><main id="content" tabIndex={-1}>{children}</main></body></html>;
}
