# Estructura del proyecto

## Aplicación

- `index.html`: documento HTML que aloja el punto de montaje de React.
- `src/main.tsx`: crea la raíz de React y monta `Controlador` dentro de `StrictMode`.
- `src/controlador.tsx`: componente raíz y coordinador del SPA. Mantiene el estado de instrumentos, búsqueda, carga y edición; conecta el formulario, el listado y el cliente API.
- `src/components/modelo.tsx`: tipo `instrumento`, con identificador y siete campos de dominio.
- `src/components/intrumentoCampos.tsx`: formulario controlado para crear y editar instrumentos; gestiona campos y validación.
- `src/components/instrumentosForm.tsx`: listado en tarjetas y acciones de editar/eliminar.
- `src/components/api.ts`: funciones para listar, guardar y eliminar instrumentos mediante `fetch`.
- `JSON/instrumento.json`: datos iniciales para `json-server`, bajo la colección `instrumentos`.

## Configuración y documentación

- `package.json` y `package-lock.json`: dependencias y scripts de npm.
- `vite.config.ts`, `tsconfig.json`: configuración de Vite y TypeScript.
- `README.md`: información de inicio del proyecto.
- `15_React_Gestion_Estado_y_Formularios.md`, `16_React_Creacion_de_Componentes_Personalizados.md`: apuntes de referencia.
- `Prompts.md`: registro de prompts e instrucciones de la tarea.
- `AGENTS.md`: reglas de trabajo y alcance de la práctica.
- `STRUCTURE.md`: mapa de la estructura y flujo del proyecto.
- `LOGS.md`: historial de cambios del proyecto.

## Flujo de datos

1. `main.tsx` monta `Controlador`.
2. `Controlador` carga instrumentos mediante `api.ts` y conserva el estado compartido.
3. `intrumentoCampos.tsx` emite los datos del formulario mediante `onGuardar`; el controlador llama a la API y actualiza la lista.
4. `instrumentosForm.tsx` muestra los instrumentos filtrados y comunica las acciones de edición y eliminación mediante callbacks.
5. La búsqueda se mantiene en el controlador, se persiste en `localStorage` y se aplica con `useMemo` antes de mostrar las tarjetas.
6. `JSON/instrumento.json` proporciona los datos iniciales del servidor simulado.

Actualizar este documento si cambian los ficheros, responsabilidades, conexiones entre componentes o el flujo anterior.

