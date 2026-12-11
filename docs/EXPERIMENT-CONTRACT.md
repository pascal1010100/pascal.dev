# Contrato de investigación — v1.0

Cada pieza investiga un fenómeno y conserva una identidad propia. No uniformar su estética ni seleccionar el motor antes de entender la intención. Ver [modelo de investigación](RESEARCH-MODEL.md).

## Ficha mínima reproducible

- Identificador, título, disciplina, nivel, estado y commit de referencia.
- Pregunta, propósito, hipótesis y fundamento (no presentar hipótesis como resultado).
- Obra y playground, si corresponde: gesto, estados, resultado perceptible, teclado, tacto, reposo y alternativa sin movimiento.
- Mecanismo: entradas, parámetros, unidades, límites, semilla cuando aplique y representación de reposo.
- Elección técnica, alternativa más simple, versiones y fuentes.
- Protocolo: variable independiente, condiciones controladas, comparación, criterio de éxito y mediciones apropiadas.
- Evidencia: fecha, commit, navegador, tamaño, DPR, hardware, métricas con unidades, capturas, resultados y defectos. Distinguir no ejecutado, fallido y aprobado.
- Aprendizaje: observaciones, incertidumbre, limitaciones, siguiente pregunta y posibilidades de transferencia. Decisión de madurez sustentada en evidencia.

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
5. Registrar decisiones, resultados, pruebas omitidas y alcance de transferencia.
6. Aprobación humana antes de merge o producción.

## Plantilla breve para comenzar

Pregunta · hipótesis · disciplina · experiencia prevista · variables · mecanismos candidatos · criterio de éxito · plan de prueba · evidencia · límites · siguiente paso.

No exigir una investigación completa para un boceto exploratorio; declarar el nivel y el alcance con honestidad.
