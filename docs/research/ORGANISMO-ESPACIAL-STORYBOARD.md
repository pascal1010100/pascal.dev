# Organismo espacial — storyboard 01
Estado: concepto, no implementación ni aprobación estética. Fecha: 2026-12-11.
Referencia artística: lienzo 001 (079f3186257cd2084ec44ced69698fd31795e211). Base de comparación 014 (4fabf6755342bfa305c9c35fe98f523d646f78cd). Investigación previa: ART-DIRECTION-RESEARCH.md.

## Intención
La aplicación no es una landing ni un visor de escultura. Es un campo generativo continuo que se reorganiza con la intención del usuario: trama fibrosa, superficies plegadas, espacios negativos, profundidad y respiración. La obra puede extenderse más allá del viewport; no debe recortarse accidentalmente. Evitar el cristal/plástico, las órbitas ornamentales, los paneles de dashboard y la distribución repetitiva de título + objeto + botones. La tipografía es un elemento del espacio, pero sigue siendo HTML semántico y legible. No confundir referencias visuales con resultado final.

## Gramática visual
- Fondo tinta grafito verdoso (#101916), luz mineral (#B4D8C2), texto marfil (#E9EDE4), cobre apagado (#BA8066), perla gris violeta (#A8A1C1). Paletas tentativas, verificar contraste real.
- Una trama direccional de fibras finas, densidad variable, áreas de sombra mate y luz rasante. Nada de brillos plásticos ni líneas técnicas superpuestas sin función.
- Tipografía Geist de peso moderado, escalas 16/24/36/48 (adaptar al viewport). Texto anclado a vacíos de la trama; no convertir en textura ilegible.
- Una navegación persistente de cuatro estados (Forma, Materia, Espacio, Atlas), indicación activa clara, pausa y volver a estado inicial. El movimiento se interrumpe cuando cambia intención. No navegación forzada, no audio automático.
- Render, contenido y estado separados; tecnología por decidir tras aprobación del storyboard. El motor original es referencia reversible, no obligación.

## Storyboard — escritorio 1280×800
| Estado | Composición y transformación | Acción principal | Resultado observable |
|---|---|---|---|
| 01 Forma / germinación | Campo completo, fibras nacen de un pliegue a la izquierda y se expanden hacia el centro y bordes. Vacío legible en el tercio superior derecho; navegación breve abajo, no barra de tarjetas. | Explorar orientación o deformación con gesto/teclado. | La trama cambia de dirección y densidad; al soltar, recupera reposo sin salto. |
| 02 Materia / percepción | Misma trama y cámara continua, acercamiento a las fibras; luz rasante cambia relieve, grano y absorción. El texto se desplaza a una zona de sombra. | Elegir acabado mineral/cobre/perla. | Cambio de percepción de todo el campo, no solo color; se preserva forma elegida. |
| 03 Espacio / arquitectura | La trama se abre, desplaza o se comprime para formar espacios negativos. La frase y descripción editables pasan a ser contenido de una composición funcional. | Elegir composición y editar contenido. | Reencuadre sincronizado entre campo y contenido; lectura no tapada y edición accesible. |
| 04 Atlas / memoria | El mismo campo desacelera y deja una zona tranquila para pequeñas miniaturas de estados guardados; no galería ficticia ni nueva escena. | Previsualizar, aplicar o guardar una composición real. | Vista previa reversible; cerrar restaura el borrador; aplicar confirma explícitamente. |

## Storyboard — móvil 390×844
Navegación compacta estable, pausa accesible. La obra ocupa primero la franja visible principal (aprox. 45–52% de alto según contenido), sin encerrar en tarjeta; texto breve y herramientas debajo en flujo natural. Forma: gesto táctil acotado, no capturar scroll vertical. Materia: transición de luz, tres acabados accesibles. Espacio: reflujo sin intentar imitar la composición de escritorio; título y texto editables. Atlas: vista previa encima y lista real debajo, volver con foco restaurado. Comprobar 320 px y orientación horizontal. No usar una captura de pantalla como interfaz.

## Coreografía (presupuesto propuesto, no medido)
- Entrada: composición estática legible de inmediato, refinamiento ambiental 500–850 ms si movimiento permitido.
- Navegación: cambio del estado semántico inmediato, transición conjunta de campo/cámara/texto 450–750 ms; texto saliente no se duplica para lectores de pantalla.
- Gesto: respuesta inmediata visual, amortiguación ~180–300 ms, conservar estado en pausa.
- Reposo: respiración lenta, amplitud contenida; sin desplazamiento de controles. Desactivar con pausa o prefers-reduced-motion; el resultado estático sigue siendo una composición intencionada.
- Interrupción: la siguiente intención reemplaza el destino anterior desde el estado actual, sin reiniciar la escena.
- Atlas: vista previa 350–500 ms; volver o aplicar conserva continuidad. Los valores son hipótesis a validar, no objetivos de rendimiento certificados.

## Puerta de aprobación antes de implementar
Revisar cuatro estados visuales y una secuencia móvil comparados con 001/014. Evaluar 1) identidad, 2) comprensión de la acción principal, 3) continuidad, 4) legibilidad, 5) diferencia perceptible entre estados. Cualquier criterio fallido se corrige en concepto, no con otra dependencia. Después prototipo aislado, prueba de cambios rápidos, pausa, teclado, tacto, fallback, 320 px, métricas de latencia y rendimiento en hardware real. No producción sin autorización.
No se altera código de aplicación durante esta fase.

## Incidencia técnica pendiente
CI 48902469464, job 150396744336: 34/34 unitarias y pnpm check aprobados. Browser QA sigue fallando al entrar a Espacio. Diagnóstico: root mode=espacio, hash=#espacio, canvas ready=true, renderedScene=1.000, material=2.000, form=1.000, camera=0.550, tamaño 1221×576, documento visible. Por tanto la selección ocurre y el elemento tiene tamaño, pero el frame no avanza; no atribuir a falta de tamaño sin nueva evidencia. Investigar actualización de target/planificación RAF, callbacks de visibilidad y bloqueo de render. No marcar estabilización como completa. Preview 014 HTTP 200 comprobado, sin garantía de interacción.
