# Pascal.dev · Laboratorio de ingeniería creativa

Investigación independiente donde arte, ciencia, diseño, tecnología e ingeniería convergen. Aprender construyendo, comprender mecanismos, comparar alternativas y transformar descubrimientos en capacidades propias de Pascal.dev.

## Documentación

- [PRODUCT.md](PRODUCT.md): propósito, esencia, público y alcance.
- [DESIGN.md](DESIGN.md): dirección artística y contratos de experiencia.
- [Modelo de investigación](docs/RESEARCH-MODEL.md): disciplinas, evolución y prioridades.
- [Contrato de experimentos](docs/EXPERIMENT-CONTRACT.md): ficha, pruebas y evidencia.
- [AGENTS.md](AGENTS.md): instrucciones operativas.

## Rutas actuales

| Ruta | Experiencia |
| --- | --- |
| / | Lienzo 001: forma, materia y espacio |
| /archivo/indice | Índice anterior de experimentos |
| /laboratorio | Pliegue. Compara color por fibra y luz rasante sobre la misma geometría |
| /laboratorio/contrapeso | Contrapeso. Desplaza el énfasis de una frase con tipografía variable |
| /laboratorio/estudio | Estudio 01: geometría, SVG y Canvas 2D |
| /archivo | Mesa de pruebas, guías, estrategias y recursos de la etapa editorial |

El primer playground combina investigación e ingeniería en /laboratorio/estudio. La arquitectura completa de cuatro espacios sigue en evolución.

## Trabajo en la nube y entorno opcional local

GitHub es la base versionada; GitHub Actions verifica cambios y Vercel genera previews de ramas. Usar el commit exacto para la evaluación y no publicar en producción sin autorización. El portafolio vive en otro repositorio.

Node.js 24.x y pnpm 10.18.2 (declarado en package.json). Usar solo pnpm.

```sh
corepack pnpm install --frozen-lockfile
corepack pnpm check
corepack pnpm dev
```

En Rex, si se usa localmente, separar Desarrollo y Calidad. Comprobar recorrido, teclado, tacto, reflow y movimiento reducido. La ruta /contacto es heredada y no tiene servicio de envío activo; no usarla para captar datos reales.

Dirección vigente: [Lienzo vivo v2.0](docs/LIVING-CANVAS.md). Los estudios técnicos se conservan como espacios secundarios.
