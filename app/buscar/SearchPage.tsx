"use client";

import { useSearchParams, useRouter } from "next/navigation";
import { useEffect, useState, Suspense } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, Loader2, ArrowRight, LayoutGrid } from "lucide-react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import type { BlogPostMetadata, StrategyMetadata } from "@/lib/mdx";
import { Badge } from "@/components/ui/badge";

// Combined type for search results
type SearchResult = {
    type: 'estrategia' | 'blog';
    slug: string;
    title: string;
    description: string;
    category?: string;
    date?: string;
    image?: string;
    matchType?: 'title' | 'content' | 'tag';
};

export default function SearchPage({ estrategias, blogPosts }: { estrategias: StrategyMetadata[]; blogPosts: BlogPostMetadata[] }) {
    return (
        <Suspense fallback={<div className="min-h-screen flex items-center justify-center"><Loader2 className="animate-spin text-primary" /></div>}>
            <SearchContent estrategias={estrategias} blogPosts={blogPosts} />
        </Suspense>
    );
}

function SearchContent({ estrategias, blogPosts }: { estrategias: StrategyMetadata[]; blogPosts: BlogPostMetadata[] }) {
    const searchParams = useSearchParams();
    const router = useRouter();
    const query = searchParams.get("q") || "";

    const [searchTerm, setSearchTerm] = useState(query);
    const [results, setResults] = useState<SearchResult[]>([]);
    const [isSearching, setIsSearching] = useState(false);
    const [activeTab, setActiveTab] = useState<'all' | 'estrategias' | 'blog'>('all');

    useEffect(() => {
        setSearchTerm(query);
        if (query.trim()) {
            handleSearch(query);
        } else {
            setResults([]);
        }
    }, [query]);

    const handleSearch = (term: string) => {
        setIsSearching(true);

        // Simulate network delay for better UX feel
        setTimeout(() => {
            const lowerTerm = term.toLowerCase().trim();

            const strategyResults: SearchResult[] = estrategias
                .filter(e =>
                    e.title.toLowerCase().includes(lowerTerm) ||
                    e.description.toLowerCase().includes(lowerTerm) ||
                    e.tags?.some(tag => tag.toLowerCase().includes(lowerTerm))
                )
                .map(e => ({
                    type: 'estrategia',
                    slug: `/estrategias/${e.slug}`, // Fixed path
                    title: e.title,
                    description: e.description,
                    category: e.category,
                    date: e.date,
                    image: e.image,
                    matchType: e.title.toLowerCase().includes(lowerTerm) ? 'title' : 'content'
                }));

            const blogResults: SearchResult[] = blogPosts
                .filter(p =>
                    p.title.toLowerCase().includes(lowerTerm) ||
                    p.description.toLowerCase().includes(lowerTerm) ||
                    p.tags?.some(tag => tag.toLowerCase().includes(lowerTerm))
                )
                .map(p => ({
                    type: 'blog',
                    slug: `/blog/${p.slug}`,
                    title: p.title,
                    description: p.description,
                    category: p.category,
                    date: p.date,
                    image: p.image,
                    matchType: p.title.toLowerCase().includes(lowerTerm) ? 'title' : 'content'
                }));

            setResults([...strategyResults, ...blogResults]);
            setIsSearching(false);
        }, 400);
    };

    const onSearchSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (searchTerm.trim()) {
            router.push(`/buscar?q=${encodeURIComponent(searchTerm)}`);
        }
    };

    const filteredResults = activeTab === 'all'
        ? results
        : results.filter(r => r.type === (activeTab === 'estrategias' ? 'estrategia' : 'blog'));

    return (
        <div className="min-h-screen bg-background">
            {/* Search Header */}
            <div className="bg-muted/30 border-b border-border/50 py-12">
                <div className="container px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
                    <h1 className="text-3xl font-bold mb-6 text-center">Resultados de búsqueda</h1>
                    <form onSubmit={onSearchSubmit} className="relative max-w-2xl mx-auto">
                        <Input
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            placeholder="Buscar estrategias, tutoriales, artículos..."
                            className="pl-12 h-14 text-lg rounded-full shadow-sm bg-background/80 backdrop-blur-sm border-primary/20 focus-visible:ring-primary/30"
                        />
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" />
                        <Button
                            type="submit"
                            size="sm"
                            className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full"
                        >
                            Buscar
                        </Button>
                    </form>
                </div>
            </div>

            {/* Results Section */}
            <div className="container px-4 sm:px-6 lg:px-8 py-12 max-w-5xl mx-auto">
                {query && (
                    <div className="mb-8">
                        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-6">
                            <p className="text-muted-foreground">
                                Se encontraron <span className="font-medium text-foreground">{results.length}</span> resultados para «<span className="font-medium text-foreground">{query}</span>»
                            </p>

                            {/* Tabs */}
                            <div className="flex bg-muted p-1 rounded-lg">
                                <button
                                    onClick={() => setActiveTab('all')}
                                    className={`px-4 py-1.5 text-sm font-medium rounded-md transition-all ${activeTab === 'all' ? 'bg-background shadow-sm text-foreground' : 'text-muted-foreground hover:text-foreground'}`}
                                >
                                    Todo
                                </button>
                                <button
                                    onClick={() => setActiveTab('estrategias')}
                                    className={`px-4 py-1.5 text-sm font-medium rounded-md transition-all ${activeTab === 'estrategias' ? 'bg-background shadow-sm text-foreground' : 'text-muted-foreground hover:text-foreground'}`}
                                >
                                    Estrategias
                                </button>
                                <button
                                    onClick={() => setActiveTab('blog')}
                                    className={`px-4 py-1.5 text-sm font-medium rounded-md transition-all ${activeTab === 'blog' ? 'bg-background shadow-sm text-foreground' : 'text-muted-foreground hover:text-foreground'}`}
                                >
                                    Blog
                                </button>
                            </div>
                        </div>

                        {isSearching ? (
                            <div className="flex flex-col items-center justify-center py-20">
                                <Loader2 className="h-10 w-10 animate-spin text-primary mb-4" />
                                <p className="text-muted-foreground">Buscando contenido...</p>
                            </div>
                        ) : (
                            <div className="space-y-6">
                                {filteredResults.length > 0 ? (
                                    <AnimatePresence>
                                        {filteredResults.map((result, index) => (
                                            <motion.div
                                                key={`${result.type}-${result.slug}`}
                                                initial={{ opacity: 0, y: 20 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                transition={{ delay: index * 0.05 }}
                                            >
                                                <Link href={result.slug} className="block group">
                                                    <div className="bg-card hover:bg-accent/5 transition-colors border rounded-xl p-6 flex flex-col sm:flex-row gap-6">
                                                        {result.image && (
                                                            <div className="w-full sm:w-48 h-32 rounded-lg overflow-hidden bg-muted flex-shrink-0 relative">
                                                                {/* Normally use Next/Image here, using div for safety if image missing */}
                                                                <div
                                                                    className="w-full h-full bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
                                                                    style={{ backgroundImage: `url(${result.image})` }}
                                                                />
                                                            </div>
                                                        )}
                                                        <div className="flex-1">
                                                            <div className="flex items-center gap-2 mb-2">
                                                                <Badge variant={result.type === 'estrategia' ? 'default' : 'secondary'} className="uppercase text-[10px] tracking-wider">
                                                                    {result.type}
                                                                </Badge>
                                                                {result.category && (
                                                                    <span className="text-xs text-muted-foreground">• {result.category}</span>
                                                                )}
                                                                {result.date && (
                                                                    <span className="text-xs text-muted-foreground ml-auto">{result.date}</span>
                                                                )}
                                                            </div>
                                                            <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors flex items-center">
                                                                {result.title}
                                                                <ArrowRight className="h-4 w-4 ml-2 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                                                            </h3>
                                                            <p className="text-muted-foreground line-clamp-2">
                                                                {result.description}
                                                            </p>
                                                        </div>
                                                    </div>
                                                </Link>
                                            </motion.div>
                                        ))}
                                    </AnimatePresence>
                                ) : (
                                    <div className="text-center py-20 bg-muted/20 rounded-xl border border-dashed">
                                        <div className="mx-auto bg-muted h-16 w-16 rounded-full flex items-center justify-center mb-4">
                                            <Search className="h-8 w-8 text-muted-foreground" />
                                        </div>
                                        <h3 className="text-lg font-medium">No encontramos nada</h3>
                                        <p className="text-muted-foreground max-w-sm mx-auto mt-2">
                                            Intenta con otras palabras clave o explora nuestras categorías principales.
                                        </p>
                                    </div>
                                )}
                            </div>
                        )}
                    </div>
                )}

                {!query && (
                    <div className="text-center py-20">
                        <div className="max-w-md mx-auto">
                            <LayoutGrid className="h-12 w-12 mx-auto text-primary/40 mb-4" />
                            <h2 className="text-xl font-semibold mb-2">Explora nuestro contenido</h2>
                            <p className="text-muted-foreground mb-8">
                                Busca entre decenas de estrategias de automatización, artículos de blog y recursos exclusivos.
                            </p>
                            <div className="flex flex-wrap justify-center gap-2">
                                {['Automatización', 'IA', 'Ingresos Pasivos', 'Freelancing'].map(tag => (
                                    <Button
                                        key={tag}
                                        variant="outline"
                                        size="sm"
                                        onClick={() => router.push(`/buscar?q=${tag}`)}
                                    >
                                        {tag}
                                    </Button>
                                ))}
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
