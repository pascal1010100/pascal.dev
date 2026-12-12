"use client";

import Link from "next/link";
import { useState } from "react";
import { Search, Menu, X, ChevronDown, Sun, Moon } from "lucide-react";
import { usePathname, useRouter } from "next/navigation";
import { useTheme } from "next-themes";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";

interface NavigationItem {
    name: string;
    href: string;
    submenu?: { name: string; href: string }[];
}

interface NavMenuMobileProps {
    navigation: NavigationItem[];
}

export function NavMenuMobile({ navigation }: NavMenuMobileProps) {
    const [isOpen, setIsOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState("");
    const [activeSubmenu, setActiveSubmenu] = useState<string | null>(null);

    const pathname = usePathname();
    const router = useRouter();
    const { theme, setTheme } = useTheme();

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        if (searchQuery.trim()) {
            router.push(`/buscar?q=${encodeURIComponent(searchQuery)}`);
            setSearchQuery("");
            setIsOpen(false);
        }
    };

    const toggleSubmenu = (name: string) => {
        setActiveSubmenu(activeSubmenu === name ? null : name);
    };

    const toggleTheme = () => {
        setTheme(theme === "dark" ? "light" : "dark");
    };

    return (
        <>
            <button
                type="button"
                className="rounded-full p-2 text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground md:hidden"
                onClick={() => setIsOpen(!isOpen)}
                aria-label={isOpen ? "Cerrar menú" : "Abrir menú"}
                aria-expanded={isOpen}
            >
                {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="absolute top-16 left-0 w-full overflow-hidden border-t bg-background shadow-lg md:hidden z-50"
                    >
                        <div className="container px-4 py-3 bg-background">
                            <form onSubmit={handleSearch} className="mb-4">
                                <div className="relative">
                                    <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                                    <input
                                        type="text"
                                        placeholder="Buscar..."
                                        value={searchQuery}
                                        onChange={(e) => setSearchQuery(e.target.value)}
                                        className="w-full rounded-lg border border-input bg-background py-2 pl-10 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
                                        aria-label="Buscar en el sitio"
                                    />
                                </div>
                            </form>
                            <nav className="flex flex-col space-y-1">
                                {navigation.map((item) => (
                                    <div key={item.name} className="relative">
                                        <div className="flex items-center justify-between">
                                            <Link
                                                href={item.href}
                                                className={cn(
                                                    "flex-1 rounded-md px-3 py-2 text-sm font-medium text-foreground hover:bg-accent",
                                                    pathname === item.href && "font-semibold text-primary"
                                                )}
                                                onClick={() => setIsOpen(false)}
                                            >
                                                {item.name}
                                            </Link>
                                            {item.submenu && (
                                                <button
                                                    onClick={() => toggleSubmenu(item.name)}
                                                    className="p-2 text-muted-foreground"
                                                    aria-expanded={activeSubmenu === item.name}
                                                >
                                                    <ChevronDown className={cn(
                                                        "h-4 w-4 transition-transform",
                                                        activeSubmenu === item.name && "rotate-180"
                                                    )} />
                                                </button>
                                            )}
                                        </div>

                                        {item.submenu && activeSubmenu === item.name && (
                                            <div className="ml-4 mt-1 space-y-1 border-l-2 border-muted pl-3 py-1">
                                                {item.submenu.map((subItem) => (
                                                    <Link
                                                        key={subItem.href}
                                                        href={subItem.href}
                                                        className="block rounded-md px-3 py-2 text-sm text-muted-foreground hover:bg-accent hover:text-accent-foreground"
                                                        onClick={() => setIsOpen(false)}
                                                    >
                                                        {subItem.name}
                                                    </Link>
                                                ))}
                                            </div>
                                        )}
                                    </div>
                                ))}

                                {/* Toggle de tema en móvil */}
                                <button
                                    type="button"
                                    onClick={toggleTheme}
                                    className="flex w-full items-center rounded-md px-3 py-2 text-sm text-left text-foreground hover:bg-accent"
                                >
                                    {theme === "dark" ? (
                                        <>
                                            <Sun className="mr-2 h-4 w-4" />
                                            Cambiar a tema claro
                                        </>
                                    ) : (
                                        <>
                                            <Moon className="mr-2 h-4 w-4" />
                                            Cambiar a tema oscuro
                                        </>
                                    )}
                                </button>
                            </nav>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
