'use client';

import { useEffect, useRef } from 'react';

const OceanBackground = ({ className = '' }: { className?: string }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const p5InstanceRef = useRef<any>(null);

  useEffect(() => {
    // Variable para controlar si el componente está montado
    let isMounted = true;
    let myP5: any = null;

    // Importación dinámica de p5
    const initP5 = async () => {
      try {
        // Importar p5 solo en el cliente
        const p5Module = await import('p5');
        const p5 = p5Module.default;

        if (!isMounted || !containerRef.current) return;

        // Variables para la malla
        const cols = 40;
        const rows = 30;
        const scale = 40; // Tamaño de cada celda
        let terrain: number[][] = [];
        let move = 0;

        // Limites de la malla en espacio 3D
        const w = 1600;
        const h = 1000;

        // Definir el sketch
        const sketch = (p: any) => {

          p.setup = () => {
             if (!containerRef.current) return;
             // Inicializar array 2D
             terrain = new Array(cols).fill(0).map(() => new Array(rows).fill(0));

             const { offsetWidth, offsetHeight } = containerRef.current;
             p.createCanvas(offsetWidth, offsetHeight, p.WEBGL).parent(containerRef.current);

             // Configuración más Elite
             p.pixelDensity(1); // Forzar 1 para máximo rendimiento.
             p.frameRate(60);
          };

          p.draw = () => {
             // Responsividad básica
             if (containerRef.current && (p.width !== containerRef.current.offsetWidth || p.height !== containerRef.current.offsetHeight)) {
                 p.resizeCanvas(containerRef.current.offsetWidth, containerRef.current.offsetHeight);
             }

             // Movimiento orgánico (velocidad de vuelo optimizada)
             move -= 0.05; // Un poco más rápido para evitar sensación de pausa

             let yoff = move;
             for (let y = 0; y < rows; y++) {
               let xoff = 0;
               for (let x = 0; x < cols; x++) {
                 // Perlin noise para ondas suaves y naturales
                 terrain[x][y] = p.map(p.noise(xoff, yoff), 0, 1, -80, 80);
                 xoff += 0.2;
               }
               yoff += 0.2;
             }

             p.clear();

             p.push();

             // Rotación para perspectiva "Cyberpunk Floor"
             p.rotateX(p.PI / 2.5);
             p.translate(-w / 2, -h / 2 + 100, -200);

             p.noFill();

             // Detectar si es dark mode (usando la clase en html o body)
             const isDark = document.documentElement.classList.contains('dark');

             // Dibujar la malla (Triangle Strip)
             for (let y = 0; y < rows - 1; y++) {
               p.beginShape(p.TRIANGLE_STRIP);
               for (let x = 0; x < cols; x++) {
                 const zVal = terrain[x][y];
                 const opacity = p.map(y, 0, rows, 0, 255);

                 // Color Adaptativo
                 if (isDark) {
                     // Modo Oscuro: Cyan/Azul Neon
                     p.stroke(0, 150 + zVal, 255, opacity * 0.6);
                 } else {
                     // Modo Claro: Azul Real Profundo (más elegante que gris)
                     p.stroke(60, 100, 200 + zVal, opacity * 0.4);
                 }

                 p.strokeWeight(1);

                 p.vertex(x * scale, y * scale, terrain[x][y]);
                 p.vertex(x * scale, (y + 1) * scale, terrain[x][y + 1]);
               }
               p.endShape();
             }
             p.pop();
          };

          p.windowResized = () => {
             if (containerRef.current) {
                 p.resizeCanvas(containerRef.current.offsetWidth, containerRef.current.offsetHeight);
             }
          };
        };

        // Crear instancia de p5
        myP5 = new p5(sketch);
        p5InstanceRef.current = myP5;

      } catch (error) {
        console.error('Error importing p5:', error);
      }
    };

    initP5();

    return () => {
      isMounted = false;
      if (myP5) {
        myP5.remove();
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className={`absolute inset-0 w-full h-full ${className}`}
      style={{ overflow: 'hidden' }}
    />
  );
};

export default OceanBackground;