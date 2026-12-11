# Laboratorio de diseño · Pascal.dev

Un sitio para probar cómo una idea de diseño cambia lo que alguien percibe, entiende o puede hacer en la web. Cada experimento formula una pregunta, ofrece un gesto para investigarla y explica qué cambia en la pieza.

| Ruta | Experiencia |
| --- | --- |
| `/` | Portada e índice de experimentos |
| `/laboratorio` | Pliegue. Compara color por fibra y luz rasante sobre la misma geometría |
| `/laboratorio/contrapeso` | Contrapeso. Desplaza el énfasis de una frase con tipografía variable |
| `/archivo` | Mesa de pruebas, guías, estrategias y recursos de la etapa editorial |

## Ejecutar en Rex

En Desarrollo, inicia Next.js con `corepack pnpm dev` y abre la URL que muestra la terminal. En Calidad, comprueba el recorrido desde la portada hasta cada pieza, los controles con teclado y tacto, el reflujo y el movimiento reducido.

```sh
corepack pnpm exec tsc --noEmit
corepack pnpm build
```

[PRODUCT.md](PRODUCT.md) describe el propósito. [DESIGN.md](DESIGN.md) registra el sistema común y las decisiones de cada pieza.

## Verificación reproducible

Node.js 24.x y pnpm 10.18.2 (declarado en package.json). Usar solo pnpm.

```sh
corepack pnpm install --frozen-lockfile
corepack pnpm check
```

El build debe pasar antes de evaluar un preview. No fusionar ni promover a producción sin autorización. La ruta `/contacto` es heredada y no tiene un servicio de envío configurado; no usarla para captar datos reales.
