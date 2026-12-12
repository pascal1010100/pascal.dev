import Link from 'next/link';
import { Note } from '@/components/mdx/note';
import { ROICalculator } from '@/components/mdx/roi-calculator';
import { SmartCTA } from '@/components/monetization/SmartCTA';

// --- Standard HTML Replacements ---

const components = {
    h1: (props: any) => (
        <h1 className="text-3xl font-bold tracking-tight mt-8 mb-4 lg:text-4xl" {...props} />
    ),
    h2: (props: any) => (
        <h2 className="text-2xl font-semibold tracking-tight mt-10 mb-4 pb-2 border-b lg:text-3xl" {...props} />
    ),
    h3: (props: any) => (
        <h3 className="text-xl font-semibold tracking-tight mt-8 mb-4 lg:text-2xl" {...props} />
    ),
    p: (props: any) => (
        <p className="leading-7 [&:not(:first-child)]:mt-6 text-muted-foreground/90 text-lg" {...props} />
    ),
    a: ({ href, ...props }: any) => {
        const isInternal = href && (href.startsWith('/') || href.startsWith('#'));
        if (isInternal) {
            return (
                <Link
                    href={href}
                    className="font-medium text-primary underline underline-offset-4 hover:text-primary/80 transition-colors"
                    {...props}
                />
            );
        }
        return (
            <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-primary underline underline-offset-4 hover:text-primary/80 transition-colors inline-flex items-center gap-0.5"
                {...props}
            />
        );
    },
    ul: (props: any) => (
        <ul className="my-6 ml-6 list-disc [&>li]:mt-2 text-muted-foreground" {...props} />
    ),
    ol: (props: any) => (
        <ol className="my-6 ml-6 list-decimal [&>li]:mt-2 text-muted-foreground" {...props} />
    ),
    li: (props: any) => (
        <li className="pl-2" {...props} />
    ),
    blockquote: (props: any) => (
        <blockquote className="mt-6 border-l-4 border-primary pl-6 py-1 italic bg-muted/30 rounded-r-lg" {...props} />
    ),
    img: (props: any) => (
        // eslint-disable-next-line @next/next/no-img-element
        <img className="rounded-xl border shadow-sm my-8 w-full" alt={props.alt} {...props} />
    ),
    hr: (props: any) => (
        <hr className="my-10 border-muted" {...props} />
    ),
    table: (props: any) => (
        <div className="my-6 w-full overflow-y-auto">
            <table className="w-full text-sm" {...props} />
        </div>
    ),
    tr: (props: any) => (
        <tr className="m-0 border-t p-0 even:bg-muted/50" {...props} />
    ),
    th: (props: any) => (
        <th className="border px-4 py-3 text-left font-bold [&[align=center]]:text-center [&[align=right]]:text-right bg-muted/80" {...props} />
    ),
    td: (props: any) => (
        <td className="border px-4 py-3 text-left [&[align=center]]:text-center [&[align=right]]:text-right" {...props} />
    ),

    // Custom interactive components
    Note,
    ROICalculator,
    SmartCTA,
};

export default components;
