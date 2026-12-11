# 005 — Materialidad y luz
Baseline: fe3917606d25277adca54ff72dea8cb2e3e9818a. Pregunta: ¿puede una sola forma transmitir identidades distintas mediante respuesta óptica, no solo paleta? Hipótesis: cambiar distribución del reflejo, metalicidad y respuesta angular cambia la percepción material; no es aún evidencia de percepción humana.

## Fuentes y decisión
- Khronos PBR https://www.khronos.org/gltf/pbr/ : rugosidad y metalicidad, reflejo y difusión.
- Three.js PhysicalLightingModel https://threejs.org/docs/pages/PhysicalLightingModel.html : alternativas para clearcoat, iridescence y materiales físicos.
- PEE Materialidad https://app.notion.com/p/433c52c9d146810ba26de39bf71706b9 : separar forma, superficie, iluminación y coste.

Se mantiene WebGL/GLSL porque la escultura es una superficie implícita, sin convertirla en malla ni adoptar un motor nuevo. Perfil óptico tipado e interpolado por el resorte existente, uniforms, Fresnel Schlick, distribución GGX, visibilidad Smith aproximada, luz de estudio analítica y mapeo de tono. Mineral: difusión y reflejo amplio; Cobre: conductor y reflejo concentrado; Perla: color angular estilizado y capa brillante. No es un PBR completo calibrado, ni reflexión del entorno real, ni simulación espectral de película fina. Sin assets externos.

## Protocolo
Pausar y comparar los tres perfiles con la misma orientación, cambiar un gesto, activar movimiento. Validar shader, píxeles no transparentes, distinción de capturas, controles, fallback, reduced motion y reflow. No inferir FPS físicos de pruebas software. La arquitectura conserva estado y restauración anteriores. Próximo: ampliar lenguaje geométrico y composición inmersiva, después de validar GPU y dirección artística.
