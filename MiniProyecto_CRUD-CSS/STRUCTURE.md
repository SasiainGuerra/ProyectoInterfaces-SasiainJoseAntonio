# Estructura del proyecto

## Aplicación

- `index.html`: documento HTML que aloja el punto de montaje de React.
- `src/main.tsx`: crea la raíz de React y monta `Controlador` dentro de `StrictMode`.
- `src/controlador.tsx`: componente raíz y coordinador del SPA. Mantiene el estado de instrumentos, búsqueda, carga y edición; conecta el formulario, el listado y el cliente API.
- `src/components/modelo.tsx`: tipo `instrumento`, con identificador y siete campos de dominio.
- `src/components/intrumentoCampos.tsx`: formulario controlado para crear y editar instrumentos; gestiona campos y validación, muestra un título contextual y agrupa los campos con etiquetas, controles y errores de validación. Los controles booleanos y de opción tienen sus propias filas, y el botón principal ocupa todo el ancho.
- `src/components/instrumentosForm.tsx`: cuadrícula de tarjetas en dos columnas; el fondo depende de la familia; muestra título, precio, detalles y botones de acción alineados al pie.
- `src/components/api.ts`: funciones para listar, guardar y eliminar instrumentos mediante `fetch`.
- `JSON/instrumento.json`: datos iniciales para `json-server`, bajo la colección `instrumentos`.

## Configuración y documentación

- `package.json` y `package-lock.json`: dependencias y scripts de npm.
- `vite.config.ts`, `tsconfig.json`: configuración de Vite y TypeScript.
- `README.md`: información de inicio del proyecto.
- `15_React_Gestion_Estado_y_Formularios.md`, `16_React_Creacion_de_Componentes_Personalizados.md`: apuntes de referencia.
- `usabilidad_SasiaínGuerra-JoseAntonio.md`: registro de prompts e instrucciones de la tarea.
- `AGENTS.md`: reglas de trabajo y alcance de la práctica.
- `STRUCTURE.md`: mapa de la estructura y flujo del proyecto.
- `LOGS.md`: historial de cambios del proyecto.

## Flujo de datos

1. `main.tsx` monta `Controlador`.
2. `Controlador` carga instrumentos mediante `api.ts` y conserva el estado compartido.
3. `intrumentoCampos.tsx` emite los datos del formulario mediante `onGuardar`; el controlador llama a la API y actualiza la lista.
4. `instrumentosForm.tsx` muestra los instrumentos filtrados y comunica las acciones de edición y eliminación mediante callbacks.
5. En pantalla, un título `h1` aparece encima de la cuadrícula. `Campos` ocupa la columna izquierda de una cuadrícula de tres columnas; el buscador y las tarjetas de `Forma` ocupan las dos columnas derechas, con 24 px de separación. En pantallas estrechas las columnas se apilan.
6. La búsqueda se mantiene en el controlador, se persiste en `localStorage` y se aplica con `useMemo` antes de mostrar las tarjetas.
7. `JSON/instrumento.json` proporciona los datos iniciales del servidor simulado.

Actualizar este documento si cambian los ficheros, responsabilidades, conexiones entre componentes o el flujo anterior.


## Tailwind CSS

- `src/index.css`: importa Tailwind CSS para que Vite procese sus utilidades.
- `vite.config.ts`: activa el plugin oficial `@tailwindcss/vite` junto al plugin de React.
- `src/main.tsx`: importa la hoja de entrada global.

Tailwind se aplica en `src/controlador.tsx` al contenedor, título, buscador y mensajes de estado.

- src/vite-env.d.ts: carga las declaraciones de tipos de Vite, incluidos los imports de CSS en TypeScript.










