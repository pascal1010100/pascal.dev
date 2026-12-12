# Pascal.dev · Laboratorio de aplicaciones inmersivas

Un lienzo digital vivo de arte computacional y aplicaciones inmersivas.

## Aplicación
La ruta / concentra Forma, Materia, Espacio y Variaciones. Guarda configuraciones en el navegador y exporta JSON. No requiere cuenta ni backend. El código anterior permanece en Git; las rutas editoriales se redirigen de forma temporal al lienzo.

## Documentación
[Producto](PRODUCT.md) · [Diseño](DESIGN.md) · [Instrucciones](AGENTS.md) · [Historia del lienzo](docs/LIVING-CANVAS.md) · [Modelo de investigación](docs/RESEARCH-MODEL.md)

## Desarrollo
Node 24.x y pnpm 10.18.2. GitHub Actions y Vercel Preview.

```sh
corepack pnpm install --frozen-lockfile
corepack pnpm check
corepack pnpm dev
```

Baseline aprobado: 079f3186257cd2084ec44ced69698fd31795e211. No merge ni producción sin autorización.

012: portada óptica integrada; /lienzo conserva 010 y /membrana conserva 011. Configuraciones siguen en almacenamiento local.

014: portada Origen. Referencia conservada en archive/origen-014-baseline. [Estudio artístico y estabilización](docs/research/ART-DIRECTION-RESEARCH.md).

015: rama experimental de Organismo espacial; /origen conserva 014. No merge.

Restauración: / y /lienzo usan motor 010; /organismo conserva 016 no validado; /estudio-forma es un estudio aislado de superficie, no una evolución aprobada. La prueba experimental se conserva explícitamente al final de CI.

Experimento de transferencia: en Atlas, exportar la composición HTML actual permite abrir una experiencia autónoma sin servidor ni red. Mantener JSON para recuperar configuración. No es aún un paquete de producción.
