# Estudio 01 — Forma y materia / Pliegue

Estado: nivel 2, investigación en curso. Baseline: 56a86af. Obra conservada en /laboratorio.

Pregunta: ¿qué cambia al representar los mismos trazos con SVG y Canvas 2D?
Hipótesis: geometría y tratamiento idénticos producen composiciones comparables; antialiasing y coste pueden diferir.

## Protocolo
1. Restablecer. 66 fibras, 210 segmentos por fibra, torsión 1.5, fase 0.28 vueltas.
2. Modificar una variable por vez; el modelo de trazos, encuadre y fondo son compartidos.
3. Comparar tratamiento por fibra y luz; la iluminación es una aproximación por normales y diez tonos, no PBR.
4. Registrar navegador, dimensiones, DPR, dispositivo, capturas, percepción y tiempos en condiciones equivalentes. Los recuentos de trazos no son tiempos ni FPS.
5. Para un benchmark futuro, aislar cálculo de geometría, generación de caminos, actualización DOM y dibujo; comparar también coste de paint.

Limitaciones: Canvas limita DPR a 2 y usa Path2D sobre los mismos caminos; SVG usa antialiasing del navegador. Las dos vistas pueden influir en el coste de una medición simultánea. El estudio no es todavía un benchmark ni un test de percepción. No declarar que uno de los motores es superior.

Transferencia candidata: elegir una representación para identidad visual o interacción según tamaño, editabilidad, accesibilidad y rendimiento medido.
