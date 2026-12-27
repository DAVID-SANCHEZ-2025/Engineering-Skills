# Planificación y entrega de proyectos

En estas guías, `main`, `staging` y `dev` son las ramas permanentes. Las tareas parten de `dev` y abren sus PR hacia `dev`. Las promociones a `staging` y `main` se tratan como entregas separadas.

## Proyecto desde cero

Si necesitas ambas aplicaciones, abre `<nombre>.code-workspace` en VS Code. Las carpetas `api/` y `front-end/` son repositorios independientes. Ejecuta `bun run dev` en una terminal por carpeta. Cada una mantiene su configuración, dependencias, pruebas y flujo de Git. Para una sola aplicación, usa directamente la raíz del proyecto.

Usa engineering-orchestrator con project-initialization para elegir frontend, backend o ambos y generar una base verificable. Planifica cada funcionalidad por separado.

1. **Define el primer resultado usable.** Describe los usuarios, su tarea principal, los datos que se guardan y dos o tres criterios observables. Para una agenda, una primera entrega podría permitir crear una cita, impedir reservas incompatibles y mostrar la agenda del día.
2. **Aclara las decisiones que bloquean.** Durante el plan acuerda roles, reglas de negocio, integraciones, datos sensibles, alcance de la primera versión y entorno de prueba. Si el repositorio está vacío, define cómo se prepararán Git, el remoto y las ramas permanentes. Si `dev` todavía no existe, incluye su preparación en el plan y ejecútala con autorización antes de crear la rama de tarea.
3. **Elige una arquitectura proporcional al problema.** Acordar un stack significa elegir runtime, gestor, aplicación cliente, API y persistencia según lo que exige el primer flujo. Para una agenda con panel web y datos relacionales podrías planificar React y Vite, Bun, Hono, PostgreSQL y Drizzle. Biome, la comprobación de tipos y las pruebas pueden formar parte de CI. Justifica cada elección y deja las dependencias opcionales para cuando exista una necesidad concreta.
4. **Planifica una entrega de extremo a extremo.** Describe el primer flujo desde la entrada del usuario hasta la persistencia. Define contrato HTTP, validación, permisos, estado de interfaz, migración y datos de prueba. Acordar la validación en `staging` y, si hay datos importantes, la reversión y restauración forma parte del alcance de la puesta en producción.
5. **Revisa y aprueba el plan.** Pide etapas, criterios por flujo, comprobaciones, riesgos, responsabilidades y decisiones aún abiertas. Si todavía no hay Git, acuerda una ruta temporal de trabajo con permiso de escritura para el registro del plan y guarda esa ruta para reanudar.

### Mensaje para copiar

> Usa engineering-orchestrator con project-initialization. Pregúntame si necesito frontend, backend o ambos y dónde crear el proyecto. Aplica frontend-architecture o backend-architecture según corresponda. Genera y prueba la base. Usa github-workflow para preparar Git, CI y las plantillas de PR. Confirma conmigo el destino y los permisos para el commit inicial, la publicación de main, staging y dev en ese orden y sus protecciones. Verifica las ramas, deja dev activa y actualiza el grafo.

Un plan de ejemplo podría verificar que la cita conserve su zona horaria al recargar la pantalla, que dos solicitudes concurrentes para un horario incompatible no generen dos reservas y que otro consultorio no pueda leer esa cita.

## Proyecto existente

1. **Ubica la entrada real.** Abre el repositorio correcto y revisa sus instrucciones, índice de documentación, manifiestos y configuración de CI. Actualiza el grafo con project-context. Traza el flujo solicitado desde un punto de entrada y comprueba un ejemplo equivalente que ya funcione.
2. **Anota lo que debe conservarse.** Identifica contratos, consumidores, datos previos, permisos y casos límite. Para un filtro nuevo, comprueba la paginación, el orden y cómo se comporta un cliente que omite el parámetro.
3. **Delimita el plan.** Registra la base, los módulos y pruebas previsiblemente afectados y qué se reutilizará. Si identificas una mejora independiente, documenta ubicación, evidencia y riesgos para que el usuario decida si entra en el alcance. Para orientarte en un repositorio grande, consulta [Mapa y contexto](mapa-del-repositorio.md).
4. **Conserva el estado del usuario.** Antes de desarrollar, comprueba la rama, el remoto y los cambios locales. Una vez aprobado el plan, crea la rama desde la referencia actualizada de `dev` en un worktree aislado cuando sea viable.

