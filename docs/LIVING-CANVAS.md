# Lienzo vivo / dirección v2.0

Decisión de producto del 11 de diciembre de 2026: el laboratorio es una aplicación inmersiva en evolución, no un catálogo didáctico. Los estudios existentes son evidencia y espacios secundarios. Punto de restauración: d71950606fc1d7318414f77397f232cbbf69acbd en engineering/visual-lab-foundation.

## Referentes revisados
- Synfield — https://sandrabamboo.com/projects/synfield : gesto compartido, mundos con respuesta específica y alternativas. Transferencia: el comportamiento forma parte de la identidad.
- Daiki Fujita — https://tympanus.net/codrops/2026/12/09/daiki-fujita-portfolio-2026/ : experiencias diferenciadas como mundos. Transferencia: narrativa y composición coherentes.
- Propagande — https://tympanus.net/codrops/2026/12/03/procedural-organic-texture/ : material procedural con TSL/WebGPU. Transferencia: crear materialidad propia mediante código, no copiar el shader.
- Ismael Martínez — https://tympanus.net/codrops/2026/10/08/building-parallel-page-transitions-with-gsap-and-react-router/ : continuidad de escena y coordinación de contenido. Transferencia: separar estado funcional de representación; no adoptar su stack automáticamente.

## Primera dirección: Lienzo 001
Forma / Materia / Espacio. Una escultura procedural con una escena persistente. Cambiar el estado modifica el material, el color ambiental, la geometría y la composición funcional. En Espacio el contenido real de las investigaciones ocupa el área principal. No es aún un editor universal ni una plataforma multiusuario.

Mecanismo: WebGL + GLSL nativo, raymarching de una superficie plegada aproximada, iluminación por normales numéricas, materiales estilizados. Estado tipado separado del renderer. Render bajo demanda con interpolación breve, presupuesto de píxeles, pausa cuando no visible, limpieza y fallback SVG. No instalar motores adicionales. HTML conserva navegación y acciones independientes de GPU. El tacto preserva scroll vertical; teclado y reset permiten orientación.

QA requerido: compilación, controles, cambio de modo, 320px, orientación, pérdida de contexto, reduced motion, carga, capturas y mediciones físicas. No atribuir calidad artística o FPS a una compilación.
