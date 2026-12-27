---
name: frontend-engineering
description: Implementa y revisa flujos React con TanStack, Zustand, Zod, formularios, Tailwind, shadcn y accesibilidad.
---

# Frontend

Aplica frontend-architecture si está disponible. Conserva las convenciones locales y agrupa componentes, servicios y consultas por dominio. Sigue un flujo real desde la ruta hasta el cliente HTTP antes de agregar una capa.

Según las bibliotecas instaladas y el cambio, consulta tanstack-router para navegación, tanstack-query para caché, tanstack-table para tablas, zustand para estado cliente, axios para transporte, react-hook-form para formularios, zod para contratos y tailwind-css para estilos. Carga solo las guías pertinentes disponibles.

Para diseño visual, maquetación responsive o revisión de usabilidad, aplica ui-ux-design cuando esté disponible.

- Deja el estado efímero en React, los filtros compartibles en la URL tipada, los datos remotos en TanStack Query y el estado cliente transversal en Zustand. Calcula el estado derivado desde su fuente.
- Define opciones y claves de Query reutilizables e incluye filtros y ámbito de la sesión cuando cambien el resultado. Comparte las mismas options entre loader y componente. Después de una mutación, invalida de forma acotada. Resuelve carreras y limpia datos al cambiar de sesión.
- Valida parámetros de búsqueda y entradas de API en los límites. Para formularios, combina React Hook Form y Zod si están instalados, conserva valores al fallar y vincula errores de campo y errores generales.
- Para TanStack Table conserva identificadores estables. Si el servidor pagina, ordena y filtra, configura el modo manual correspondiente y reinicia la página cuando cambien filtros. Verifica el total y los estados de carga, vacío y error.
- Reusa componentes, variantes y tokens del proyecto. Para shadcn y Tailwind consulta components.json y estilos existentes. Comprueba teclado, foco visible, etiquetas, contraste y tamaños de pantalla. Usa HTML semántico.
- Con date-fns distingue fechas civiles, instantes y zonas. Mantén fechas civiles como cadenas de fecha en el contrato y prueba límites de día y formato local. Usa la zona que defina el dominio.
- En Vite trata las variables expuestas al navegador como públicas. Conserva la generación de routeTree y el gestor del lockfile.
- Si están disponibles, consulta las skills oficiales de shadcn y los módulos de TanStack Intent compatibles con las versiones instaladas. [shadcn/ui](https://ui.shadcn.com/docs/skills) · [TanStack Intent](https://tanstack.com/intent/latest/docs/concepts/configuration)
