# Dirección artística — Laboratorio Pascal.dev

## Intención

El visitante debe poder descubrir, percibir, explorar y comprender. La belleza surge de una relación coherente entre idea, forma, comportamiento y materialidad. La excelencia no depende de una estética oscura, futurista, editorial o de una técnica determinada. Cada obra tiene libertad artística dentro de un marco común de calidad.

## Principios de diseño

- Originalidad: partir de una pregunta propia y traducirla a una gramática visual; las referencias informan, no se copian.
- Intención: forma, tipografía, color, profundidad, luz, textura y movimiento deben aportar percepción, significado o interacción.
- Composición: jerarquía, proporción, ritmo, contraste, espacio negativo y legibilidad antes de añadir complejidad.
- Materialidad y comportamiento: definir qué parece ser la pieza, cómo responde, cuándo permanece quieta y cómo se recupera de una interrupción.
- Narrativa: orientar, permitir acceso directo y ofrecer continuidad sin bloquear navegación o imponer movimiento.
- Sensibilidad humana: teclado, tacto, foco, lectura, ergonomía, movimiento reducido y alternativas estáticas cuando correspondan.
- Refinamiento: evaluar tanto en reposo como en movimiento, en navegador y tamaños reales. No dar por verificado lo que solo se ha descrito.

## Cuatro experiencias de uso (dirección futura)

| Espacio | Carácter y criterio |
| --- | --- |
| Experiencias | La obra es protagonista. Interacción expresiva, controles imprescindibles, explicación accesible después. |
| Playground | Herramienta de aprendizaje: controles precisos, unidades, valores iniciales, restablecimiento, comparaciones equivalentes y límites claros. |
| Investigación | Lectura y comprensión; preguntas, diagramas, resultados, fuentes y distinción entre hipótesis y evidencia. |
| Ingeniería | Referencias técnicas reproducibles, código, pruebas y métricas contextualizadas. |

No implementar cuatro aplicaciones separadas por defecto. Mantener navegación, acceso profundo y relación entre la obra y su investigación. No saturar las piezas artísticas de controles técnicos.

## Sistema actual que se conserva

- Índice y navegación en grafito, texto claro y acento verde para acciones. Geist se usa en el nombre, los títulos y los controles.
- El índice abre con una pieza real y continúa con preguntas que enlazan a cada experimento. Las miniaturas proceden de las piezas.
- Las obras tienen identidad propia. Comparten navegación, enlaces directos, feedback de foco, controles nativos, notas y una versión en reposo.
- Lectura y orden de foco siguen el mismo orden visual. En móvil se recompone el contenido en una columna.

## Piezas existentes

- **Pliegue** mantiene una geometría de 66 curvas y permite comparar color por fibra con luz rasante. Canvas 2D dibuja en respuesta a entradas y resize. Un SVG derivado de la geometría muestra la pieza antes del primer dibujo o cuando Canvas falla.
- **Contrapeso** explora el peso de Geist mediante una frase legible y un foco tipográfico desplazable. Las posiciones de Forma, Guía y Mirada se pueden recuperar directamente. Con movimiento reducido, los pesos se actualizan de inmediato.
- **Mesa de pruebas** se conserva en el archivo con la portada y el diagrama de la etapa editorial.

## Criterios antes de aprobar un cambio visual

Definir intención, alcance, estados y criterio de éxito; elegir el mecanismo mínimo suficiente; comparar con el punto de partida en reposo y movimiento; revisar dispositivos, reflow, foco, tacto, accesibilidad y fallback; medir el coste cuando aplique. Registrar evidencia, defectos y límites. No rediseñar la portada ni cambiar identidades sin una decisión de alcance explícita.

## Estudio 01

Playground independiente en /laboratorio/estudio: dos vistas equivalentes, parámetros compartidos, estética técnica contenida en verde oscuro y explicación del mecanismo. La obra original conserva su dirección. Protocolo: [01 — Pliegue](docs/research/01-PLIEGUE.md).

## Dirección activa v2.0

El lienzo vivo sustituye la portada como experiencia central. Una misma forma atraviesa tres estados que cambian material, contexto y distribución funcional. La identidad cromática es contextual; los controles se integran en la composición. El índice anterior queda en el archivo. Ver [dirección y protocolo](docs/LIVING-CANVAS.md). Esta decisión prevalece sobre las descripciones históricas de la portada.
