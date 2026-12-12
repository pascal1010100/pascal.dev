import Link from "next/link";
import { Box } from "lucide-react";

export function NavLogo() {
    return (
        <Link
            href="/"
            className="flex items-center gap-2 font-bold text-foreground transition-colors hover:text-primary"
            aria-label="Ir a la página de inicio"
        >
            <Box className="h-6 w-6 text-primary" />
            <span className="text-lg font-extrabold tracking-tight sm:text-xl">
                Pascal.dev
            </span>
        </Link>
    );
}
