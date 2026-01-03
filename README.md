# Maderoso DS01

Catalogo/guia/instructivo para armar elementos del front. Este proyecto
documenta fundamentos, patrones y componentes reutilizables con ejemplos
visuales.

Nota: El objetivo principal es reducir dudas al construir UI. Cada seccion
debe explicar el "por que" (decision de diseno), el "como" (implementacion)
y el "cuando" (casos de uso).

## Objetivo

- Centralizar decisiones de UI (tipografia, color, espaciado, iconos).
- Mostrar patrones y componentes listos para usar.
- Servir como referencia para construir nuevas pantallas.
  Comentario: prioriza claridad sobre exhaustividad; es mejor una guia
  consistente que un listado infinito.


## Estructura

- `src/pages/FoundationsDS01.tsx`: fundamentos y tokens.
- `src/components/ds02/`: layout y navegacion (ej. `SidebarNav`).
- `src/components/ds03/`: componentes base (inputs, botones, etc).
- `src/components/ds04/`: patrones de tareas/listas.
- `src/components/ds05/`: patrones de comandos y modales.
- `src/components/ds06/`: estados/senales del sistema.
- `src/styles/`: estilos globales y tokens CSS.

## Como usar el catalogo

1. Abre `FoundationsDS01` para revisar fundamentos.
   Comentario: si una decision no vive en fundamentos, falta documentarla.
2. Navega por las carpetas `ds02` a `ds06` y busca el componente deseado.
   Comentario: cada carpeta agrupa un tema; evita mezclar patrones distintos.
3. Copia el componente y ajusta props/estilos segun tu caso.
   Comentario: conserva los tokens para mantener consistencia visual.

## Como agregar un componente

1. Crea el archivo en la carpeta `src/components/dsXX/` adecuada.
   Comentario: si no existe una `dsXX`, crea una solo cuando haya 3+
   componentes del mismo tema.
2. Expone el componente en `src/components/dsXX/index.ts`.
   Comentario: esto facilita el import centralizado del catalogo.
3. Agrega una seccion de demostracion en la pagina o catalogo correspondiente.
   Comentario: incluye ejemplos reales (nombres, estados, datos) para guiar.

## Convenciones

- Componentes en TypeScript React (`.tsx`).
- Estilos globales en `src/styles/` y utilidades con Tailwind.
- Mantener ejemplos claros y enfocados en un solo caso de uso por demo.
  Comentario: si un ejemplo requiere texto largo, extrae el contenido a un
  helper o mock local.
