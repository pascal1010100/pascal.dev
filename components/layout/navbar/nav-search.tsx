"use client";

import { useState } from "react";
import { Search, X } from "lucide-react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";

export function NavSearch() {
    const [searchOpen, setSearchOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState("");
    const router = useRouter();

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        if (searchQuery.trim()) {
            router.push(`/buscar?q=${encodeURIComponent(searchQuery)}`);
            setSearchQuery("");
            setSearchOpen(false);
        }
    };

    return (
        <>
            <AnimatePresence>
                {searchOpen && (
                    <motion.div
                        initial={{ opacity: 0, width: 0 }}
                        animate={{ opacity: 1, width: 200 }}
                        exit={{ opacity: 0, width: 0 }}
                        className="hidden md:block overflow-hidden"
                    >
                        <form onSubmit={handleSearch} className="w-full">
                            <div className="relative">
                                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                                <input
                                    type="text"
                                    placeholder="Buscar..."
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    className="w-full rounded-full border border-input bg-background py-2 pl-10 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
                                    aria-label="Buscar en el sitio"
                                    autoFocus
                                />
                            </div>
                        </form>
                    </motion.div>
                )}
            </AnimatePresence>

            <button
                type="button"
                className="rounded-full p-2 text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
                aria-label={searchOpen ? "Cerrar búsqueda" : "Buscar"}
                onClick={() => setSearchOpen(!searchOpen)}
            >
                {searchOpen ? <X className="h-5 w-5" /> : <Search className="h-5 w-5" />}
            </button>
        </>
    );
}
