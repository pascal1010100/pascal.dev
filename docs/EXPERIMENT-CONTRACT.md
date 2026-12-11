# Contrato de investigación — propuesta inicial

Cada pieza investiga un fenómeno y conserva una identidad propia. No uniformar su estética ni seleccionar el motor antes de entender la intención.

## Ficha mínima
- Pregunta, hipótesis (no presentarla como resultado probado).
- Gesto, estados y resultado perceptible; alternativa con teclado y sin movimiento.
- Mecanismo, entradas, parámetros, semilla cuando aplique y representación de reposo.
- Elección técnica y alternativa más simple.
- Evidencia: commit, navegador, tamaño, DPR, hardware, métricas, capturas y defectos.
- Transferencia a proyectos, limitaciones y decisión: exploración, en validación o validado para un alcance definido.

## Inventario inicial
| Pieza | Pregunta | Implementación | Evidencia pendiente |
| --- | --- | --- | --- |
| Pliegue | Cómo cambia la materia percibida con luz | Geometría TypeScript, Canvas 2D, SVG | Teclado, tacto, resize, fallback, coste de render |
| Contrapeso | Cómo el peso tipográfico guía la lectura | Geist variable, React, CSS | Reflow, foco, movimiento reducido, comprensión |
| Mesa de pruebas | Archivo de la etapa editorial | HTML/CSS/React | Revisar afirmaciones y navegación |

## Puertas de calidad
1. Instalación congelada, lint, tipos, pruebas y build.
2. Preview del commit exacto, navegación y revisión visual en escritorio y móvil.
3. Teclado, foco, 320 px, zoom/reflow, reduced motion y fallback cuando aplique.
4. Medición reproducible antes de optimizar; no declarar WCAG ni rendimiento certificados sin evidencia.
5. Aprobación humana antes de merge o producción.

Las líneas futuras (forma, materia, movimiento, lenguaje, espacio e inteligencia) son propuestas, no un roadmap aprobado ni una obligación de incorporar librerías.
