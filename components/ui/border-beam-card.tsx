'use client';

import { cn } from "@/lib/utils";

interface BorderBeamCardProps extends React.HTMLAttributes<HTMLDivElement> {
    children: React.ReactNode;
    className?: string;
    beamColor?: string;
}

export function BorderBeamCard({
    children,
    className,
    beamColor = "from-primary via-purple-500 to-blue-500",
    ...props
}: BorderBeamCardProps) {
    return (
        <div className={cn("relative group p-[2px] rounded-xl overflow-hidden", className)} {...props}>
            <div className={cn(
                "absolute inset-0 bg-gradient-to-r opacity-50 blur-lg transition-opacity duration-500 group-hover:opacity-100 animate-border-spin",
                beamColor
            )} />
            <div className="relative h-full bg-card dark:bg-[#0a0f1c] rounded-[10px] overflow-hidden">
                {children}
            </div>
        </div>
    );
}
