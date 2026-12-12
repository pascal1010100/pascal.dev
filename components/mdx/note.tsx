import React from 'react';
import { cn } from '@/lib/utils';
import { Info, AlertTriangle, CheckCircle, Lightbulb } from 'lucide-react';

interface NoteProps {
    type?: 'info' | 'warning' | 'success' | 'tip';
    title?: string;
    children: React.ReactNode;
}

export const Note = ({ type = 'info', title, children }: NoteProps) => {
    const styles = {
        info: 'bg-blue-50 dark:bg-blue-950/30 border-blue-200 dark:border-blue-800 text-blue-800 dark:text-blue-200',
        warning: 'bg-yellow-50 dark:bg-yellow-950/30 border-yellow-200 dark:border-yellow-800 text-yellow-800 dark:text-yellow-200',
        success: 'bg-green-50 dark:bg-green-950/30 border-green-200 dark:border-green-800 text-green-800 dark:text-green-200',
        tip: 'bg-purple-50 dark:bg-purple-950/30 border-purple-200 dark:border-purple-800 text-purple-800 dark:text-purple-200'
    };

    const icons = {
        info: <Info className="w-5 h-5 mt-0.5" />,
        warning: <AlertTriangle className="w-5 h-5 mt-0.5" />,
        success: <CheckCircle className="w-5 h-5 mt-0.5" />,
        tip: <Lightbulb className="w-5 h-5 mt-0.5" />
    };

    return (
        <div className={cn("flex gap-3 p-4 my-6 rounded-lg border", styles[type])}>
            <div className="shrink-0">{icons[type]}</div>
            <div className="flex-1 space-y-1">
                {title && <h4 className="font-semibold">{title}</h4>}
                <div className="text-sm leading-relaxed opacity-90">{children}</div>
            </div>
        </div>
    );
};
