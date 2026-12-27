---
name: tanstack-table
description: Configura tablas React con TanStack Table, paginación, filtros, ordenamiento y selección local o remota.
---

# TanStack Table

Confirma la versión resuelta de `@tanstack/react-table` en el proyecto, sus imports y el lockfile. Consulta la documentación oficial compatible antes de implementar. Respeta la arquitectura local y evita añadir o actualizar paquetes solo por activar esta guía. Busca las skills oficiales instaladas en `node_modules/@tanstack/react-table/skills/` y `node_modules/@tanstack/table-core/skills/` o mediante [TanStack Intent](https://tanstack.com/intent/latest/docs/overview) si está disponible. Lee solo el SKILL.md pertinente y sus prerrequisitos. Si faltan, usa la documentación de la versión instalada.

Comprueba también la versión de @tanstack/table-core. Para v9 consulta las skills del adaptador y del núcleo, comenzando por getting-started si existe. Los nombres de opciones que siguen son de v8 y requieren verificación para otras versiones.

- Determina quién pagina, filtra y ordena. Si la API recibe las tres operaciones, usa manualPagination, manualFiltering y manualSorting en v8. Evita filtrar únicamente las filas de la página actual cuando se espera buscar en todo el conjunto.
- Usa rowCount si la versión lo admite o pageCount según el contrato. Convierte pageIndex desde cero al formato del servidor en el límite HTTP. Reinicia la página con cambios de filtros y ajusta páginas vacías después de borrar.
- Mantén referencias estables para columnas y datos. Configura getRowId con una clave de negocio estable. Distingue selección de página, selección entre páginas y selección de todos los resultados.
- Controla solo el estado que el consumidor necesita. Vincula cambios con URL y claves de consulta cuando corresponda. Preserva encabezados semánticos, controles de teclado y el sentido del orden.

Prueba cero resultados, última página parcial, cambio de orden y selección después de recargar.

## Documentación oficial

- [Skills oficiales de Table](https://tanstack.com/table/latest/docs/agent-skills)
- [Paginación v8](https://tanstack.com/table/v8/docs/guide/pagination)
