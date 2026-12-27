# Las treinta y tres skills con ejemplos

Abre una sesión de Codex o Claude Code con acceso al repositorio y a las skills instaladas. Puedes escribir el ejemplo en lenguaje natural o pedir una skill por nombre. Para invocación explícita, antepone `$` al nombre en Codex o `/` en Claude Code y escribe el comando al comienzo del mensaje. En las tarjetas del catálogo aparece el identificador técnico.

| Agente | Ejemplo |
| --- | --- |
| Codex | `$engineering-orchestrator Planifica el cambio de filtros de clientes y espera mi aprobación.` |
| Claude Code | `/engineering-orchestrator Planifica el cambio de filtros de clientes y espera mi aprobación.` |
| Lenguaje natural | «Usa Engineering Skills para planificar el cambio de filtros de clientes. Dime qué guías aplicaste y espera mi aprobación». |

Para comprobar la selección en una tarea, pide que el agente indique qué skill usó y qué decisión o verificación aportó. Cuando una guía no está disponible, el orquestador puede consultar su archivo local si tiene acceso o trabajar con las convenciones del repositorio.

**Flujo principal.** Empieza con engineering-orchestrator. Para crear una base usa project-initialization. En proyectos existentes project-context actualiza el grafo. Las tareas pasan por task-planning → task-development → task-delivery. El orquestador elige las veintiséis especialidades complementarias según el cambio.

Las guías de tecnologías son complementos locales basados en documentación oficial. Las de TanStack también consultan las skills incluidas en las dependencias cuando existen. Solo se aplican al módulo y la versión pertinentes. La guía local hono-integration complementa la skill oficial hono. Para cambios en Drizzle usa drizzle-orm y añade postgresql si el problema depende del motor.

## engineering-orchestrator

Úsala cuando el cambio cruza varias capas o quieres que el agente decida qué especialidades consultar.

> Planifica un filtro de búsqueda de citas por estado. Sigue el flujo desde la pantalla hasta PostgreSQL, identifica las skills relevantes y señala cualquier mejora con evidencia. Espera mi aprobación.

El plan debería localizar los puntos de entrada, definir el contrato entre frontend y API, identificar las pruebas de regresión y distinguir mejoras demostradas de hipótesis. [Skill](../skills/engineering-orchestrator/SKILL.md)

## project-initialization

Prepara una sola aplicación en la raíz o dos repositorios independientes, `api/` y `front-end/`, en un espacio de trabajo de VS Code. Verifica cada aplicación y su conexión por HTTP.

> Crea la base de una aplicación nueva. Pregúntame qué partes necesito antes de generar archivos.

[Skill](../skills/project-initialization/SKILL.md)

## project-context

Indexa repositorios existentes y localiza dependencias, consumidores y convenciones antes de una tarea.

> Actualiza el grafo y localiza los consumidores del listado de citas.

[Skill](../skills/project-context/SKILL.md)

## task-manager

Consulta el inventario durante las tres etapas. GitHub Issues conserva el estado compartido y el Markdown local conserva la planificación y el historial. GitHub Projects permite visualizar el tablero cuando tienes acceso.

> Lista las tareas locales y los Issues. Agrúpalos por estado e indica los bloqueos, las ramas y los PR pendientes de aprobación. Señala discrepancias sin modificar registros.

[Skill](../skills/task-manager/SKILL.md) · [Sincronización con GitHub](../skills/task-manager/references/github.md)

## task-planning

Crea un plan Markdown recuperable para una tarea y prepara su aprobación antes del desarrollo.

> Planifica el filtro de citas y guarda el Markdown sin implementar.

[Skill](../skills/task-planning/SKILL.md)

## task-development

Recupera una tarea pendiente, valida el plan y desarrolla en una rama desde dev hasta cerrar los ajustes.

> Retoma la tarea pendiente, revisa conmigo el plan y desarrolla cuando lo apruebe.

[Skill](../skills/task-development/SKILL.md)

## task-delivery

Formatea, verifica y revisa una tarea terminada antes de preparar Conventional Commits y abrir un PR hacia dev.

> Entrega la tarea terminada. Formatea, solicita revisión independiente y prepara los commits y el PR hacia dev.

[Skill](../skills/task-delivery/SKILL.md)

## frontend-architecture

Define ubicación, nombres y dependencias de módulos React por dominio en proyectos nuevos o existentes.

> Ubica los archivos de un listado de citas en el frontend y revisa sus dependencias.

[Skill](../skills/frontend-architecture/SKILL.md)

## backend-architecture

Organiza rutas versionadas, servicios y persistencia por dominio en APIs Hono y reconoce estructuras Express existentes.

> Define dónde implementar la creación de citas y su transacción en la API.

[Skill](../skills/backend-architecture/SKILL.md)

## ui-ux-design

Úsala para pensar o revisar la experiencia, navegación, jerarquía visual y accesibilidad de una pantalla.

> Diseña la vista de agenda para móvil y escritorio. Incluye estados de carga, vacío y error. Explica cómo navegar con teclado y entrega un wireframe.

El resultado debería mostrar la estructura, interacciones, estados y criterios para verificar el diseño en pantallas estrechas y amplias. [Skill](../skills/ui-ux-design/SKILL.md)

## frontend-engineering

Úsala para implementar la interfaz React, conectar datos, diseñar estado o ajustar rutas y formularios.

> Implementa el filtro de citas por estado. Mantén el filtro en la URL, usa la caché existente y conserva la paginación y los estados de la tabla.

