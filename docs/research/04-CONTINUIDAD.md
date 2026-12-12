# 004 — Continuidad espacial y movimiento

Dirección aprobada: Laboratorio de aplicaciones inmersivas. Baseline recuperable: 66ccc615152882c0a2e5c05c73c3d5f9b46eba31.

## Diagnóstico del baseline (lectura de código)
El renderer interpola con factor fijo por frame (dependiente de Hz); no hay tiempo en el shader; la composición cambia instantáneamente; la interfaz tiene un marco separado de la escultura. No son mediciones de FPS. La utilidad de guardar variaciones se conserva.

## Referentes y elección
- The Spark, The Digital Panda: https://tympanus.net/codrops/2026/01/09/the-spark-engineering-an-immersive-story-first-web-experience/ — narrativa y secuencia antes que efectos.
- Podium, San Rita: https://tympanus.net/codrops/2026/06/23/podium-building-a-website-where-running-becomes-storytelling/ — el objeto compartido conecta estados.
- Motion layout: https://motion.dev/docs/react-layout-animations — FLIP para desplazamientos y tamaños; usamos framer-motion existente.
- MDN View Transitions: https://developer.mozilla.org/en-US/docs/Web/API/View_Transition_API — candidato para rutas futuras, no se usa aquí para evitar capturar y sustituir la escena persistente.
- web.dev: https://web.dev/articles/animations-guide — priorizar transform/opacity y medir paint.
- PEE narrativa y coreografía: https://app.notion.com/p/433c52c9d146810daf97d2db3848127d — estado funcional independiente, alternativas, acceso directo y movimiento controlable.

## Implementación 004
Resorte crítico con solución analítica por dt; gesto, escena y material con frecuencias diferenciadas. Canvas persistente y FLIP para composición, indicador compartido, entrada de texto. La escultura conserva su geometría y adquiere deriva temporal moderada de luz, forma y orientación. Ambiente activo por defecto con pausa visible, reduced motion y suspensión al ocultar pestaña, viewport o panel. Presupuesto GPU ambiental reducido, máximo nominal 30 dibujos/s; no garantiza 30 FPS. Las transiciones no bloquean acciones. No se añade dependencia.

## Criterios de evaluación
Comparar estados, invertir transición, teclado, pausa, reduced motion, conservar variaciones, móvil 320/390px, contexto perdido, recursos y tiempos en dispositivo real. Browser QA y mediciones pendientes hasta tener resultados. No afirmar que el nivel visual avanzado se alcanzó por implementar estas técnicas.

## Siguientes hipótesis
1. Lenguaje de movimiento: evaluar ritmo, entradas, salida, continuidad y microgestos con tareas reales.
2. Materialidad: materiales verdaderamente diferenciados y deformaciones, no solo paletas; evaluar TSL/WebGPU con un problema concreto.
3. Aplicación completa: usar escenas para resolver tareas funcionales de distintas naturalezas, sin catálogo de demos.
4. Calidad: validar GPU y rendimiento en móvil físico, accesibilidad, composición y transferencia a proyectos.
