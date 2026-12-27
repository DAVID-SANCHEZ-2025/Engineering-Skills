---
name: engineering-orchestrator
description: Coordina la creación de proyectos y cada etapa de las tareas, actualiza contexto y selecciona especialidades según el alcance.
---

# Orquestación de ingeniería

Identifica el resultado solicitado y el repositorio objetivo. Lee sus instrucciones, manifiestos, lockfiles, scripts y un flujo existente equivalente. Usa la versión instalada y preserva los contratos vigentes. Si el entorno no seleccionó una especialidad, lee su `SKILL.md` directamente.

## Orden de ejecución

1. Para inventario, estado, historial o sincronización de tareas usa task-manager. Si solo se pide el listado, consulta los registros sin iniciar desarrollo ni cargar el grafo de código. Identifica la etapa solicitada o recupera la pendiente desde el Markdown. Si una skill principal ya está activa, proporciona contexto y especialidades sin volver a invocarla.
2. En proyectos nuevos usa project-initialization. Para cada tarea en un repositorio existente usa project-context al iniciar o reanudar, incluso en cambios pequeños. Actualiza el grafo una vez por contexto y consulta solo las rutas necesarias.
3. Selecciona las especialidades de la tabla antes de planificar, implementar o revisar. Define dominio, archivos y contrato. Aplica arquitectura antes de escribir y comprueba los límites en el diff final.
4. Para una tarea sigue task-planning → task-development → task-delivery. Respeta el alcance de la etapa solicitada. Con task-manager actualiza el estado y conserva el historial al cerrar. Reutiliza el mismo Markdown, aprobaciones vigentes y rama. Una consulta o revisión aislada solo necesita contexto y especialidades.

| Cambio | Especialidad |
| --- | --- |
| Estructura y límites de módulos React | `frontend-architecture` |
| Estructura y límites de API | `backend-architecture` |
| Wireframe, diseño visual, maquetación, responsive o accesibilidad de una interfaz | `ui-ux-design` |
| Componentes React, rutas, estado, formularios, fechas o datos del cliente | `frontend-engineering` |
| Caché y mutaciones con TanStack Query | `tanstack-query` |
| Rutas y navegación con TanStack Router | `tanstack-router` |
| Tablas y paginación con TanStack Table | `tanstack-table` |
| Estado del cliente con Zustand | `zustand` |
| Transporte HTTP con Axios | `axios` |
| Formularios y validación con React Hook Form | `react-hook-form` |
| Esquemas y contratos con Zod | `zod` |
| Estilos y tokens con Tailwind CSS | `tailwind-css` |
| Endpoint REST, caso de uso o eventos Socket.IO | `api-engineering` |
| Runtime, lockfile y scripts de Bun | `bun` |
| Rutas y middleware de Hono | `hono-integration` |
| Tokens y claims de JWT | `jwt` |
| Planes, índices y bloqueos de PostgreSQL | `postgresql` |
| Esquemas y migraciones de Drizzle ORM | `drizzle-orm` |
| Objetos y URLs firmadas de Amazon S3 | `aws-s3` |
| Imágenes y Compose de Docker | `docker` |
| SQL, persistencia, migraciones o transacciones | `data-engineering` |
| Identidad, permisos o revisión defensiva | `application-security` |
| Diseño transversal, rendimiento, revisión de PR o código, o pruebas | `engineering-quality` |
| Inicialización de GitHub, ramas, protecciones, rebase, push, PR y promociones | `github-workflow` |
| Contenedores, CI, Conventional Commits o documentación operativa | `engineering-delivery` |
| Lockfile, aviso de seguridad o actualización de dependencias | `dependency-audit` |

Combina la guía de dominio con las especialidades de bibliotecas que intervienen en el cambio. Comprueba las dependencias y versiones de cada aplicación por separado. Activa cada especialidad por la operación solicitada. La presencia de una dependencia, un lockfile o un contenedor de prueba no exige cargar todas las guías. La guía de dominio define el contrato y la especializada concreta la implementación compatible con la versión instalada. Por ejemplo, para paginar una tabla remota combina tanstack-table y tanstack-query si se usan. Añade tanstack-router si la página se guarda en la URL. Para un cambio transversal, sigue el flujo desde el consumidor hasta la persistencia y comprueba el contrato entre capas. Para cambios acotados, usa el flujo equivalente más cercano y las comprobaciones que cubran lo modificado.

Para una ruta Hono usa api-engineering y hono-integration. Añade jwt si cambia la validación del token, o aws-s3 si cambia el acceso a objetos. En persistencia distingue el modelo de negocio (data-engineering), la generación de SQL (drizzle-orm) y el comportamiento del motor (postgresql). Usa bun para problemas del runtime o gestor y docker para imágenes y Compose.

En el plan y la revisión, aplica el [análisis proactivo de ingeniería](references/proactive-analysis.md) a los flujos pertinentes. Informa oportunidades con evidencia y distingue el beneficio demostrado del potencial. Mantén los cambios adicionales sujetos al alcance aprobado.

Si una instalación individual solo incluye este orquestador, aplica las convenciones del proyecto para las guías que falten y menciona su nombre cuando ayude a completar el trabajo.

Consulta el catálogo del proyecto si buscas una especialidad oficial. Si existe una skill oficial ya disponible y coincide con el stack y la tarea, usa su guía específica junto con las convenciones locales. No conviertas la selección en instalación de herramientas.
