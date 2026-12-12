import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';

// Define paths
// Define paths
const STRATEGIES_PATH = path.join(process.cwd(), 'content/estrategias');
const BLOG_PATH = path.join(process.cwd(), 'content/blog');

// Types
export interface BaseMetadata {
    slug: string;
    title: string;
    description: string;
    image: string;
    date: string;
    category: string;
    tags?: string[];
    readTime?: string;
}

export interface StrategyMetadata extends BaseMetadata {
    difficulty?: 'Principiante' | 'Intermedio' | 'Avanzado';
    // Custom fields for strategies
    features?: string[];
    tools?: { name: string; description: string }[];
    automationTools?: string[];
    revenuePotential?: {
        min: number;
        max: number;
        currency: string;
        period: 'mes' | 'año';
    };
    pricingStrategy?: {
        model: string;
        description: string;
        successStory?: {
            example: string;
            result: string;
        };
    };
    successStory?: {
        example: string;
        result: string;
    };
}

export interface BlogPostMetadata extends BaseMetadata {
    author: string;
    authorAvatar: string;
}

// Helper generic function
function getSlugs(dirPath: string): string[] {
    if (!fs.existsSync(dirPath)) return [];
    return fs.readdirSync(dirPath)
        .filter((path) => /\.mdx?$/.test(path))
        .map((path) => path.replace(/\.mdx?$/, ''));
}

function getItemBySlug<T>(dirPath: string, slug: string): (T & { content: string, slug: string }) | null {
    const realSlug = slug.replace(/\.mdx?$/, '');
    const filePath = path.join(dirPath, `${realSlug}.mdx`);

    if (!fs.existsSync(filePath)) {
        return null;
    }

    const fileContents = fs.readFileSync(filePath, 'utf8');
    const { data, content } = matter(fileContents);

    return {
        slug: realSlug,
        ...data,
        content,
    } as T & { content: string, slug: string };
}

function getAllItems<T extends BaseMetadata>(dirPath: string): T[] {
    const slugs = getSlugs(dirPath);
    const items = slugs
        .map((slug) => getItemBySlug<T>(dirPath, slug))
        .filter((post): post is T & { content: string, slug: string } => post !== null)
        .sort((post1, post2) => (post1.date > post2.date ? -1 : 1)); // sorting by date descending assuming date exists

    // Return only metadata, stripped of content for lists
    return items.map(item => {
        const metadata: T & { content?: string } = { ...item };
        delete metadata.content;
        return metadata;
    });
}


// --- Strategy Exports ---

export type Strategy = StrategyMetadata & { content: string };

export function getStrategySlugs(): string[] {
    return getSlugs(STRATEGIES_PATH);
}

export function getStrategyBySlug(slug: string): Strategy | null {
    return getItemBySlug<StrategyMetadata>(STRATEGIES_PATH, slug);
}

export function getAllStrategies(): StrategyMetadata[] {
    return getAllItems<StrategyMetadata>(STRATEGIES_PATH);
}

// --- Blog Exports ---

export type BlogPost = BlogPostMetadata & { content: string };

export function getBlogSlugs(): string[] {
    return getSlugs(BLOG_PATH);
}

export function getBlogPostBySlug(slug: string): BlogPost | null {
    return getItemBySlug<BlogPostMetadata>(BLOG_PATH, slug);
}

export function getAllBlogPosts(): BlogPostMetadata[] {
    return getAllItems<BlogPostMetadata>(BLOG_PATH);
}
