# Estudio de dirección artística — Fases 1 y 2, 2026-12-11

## Base y diagnóstico
- Baseline artística 001: 079f3186257cd2084ec44ced69698fd31795e211. 014: 759414dc759da40b70726db526f4d6616fd6e6ff; rama de respaldo archive/origen-014-baseline.
- CI 48901537836: 34 pruebas unitarias y build aprobados; QA navegador falla esperando escena 2 al entrar en Espacio. Capturas reales 014-forma y 014-materia demuestran que ambos capítulos renderizan, aunque la forma queda recortada arriba y el fondo aún delimita un rectángulo. No hay evidencia suficiente para atribuir el timeout a una sola causa.
- Estabilización: escena absoluta anclada al escenario, no al área de grid que cambia; observación del área persistente, manejo de dimensiones transitorias nulas, separación temprana del sombreado Origen para evitar cálculos de iluminación innecesarios. QA exige selección real, frame dibujado y diagnóstico de estado/rectángulo si falla. No se cambia la dirección artística ni se reduce la exigencia.

## Investigación — referencias primarias de sus autores
| Caso | Mecanismo documentado | Transferencia propuesta |
|---|---|---|
| [Still, Ming Jyun Hung](https://tympanus.net/codrops/2026/09/09/still-from-akira-to-ink-wash-building-a-generative-garden-in-webgpu/) | Lenguaje de tinta, tejido y crecimiento inspirado en arte japonés; coherencia de textura y composición antes de elegir shader. | Un sistema material propio, no realismo por defecto; la obra y el entorno comparten marcas y ritmo. |
| [The Spark, The Digital Panda](https://tympanus.net/codrops/2026/01/09/the-spark-engineering-an-immersive-story-first-web-experience/) | Storyboard de una transformación de ciudad antes de elegir herramientas, cámara y mundo responden a narrativa. | Definir estados narrativos y transiciones con bocetos; no copiar scroll dirigido ni audio automático. |
| [San Rita](https://tympanus.net/codrops/2026/03/24/digital-craft-wild-soul-building-san-ritas-topographic-web-experience/) | Mapa como navegación; cámara unifica relato; subsistemas ligeros HTML/SVG preservan continuidad. | Navegación espacial con propósito, motor pesado solo donde aporta valor. |
| [Isabel Moranta](https://tympanus.net/codrops/2024/12/05/case-study-isabel-moranta-portfolio-2024/) | Ruido procedural sensible a velocidad del gesto y versión simplificada con movimiento reducido. | Respuesta gradual y controlable; reposo diseñado, no decoración permanente. |
| [Podium](https://tympanus.net/codrops/2026/06/23/podium-building-a-website-where-running-becomes-storytelling/) | Continuidad temporal y contención visual. | Coreografía con ritmo, pausas y foco. |

Fuentes: artículos de proceso, no auditoría de los sitios en hardware real. No se copia identidad.

## Propuesta de lenguaje propio: Organismo espacial (pendiente de aprobación)
Un entorno que cambia de función y no una colección de pantallas. Forma: descubrimiento del gesto y crecimiento; Materia: cambio de percepción, no un selector de colores; Espacio: transformación de la relación entre contenido y entorno; Atlas: recuperación de estados reales. En reposo la composición debe funcionar como pieza autónoma. Evitar malla plástica, título gigante, HUD ornamental, efectos que compitan entre sí. Mantener texto semántico, contraste, foco, teclado, tacto, alternativa y navegación directa.
Antes de implementar: storyboard de 4 estados con 1 acción principal por estado, composición a 1280×800 y 390×844, mapa de transiciones (inicio, cambio, interrupción, reposo), comparación lado a lado con 001/014. Prototipo visual independiente del motor; aprobación humana de lenguaje, no solo build. Después implementar el mínimo necesario y evaluar: percepción de continuidad, comprensión sin instrucciones, cambio perceptible, respuesta a gesto, pausa, reflow y latencia/frames medidos en equipo físico. No añadir dependencias en fase 1/2.
