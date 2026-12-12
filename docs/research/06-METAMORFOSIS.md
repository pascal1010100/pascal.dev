# 006 — Metamorfosis espacial

Base: 7cd3974b82a2ab9807110c43e29262b4525ce22f. El laboratorio explora cómo una misma escena adquiere identidades distintas sin sustituir el canvas ni bloquear la navegación. La forma original permanece como punto de partida.

- Pliegue: campo original de cinta cerrada.
- Núcleo: campo radial lobulado, volumen cerrado.
- Membrana: cinta elíptica más delgada, con torsión y ondulación distintas.

Los campos implícitos se interpolan con una transición suavizada y un resorte temporal. El puente de interpolación es una aproximación artística, no una distancia euclídea exacta ni una garantía de conservación topológica. La lente responde al cambio de forma. Materiales, composición, orientación y contenido permanecen independientes. Variaciones anteriores se migran a Pliegue; exportación v2. No se añadieron dependencias.

QA: la ejecución 48881668327 de la versión 005 verificó tres materiales con 84.141 píxeles opacos cada uno y hashes distintos; detectó React #418 en reduced motion. Se sustituye la lectura inicial de preferencia por estado SSR determinista y suscripción tras montaje. La prueba de browser comprueba tres geometrías con diferentes siluetas mediante lectura del buffer WebGL, reflow y ausencia de excepciones. Calidad visual, rendimiento en GPU física y percepción siguen pendientes hasta evidencias reales.
