import React from 'react';
import { BlogPost, Strategy } from '@/lib/mdx';

interface JsonLdProps {
    post: BlogPost | Strategy;
    url: string;
}

export function JsonLd({ post, url }: JsonLdProps) {
    const jsonLd = {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: post.title,
        description: post.description,
        image: post.image,
        datePublished: post.date,
        dateModified: post.date,
        author: {
            '@type': 'Person',
            name: (post as any).author
                ? (typeof (post as any).author === 'string'
                    ? (post as any).author
                    : (post as any).author.name)
                : 'Pascal Espíritu',
        },
        publisher: {
            '@type': 'Organization',
            name: 'Pascal Dev',
            logo: {
                '@type': 'ImageObject',
                url: 'https://pascal.dev/logo.png',
            },
        },
        mainEntityOfPage: {
            '@type': 'WebPage',
            '@id': url,
        },
    };

    return (
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
    );
}
