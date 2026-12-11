"use client";

import { useState, useEffect } from "react";
import { NavLogo } from "./nav-logo";
import { NavMenuDesktop } from "./nav-menu-desktop";
import { NavSearch } from "./nav-search";
import { ModeToggle } from "./mode-toggle";
import { NavMenuMobile } from "./nav-menu-mobile";

const navigation = [
    { name: "Inicio", href: "/" },
    { name: "Guías", href: "/blog" },
    {
        name: "Estrategias",
        href: "/estrategias",
        submenu: [
            { name: "Todas las Estrategias", href: "/estrategias" },
            { name: "Automatización", href: "/estrategias?category=Automatización" },
            { name: "Productos Digitales", href: "/estrategias?category=Productos%20Digitales" },
            { name: "Educación", href: "/estrategias?category=Educación" },
        ]
    },
    { name: "Recursos", href: "/recursos" },
    { name: "Acerca de", href: "/acerca-de" },
];

export default function Navbar() {
    const [mounted, setMounted] = useState(false);

    // Evitar hidratación no coincidente
    useEffect(() => {
        setMounted(true);
    }, []);

    if (!mounted) {
        return null;
    }

    return (
        <nav className="container flex h-16 items-center justify-between px-4" aria-label="Navegación principal">
            {/* Logo */}
            <NavLogo />

            {/* Navegación para desktop */}
            <NavMenuDesktop navigation={navigation} />

            {/* Controles de búsqueda y tema */}
            <div className="flex items-center gap-2">
                <NavSearch />
                <ModeToggle className="hidden md:block" />
                <NavMenuMobile navigation={navigation} />
            </div>
        </nav>
    );
}
