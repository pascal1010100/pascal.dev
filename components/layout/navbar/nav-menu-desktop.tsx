"use client";

import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { useState } from "react";
import { usePathname } from "next/navigation";

interface NavigationItem {
    name: string;
    href: string;
    submenu?: { name: string; href: string }[];
}

interface NavMenuDesktopProps {
    navigation: NavigationItem[];
}

export function NavMenuDesktop({ navigation }: NavMenuDesktopProps) {
    const pathname = usePathname();
    const [activeSubmenu, setActiveSubmenu] = useState<string | null>(null);

    return (
        <div className="hidden md:flex md:items-center md:gap-1">
            {navigation.map((item) => (
                <div
                    key={item.name}
                    className="relative group h-full flex items-center"
                    onMouseEnter={() => item.submenu && setActiveSubmenu(item.name)}
                    onMouseLeave={() => setActiveSubmenu(null)}
                >
                    <Link
                        href={item.href}
                        className={cn(
                            "flex items-center gap-1 rounded-md px-3 py-2 text-sm font-medium transition-colors",
                            "text-muted-foreground hover:bg-accent hover:text-accent-foreground",
                            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
                            pathname === item.href && "text-foreground font-semibold"
                        )}
                        onFocus={() => item.submenu && setActiveSubmenu(item.name)}
                    >
                        {item.name}
                        {item.submenu && (
                            <ChevronDown className={cn(
                                "h-4 w-4 transition-transform",
                                activeSubmenu === item.name && "rotate-180"
                            )} />
                        )}
                    </Link>

                    {item.submenu && activeSubmenu === item.name && (
                        <motion.div
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            transition={{ duration: 0.2 }}
                            className="absolute left-0 top-full w-48 pt-2 z-50"
                        >
                            <div className="bg-background border rounded-lg shadow-lg py-2 overflow-hidden">
                                {item.submenu.map((subItem) => (
                                    <Link
                                        key={subItem.href}
                                        href={subItem.href}
                                        className="block px-4 py-2 text-sm text-muted-foreground hover:bg-accent hover:text-accent-foreground transition-colors"
                                        onClick={() => setActiveSubmenu(null)}
                                    >
                                        {subItem.name}
                                    </Link>
                                ))}
                            </div>
                        </motion.div>
                    )}
                </div>
            ))}
        </div>
    );
}
