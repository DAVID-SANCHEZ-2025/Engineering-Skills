# Patrones por tipo de pantalla

| Pantalla | Decisión de diseño | Comprobación |
| --- | --- | --- |
| Catálogo o lista | Agrupa búsqueda, filtros y resultados. Conserva la acción por elemento. Permite limpiar filtros y distinguir una lista vacía de una búsqueda sin coincidencias. | Prueba filtros sin resultados, elementos con títulos largos y controles con etiquetas de varias líneas. |
| Dashboard | Prioriza el indicador que motiva una decisión. Conserva el orden de lectura al apilar el contenido. Acompaña gráficos con valores, etiquetas o una descripción. | Comprueba que unidades, periodos y tendencias se entiendan sin depender del color ni de tooltips. |
| Formulario | Agrupa campos por tarea. Conserva valores al corregir errores y vincula cada mensaje con su control. Ubica el guardado donde el orden de lectura lo espera. | Prueba campos inválidos, respuesta lenta y reintento con teclado. |
| Tabla | Mantén el significado de filas y columnas. Si requiere desplazamiento horizontal, aísla el desplazamiento en la tabla. En una vista compacta, mantén accesibles atributos y acciones pertinentes. | Prueba ventanas estrechas, nombres largos y acceso a las acciones de cada fila. |
| Navegación o diálogo | Mantén los destinos prioritarios visibles o accesibles mediante un control con nombre. Usa las primitivas semánticas del proyecto y restaura el foco al cerrar un diálogo. | Recorre el flujo con Tab, Shift+Tab y Escape cuando corresponda. Comprueba que barras fijas no tapen el foco ni el contenido. |

## Revisión antes de entregar

- Usa los anchos relevantes del proyecto e incluye el equivalente a 320 píxeles CSS para comprobar que el contenido general refluya sin perder funciones. Repite con datos reales o representativos, texto largo y escala aumentada. [WCAG 2.2 sobre reflujo](https://www.w3.org/WAI/WCAG22/Understanding/reflow.html)
- Comprueba el orden de lectura y de tabulación, nombres accesibles, contraste y foco visible. Si hay movimiento, prueba la preferencia de movimiento reducido. Usa herramientas automáticas como apoyo y recorre la tarea principal manualmente cuando puedas. [Referencia rápida WCAG](https://www.w3.org/WAI/WCAG22/quickref/)
- Si el encargo pide diseño visual, revisa capturas de las resoluciones importantes. Comprueba que jerarquía, espacios y alineación reflejen el propósito de la pantalla. Si no pudiste probar un navegador, registra qué quedó pendiente.
- Si ya están disponibles, usa Frontend Design de Anthropic para explorar dirección visual y Web Design Guidelines de Vercel para una revisión adicional de la interfaz. [Anthropic](https://github.com/anthropics/skills/tree/main/skills/frontend-design) · [Vercel](https://github.com/vercel-labs/agent-skills/tree/main/skills/web-design-guidelines)
