---
name: ui-ux-design
description: Diseña, maqueta y revisa interfaces web modernas, limpias, responsive y accesibles, desde wireframes hasta pantallas funcionales.
---

# Diseño y maquetación UX/UI

Aplica esta guía para crear una pantalla, rediseñar un flujo, preparar un wireframe o mejorar la jerarquía, usabilidad o diseño responsive. Si la tarea también modifica rutas, estado o datos de una app React, aplica frontend-engineering cuando esté disponible.

Para implementar estilos en proyectos con Tailwind, consulta tailwind-css si está disponible y conserva los tokens del tema existente.

1. Identifica quién usa la pantalla, qué necesita resolver y cuál es la acción principal. Inspecciona el sistema de diseño y una pantalla comparable. Para una pantalla nueva o un rediseño importante, define primero el orden del contenido y qué cambia entre una vista estrecha y una amplia. Si se pide un wireframe, entrega la estructura y las interacciones al nivel de detalle necesario para revisarlo.
2. Define la jerarquía con tipografía, espacio, alineación y contraste. Usa los tokens y componentes del proyecto. Para un producto nuevo, asigna funciones claras a los colores y tamaños de texto antes de crear variantes. Usa etiquetas orientadas a la tarea y elimina texto decorativo y acciones duplicadas.
3. Construye con CSS flexible. Deja que el contenido determine los puntos de quiebre y conserva la relación entre información y acciones cuando cambia el ancho. Usa Grid o Flexbox y los estilos existentes. Con Tailwind y shadcn, adapta los componentes a los tokens, las variantes y la semántica del proyecto.
4. Diseña los estados relevantes del flujo, incluidos carga, vacío, sin resultados, error y confirmación. Especifica cómo continuar o recuperarse. Mantén visibles los controles esenciales y evita que el diseño dependa de hover, color o animación para comunicar una acción.
5. Revisa el flujo en navegador cuando esté disponible, en pantalla estrecha, intermedia y amplia. Prueba navegación por teclado, foco visible, contraste, expansión de texto y desbordamiento. Si cambias una pantalla existente, comprueba el flujo principal y los estados afectados. Usa la [guía de maquetación y verificación](references/layout-review.md) para elegir el patrón y las comprobaciones concretas.