### Mensaje para copiar

> Usa engineering-orchestrator con project-context. Revisa la estructura y las convenciones del repositorio. Genera o actualiza el grafo de dependencias y resume los módulos principales, sus puntos de entrada y las pruebas disponibles. Indica qué relaciones requieren revisión manual. Conserva la estructura y el código actuales.

## Crear una tarea

Sustituye el texto entre corchetes por el cambio que necesitas y el resultado esperado. Pega el mensaje en tu agente desde el repositorio correspondiente.

> Usa engineering-orchestrator con task-planning para planificar esta tarea: [Describe la tarea]. Actualiza el grafo con project-context y consulta los módulos afectados. Aclara las dudas de alcance, define criterios de aceptación y pruebas, y guarda el plan en un archivo Markdown. Indícame la ruta y espera mi aprobación antes de crear la rama o implementar.

## Consultar tareas y estados

> Usa task-manager para listar tareas locales y de GitHub Issues por estado. Muéstrame los bloqueos y los PR pendientes de aprobación, con sus ramas y últimos commits registrados. Señala las diferencias sin modificar GitHub ni los planes.

La consulta se ejecuta en el agente desde el repositorio elegido. El sitio estático solo prepara el mensaje. Para consultar un espacio de trabajo con dos repositorios, identifica el origen de cada tarea.

## Aprobaciones para ambos casos

Consulta las [verificaciones por etapa](../skills/engineering-quality/SKILL.md#verificación-por-etapa). En proyectos nuevos, añade pruebas de lógica crítica con Bun Test y conserva las pruebas existentes. Cuando se necesite automatizar recorridos completos, usa Playwright en un proyecto independiente `e2e/` contra la versión desplegada en staging.

1. task-planning guarda el Markdown.
2. task-development revisa la aprobación, desarrolla desde dev y repite la ronda de ajustes hasta cerrarla.
3. task-delivery formatea, verifica, solicita revisión independiente y prepara commits y PR hacia dev. Indica si no hay otro modelo disponible.

| Momento | Ejemplo de respuesta | Qué habilita |
| --- | --- | --- |
| Plan recibido | «Apruebo el plan. Empieza el desarrollo desde dev». | Crear la rama de tarea, implementar, probar y hacer la revisión previa dentro del alcance. La preparación inicial que se necesite se acuerda en el plan. |
| Revisión profunda completada | «Corrige el escenario de reintento y repite la revisión». | Ajustar el cambio antes del commit. |
| Cambio revisado | «Apruebo commit, documentación y publicación del PR». | Guardar documentación duradera, hacer el commit, actualizar la base, ejecutar el rebase y publicar el PR hacia `dev`. Si autorizas solo commit y documentación, la publicación queda pendiente de aprobación. |
| PR abierto y checks identificados | «Usa engineering-quality para la revisión final de este PR». | Revisar el diff remoto y el commit identificado, y presentar alternativas con su evidencia. |
| Revisión final lista | «Apruebo fusionar el PR #42 con el SHA que acabas de verificar». | Fusionar ese commit si pasan los checks y se cumplen las reglas del repositorio. |

Si eliges una corrección después de abrir el PR, el agente conserva la rama y el PR, repite las comprobaciones afectadas y pide aprobación para el merge del nuevo SHA. Tras confirmar el merge, marca la tarea completada y conserva su historial junto con la documentación permanente e indexada.

Para retomar otra sesión, abre el repositorio y pide «Retoma engineering-orchestrator con el registro en [ruta]. Comprueba rama, commit, PR y checks antes de seguir». [Registro y planificación](../skills/task-planning/references/task-record.md)

[Volver al manual](README.md)
