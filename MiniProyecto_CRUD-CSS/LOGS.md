# Registro de cambios

## 2026-12-13

- Creado `Prompts.md` para conservar los prompts y las instrucciones de evaluación de las entregas A y B.
- Creados `AGENTS.md` con las reglas del proyecto y `STRUCTURE.md` con el mapa de ficheros y flujo de datos.
- Instalado Tailwind CSS con el plugin oficial de Vite; añadido `src/index.css`, configurado `vite.config.ts` e importada la hoja desde `src/main.tsx`.
- Añadido `src/vite-env.d.ts` con las declaraciones de `vite/client` para resolver el diagnóstico TypeScript del import CSS.

- Estilizado el `<div>` raíz de `src/controlador.tsx` con Tailwind: fondo gris oscuro, altura mínima de pantalla, texto blanco y padding de 32 px.

- Ajustadas las clases del contenedor para que ocupe el ancho disponible.


- Organizado el formulario, buscador y listado en una cuadrícula adaptable de tres columnas con separación de 24 px; actualizado `STRUCTURE.md`.

- Añadido el título «Catálogo de Instrumentos» sobre la cuadrícula, con 28 px, negrita y margen inferior de 24 px; actualizado `STRUCTURE.md`.

- Estilizado el buscador con Tailwind: ancho completo, colores solicitados, relleno, bordes redondeados, foco azul y margen inferior; actualizado `STRUCTURE.md`.

- Estilizados los mensajes de carga, error y resultados vacíos como recuadros centrados; corregido el texto «vacía».

- Estilizado el formulario de instrumentos y añadido título contextual para creación y edición; actualizado `STRUCTURE.md`.

- Añadidas etiquetas visibles y espaciado a los campos del formulario; uniformados los estilos de inputs, textarea y select, y resaltados los errores de validación.

- Ajustados el checkbox «Disponible», la fila de radios y el botón principal del formulario con los estilos indicados.

- Estilizadas las tarjetas de instrumentos en una cuadrícula de dos columnas; sus fondos cambian según la familia. Actualizado `STRUCTURE.md`.

- Reorganizado el contenido de cada tarjeta: título y precio destacados, detalles compactos y botones iguales alineados al pie.

- Renombrado `Prompts.md` a `usabilidad_SasiaínGuerra-JoseAntonio.md`; actualizadas las referencias en `AGENTS.md` y `STRUCTURE.md`.

## 2026-12-14

- Reaplicados los estilos Tailwind de la interfaz en controlador, formulario y listado, conservando el modo tabla/cards, el flujo de alta/edición, cancelación y bloqueo de acciones. Actualizado `STRUCTURE.md`.