El agente debería identificar el stack instalado y comprobar que cambiar filtros o volver con el navegador produce resultados coherentes. [Skill](../skills/frontend-engineering/SKILL.md)

## tanstack-query

Caché, consultas, mutaciones e invalidación de datos remotos con TanStack Query para React.

> Revisa por qué al cambiar de organización aparecen las citas del usuario anterior.

[Skill](../skills/tanstack-query/SKILL.md)

## tanstack-router

Implementa rutas tipadas, parámetros de búsqueda, loaders y navegación con TanStack Router para React.

> Guarda filtros en la URL y conserva la navegación atrás y adelante sin duplicar peticiones.

[Skill](../skills/tanstack-router/SKILL.md)

## tanstack-table

Configura tablas React con TanStack Table, paginación, filtros, ordenamiento y selección local o remota.

> Corrige la selección por ID y el total de páginas al filtrar una tabla paginada por el servidor.

[Skill](../skills/tanstack-table/SKILL.md)

## zustand

Gestiona estado compartido del cliente con Zustand, selectores estables, persistencia y limpieza de sesión.

> Evita renderizados innecesarios y limpia la selección al cerrar sesión sin perder preferencias.

[Skill](../skills/zustand/SKILL.md)

## axios

Configura clientes Axios, interceptores, cancelación y manejo de errores HTTP en servicios de aplicación.

> Revisa si los interceptores se duplican y propaga la cancelación de una búsqueda desde Query.

[Skill](../skills/axios/SKILL.md)

## react-hook-form

Construye formularios con React Hook Form, campos controlados, validación, errores de servidor y esquemas Zod.

> Implementa edición con datos asíncronos sin perder cambios locales cuando la consulta se refresque.

[Skill](../skills/react-hook-form/SKILL.md)

## zod

Define contratos con Zod en frontend y backend, valida datos externos y distingue tipos de entrada y salida en v3 y v4.

> Revisa el esquema de creación de citas y comprueba qué valores acepta el formulario y cuáles recibe la API.

[Skill](../skills/zod/SKILL.md)

## tailwind-css

Implementa Tailwind CSS v4 con tema en CSS, tokens, variantes responsive y modo oscuro. Conserva proyectos v3 sin migrarlos implícitamente.

> Revisa los tokens de color y el modo oscuro de una pantalla shadcn/ui en Tailwind CSS v4.

[Skill](../skills/tailwind-css/SKILL.md)

## api-engineering

Úsala para diseñar o modificar contratos HTTP, casos de uso o eventos en tiempo real.

> Agrega un filtro opcional de estado al listado de citas. Valida el parámetro, conserva los resultados de clientes que no lo envían y comprueba los permisos.

El resultado debería incluir el contrato observable y pruebas por el endpoint real para parámetros válidos, inválidos y acceso no autorizado. [Skill](../skills/api-engineering/SKILL.md)

## bun

Configura la ejecución, resolución de paquetes y scripts de Bun cuando cambian el runtime o la instalación reproducible.

> Comprueba por qué el build funciona en mi equipo con Bun y falla en CI con el mismo lockfile.

[Skill](../skills/bun/SKILL.md)

## hono-integration

Implementa adaptadores HTTP de Hono, composición de routers, contexto tipado, middleware y manejo de errores.

> Comprueba por qué una ruta de Hono pierde el contexto de usuario al montarla bajo /api/v1.

[Skill](../skills/hono-integration/SKILL.md)

## jwt

Integra emisión y verificación de JWT con bibliotecas mantenidas, políticas por tipo de token y rotación de claves.

> Comprueba que el servicio solo acepte tokens de acceso del emisor y la audiencia configurados.

[Skill](../skills/jwt/SKILL.md)

## postgresql

Analiza planes SQL, índices, bloqueos, aislamiento y concurrencia específicos de PostgreSQL.

> Evalúa el plan del listado por organización y fecha antes de proponer un índice.

[Skill](../skills/postgresql/SKILL.md)

## drizzle-orm

Gestiona esquemas tipados, consultas y migraciones de Drizzle ORM y Drizzle Kit según el dialecto instalado.

> Revisa el SQL generado al renombrar una columna y verifica que se conserven los datos.

[Skill](../skills/drizzle-orm/SKILL.md)

## aws-s3

Implementa cargas, descargas y URLs prefirmadas de Amazon S3 con permisos por objeto y aislamiento entre clientes.

> Diseña una carga privada de comprobantes que no permita reemplazar objetos de otra organización.

[Skill](../skills/aws-s3/SKILL.md)

## docker

Diseña y verifica Dockerfiles, contextos de compilación, imágenes y servicios de Docker Compose.

> Reduce la imagen de una API Bun y verifica que arranque sin privilegios y responda en /health.

[Skill](../skills/docker/SKILL.md)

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

## github-workflow

Coordina las tres ramas permanentes, la sincronización de tareas y la plantilla según el destino.

> Revisa mi rama de tarea frente a origin/dev. Indica si requiere rebase y prepara el cuerpo del PR con la plantilla de desarrollo sin publicar.

[Skill](../skills/github-workflow/SKILL.md)

## engineering-delivery

Úsala para CI, Docker, Git, Conventional Commits o instrucciones de operación.

> Revisa los checks del PR hacia dev. Verifica instalación congelada, compilación, lint y pruebas en el workflow. Sugiere cómo reducir ejecuciones duplicadas sin perder controles obligatorios.

El agente debería respetar el gestor y los scripts del repositorio, identificar cómo se activa CI y explicar cualquier ajuste de permisos, caché o concurrencia. [Skill](../skills/engineering-delivery/SKILL.md)

[Volver al manual](README.md)
