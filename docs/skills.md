# Las diez skills con ejemplos

Abre una sesión de Codex o Claude Code con acceso al repositorio y a las skills instaladas. Puedes escribir el ejemplo en lenguaje natural o pedir una skill por nombre. Para invocación explícita, antepone `$` al nombre en Codex o `/` en Claude Code y escribe el comando al comienzo del mensaje. En las tarjetas del catálogo aparece el identificador técnico.

| Agente | Ejemplo |
| --- | --- |
| Codex | `$engineering-orchestrator Planifica el cambio de filtros de clientes y espera mi aprobación.` |
| Claude Code | `/engineering-orchestrator Planifica el cambio de filtros de clientes y espera mi aprobación.` |
| Lenguaje natural | «Usa Engineering Skills para planificar el cambio de filtros de clientes. Dime qué guías aplicaste y espera mi aprobación». |

Para comprobar la selección en una tarea, pide que el agente indique qué skill usó y qué decisión o verificación aportó. Cuando una guía no está disponible, el orquestador puede consultar su archivo local si tiene acceso o trabajar con las convenciones del repositorio.

## engineering-orchestrator

Úsala cuando el cambio cruza varias capas o quieres que el agente decida qué especialidades consultar.

> Planifica un filtro de búsqueda de citas por estado. Sigue el flujo desde la pantalla hasta PostgreSQL, identifica las skills relevantes y señala cualquier mejora con evidencia. Espera mi aprobación.

El plan debería localizar los puntos de entrada, definir el contrato entre frontend y API, identificar las pruebas de regresión y distinguir mejoras demostradas de hipótesis. [Skill](../skills/engineering-orchestrator/SKILL.md)

## task-delivery-workflow

Úsala para coordinar planificación, desarrollo, revisión, PR y merge con las aprobaciones del equipo.

> Planifica el ticket CIT-42 para agregar el filtro por estado. Guarda un registro temporal y espera mi aprobación. Después, desarrolla desde dev y detente tras la revisión previa al commit.

El agente prepara el plan y conserva la ruta del registro para reanudar. Tras la aprobación, usa un worktree aislado cuando sea viable y presenta la evidencia antes de pedir los permisos de entrega. [Skill](../skills/task-delivery-workflow/SKILL.md) · [Flujo completo](flujos-de-trabajo.md)

## ui-ux-design

Úsala para pensar o revisar la experiencia, navegación, jerarquía visual y accesibilidad de una pantalla.

> Diseña la vista de agenda para móvil y escritorio. Incluye estados de carga, vacío y error. Explica cómo navegar con teclado y entrega un wireframe.

El resultado debería mostrar la estructura, interacciones, estados y criterios para verificar el diseño en pantallas estrechas y amplias. [Skill](../skills/ui-ux-design/SKILL.md)

## frontend-engineering

Úsala para implementar la interfaz React, conectar datos, diseñar estado o ajustar rutas y formularios.

> Implementa el filtro de citas por estado. Mantén el filtro en la URL, usa la caché existente y conserva la paginación y los estados de la tabla.

El agente debería identificar el stack instalado y comprobar que cambiar filtros o volver con el navegador produce resultados coherentes. [Skill](../skills/frontend-engineering/SKILL.md)

## api-engineering

Úsala para diseñar o modificar contratos HTTP, casos de uso o eventos en tiempo real.

> Agrega un filtro opcional de estado al listado de citas. Valida el parámetro, conserva los resultados de clientes que no lo envían y comprueba los permisos.

El resultado debería incluir el contrato observable y pruebas por el endpoint real para parámetros válidos, inválidos y acceso no autorizado. [Skill](../skills/api-engineering/SKILL.md)

## data-engineering

Úsala para decidir restricciones, consultas, índices, transacciones y migraciones.

> Revisa el proceso que busca cada fila antes de actualizarla o insertarla. Evalúa si corresponde un UNIQUE y un upsert por lote o si conviene conservar el flujo actual.

El agente debería comprobar la identidad de negocio, los duplicados, las escrituras concurrentes y los efectos de la migración. El número de consultas puede deducirse del código. Una mejora de latencia se cuantifica con mediciones. [Skill](../skills/data-engineering/SKILL.md) · [Upsert por lote](../skills/data-engineering/references/batch-upsert.md)

## application-security

Úsala para revisar autenticación, autorización, aislamiento de datos y validaciones.

> Revisa defensivamente el listado de citas. Comprueba que cada consulta esté limitada a la organización autorizada y que los errores y logs protejan los datos sensibles.

El resultado debería identificar controles y hallazgos con ubicación, impacto, corrección y pruebas de regresión de permisos. [Skill](../skills/application-security/SKILL.md)

## dependency-audit

Úsala para revisar avisos que afecten dependencias directas o transitivas o para verificar una actualización correctiva.

> Audita el lockfile. Identifica la versión resuelta y la cadena de dependencia de cada aviso relevante. Separa su exposición en producción y desarrollo. Entrega propuestas de corrección para decidir.

El agente debería informar qué herramienta y alcance pudo verificar, los avisos aplicables y cómo validar la compatibilidad tras actualizar. [Skill](../skills/dependency-audit/SKILL.md)

## engineering-quality

Úsala para revisión profunda de diffs, PR, arquitectura, rendimiento o estrategia de pruebas.

> Revisa este diff como un PR. Sigue el flujo de citas hasta sus consumidores y compara los casos válidos, inválidos y concurrentes. Prioriza regresiones verificables.

Cada hallazgo verificable debería incluir archivo, línea, escenario, impacto y corrección. El resumen indica las pruebas ejecutadas y los bloqueantes. [Skill](../skills/engineering-quality/SKILL.md) · [Guía de revisión de PR](../skills/engineering-quality/references/pr-review.md)

## engineering-delivery

Úsala para CI, Docker, Git, Conventional Commits o instrucciones de operación.

> Revisa los checks del PR hacia dev. Verifica instalación congelada, compilación, lint y pruebas en el workflow. Sugiere cómo reducir ejecuciones duplicadas sin perder controles obligatorios.

El agente debería respetar el gestor y los scripts del repositorio, identificar cómo se activa CI y explicar cualquier ajuste de permisos, caché o concurrencia. [Skill](../skills/engineering-delivery/SKILL.md)

[Volver al manual](README.md)
