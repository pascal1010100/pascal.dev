const fs = require('fs');
const path = require('path');
const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

const BLOG_DIR = path.join(process.cwd(), 'content/blog');

rl.question('Título del Post: ', (title) => {
    rl.question('Slug (opcional, dejar vacio para auto-generar): ', (slugInput) => {
        rl.question('Descripción corta: ', (description) => {
            rl.question('Categoría: ', (category) => {

                const slug = slugInput || title.toLowerCase()
                    .replace(/[áéíóúñ]/g, c => ({ 'á': 'a', 'é': 'e', 'í': 'i', 'ó': 'o', 'ú': 'u', 'ñ': 'n' }[c]))
                    .replace(/[^a-z0-9]+/g, '-')
                    .replace(/^-+|-+$/g, '');

                const date = new Date().toISOString().split('T')[0];

                const content = `---
title: "${title}"
description: "${description}"
image: "/images/blog/default.jpg"
date: "${date}"
category: "${category}"
tags: []
readTime: "5 min"
author: "Pascal Espíritu"
authorAvatar: "/images/team/pascal.jpg"
---

<SmartCTA type="newsletter" />

## Introducción

Escribe tu introducción aquí...

## Puntos Clave

1. Punto uno
2. Punto dos

<SmartCTA type="service" />

## Conclusión

Resumen final...
`;

                const filePath = path.join(BLOG_DIR, `${slug}.mdx`);

                if (fs.existsSync(filePath)) {
                    console.error('¡Error! Ya existe un post con ese slug.');
                    rl.close();
                    return;
                }

                fs.writeFileSync(filePath, content);
                console.log(`\n✅ Post creado exitosamente: ${filePath}`);
                console.log('Ahora puedes editarlo con tu editor favorito.');

                rl.close();
            });
        });
    });
});
