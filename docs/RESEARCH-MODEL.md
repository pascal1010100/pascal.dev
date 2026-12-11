# Modelo de investigación y madurez — v1.0

Fecha: 2026-12-11. Dirección acordada para el laboratorio; no certificación de capacidades ni autorización de producción.

## Líneas de investigación

| Disciplina | Preguntas y medios posibles |
| --- | --- |
| Forma | Geometría, matemáticas, sistemas generativos; SVG, Canvas, Three.js. |
| Materia | Luz, textura, óptica y superficies; Canvas, GLSL, materiales, TSL. |
| Vida | Crecimiento, organismos, emergencia y simulación. |
| Movimiento | Física, gestos, continuidad y coreografía; CSS, WAAPI, Motion. |
| Espacio | Profundidad, narrativa y navegación; composición, View Transitions, 3D. |
| Lenguaje | Tipografía, símbolos, composición e identidades generativas. |
| Interacción | Percepción, ergonomía, accesibilidad y comportamiento de interfaces. |
| Inteligencia | Interfaces adaptativas, estado y generación controlada; IA solo si aporta. |
| Ingeniería | Arquitectura, compatibilidad, rendimiento, herramientas y reproducibilidad. |

Las tecnologías son candidatas. Verificar soporte, versión, licencia, coste y alternativa antes de adoptar. No instalar por cubrir una categoría.

## Niveles de evolución

Los niveles califican investigaciones concretas, no a las personas. El laboratorio puede tener investigaciones en distintos niveles simultáneamente.

| Nivel | Estado | Evidencia para avanzar |
| --- | --- | --- |
| 1 | Exploración | Pregunta delimitada, fundamento y alternativas identificadas. |
| 2 | Experimentación | Prototipo original reproducible, mecanismo explicado, interacción y límites básicos. |
| 3 | Investigación sistemática | Hipótesis contrastada, comparación justa o prueba de comportamiento, entorno registrado, observaciones y límites. |
| 4 | Ingeniería creativa | Técnica separada y reutilizable, contrato, pruebas, fallback y coste medido según alcance. |
| 5 | Innovación propia | Sistema o lenguaje distintivo, iteraciones documentadas y utilidad demostrada frente a alternativas. No afirmar novedad universal sin investigación. |
| 6 | Transferencia | Aplicación concreta con adaptación al contexto, validación independiente, aprobación y resultados registrados. |

### Punto de partida comprobado

- Pliegue: nivel 2 provisional. Geometría y renderizador propios; tres pruebas unitarias de invariantes verificadas previamente; faltan medición y revisión visual en navegador.
- Contrapeso: nivel 2 provisional. Prototipo de peso tipográfico variable; faltan pruebas de interacción y comprensión.
- Mesa de pruebas: archivo heredado; no se clasifica como investigación activa.
- Laboratorio: transición del nivel 2 al 3. CI y previews disponibles; no implican certificación artística, accesibilidad ni rendimiento.

## Ciclo de investigación

1. Preguntar: qué queremos comprender y por qué importa.
2. Estudiar: fundamentos y referencias; separar hechos de hipótesis.
3. Diseñar: una experiencia y una prueba; definir variables, controles y criterios antes de implementar.
4. Construir: solución mínima reproducible; aislar geometría, estado, representación y ciclo de vida.
5. Comparar: misma tarea, datos, dimensiones y condiciones cuando corresponda. Registrar diferencias de equivalencia, primer render, respuesta, coste y limitaciones; no inferir FPS de tiempo de CPU.
6. Reflexionar: qué aprendimos, qué no sabemos y cuál es la siguiente pregunta.
7. Transferir: proponer patrón o capacidad solo si la evidencia lo sostiene; validar en otro contexto antes de adoptar.

## Relaciones con el sistema de trabajo

GitHub conserva decisiones del proyecto, código y evidencias reproducibles. Notion — Pascal Experience Engineering y Design & Engineering System — organiza metodología y transferencia de conocimiento; no duplicar sus registros sin necesidad. Vercel permite revisar previews de commits exactos; la Mac no es requisito para avanzar. El portafolio y los sitios de clientes conservan repositorios, identidades y aprobaciones independientes.

## Próxima investigación propuesta

Pliegue: ¿cómo cambia la percepción de una misma forma cuando cambia el mecanismo de iluminación o representación? Conservar obra y baseline. Diseñar un playground independiente; comenzar por comprender los parámetros y comparar SVG/Canvas cuando sea equivalente. Evaluar WebGL/Three o shaders solo con una pregunta que lo justifique. Registrar resultados sin presuponer que un motor es superior.

Antes de implementar: verificar visualmente el baseline, definir hipótesis y alcance, y elegir qué variables controlar. No implica rediseño ni adopción automática de WebGPU.
