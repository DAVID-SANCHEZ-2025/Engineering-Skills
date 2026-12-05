# Planificación y entrega de proyectos

En estas guías, `main`, `staging` y `dev` son las ramas permanentes. Las tareas parten de `dev` y abren sus PR hacia `dev`. Las promociones a `staging` y `main` se tratan como entregas separadas.

## Proyecto desde cero

1. **Define el primer resultado usable.** Describe los usuarios, su tarea principal, los datos que se guardan y dos o tres criterios observables. Para una agenda, una primera entrega podría permitir crear una cita, impedir reservas incompatibles y mostrar la agenda del día.
2. **Aclara las decisiones que bloquean.** Durante el plan acuerda roles, reglas de negocio, integraciones, datos sensibles, alcance de la primera versión y entorno de prueba. Si el repositorio está vacío, define cómo se prepararán Git, el remoto y las ramas permanentes. Si `dev` todavía no existe, incluye su preparación en el plan y ejecútala con autorización antes de crear la rama de tarea.
3. **Elige una arquitectura proporcional al problema.** Acordar un stack significa elegir runtime, gestor, aplicación cliente, API y persistencia según lo que exige el primer flujo. Para una agenda con panel web y datos relacionales podrías planificar React y Vite, Bun, Hono, PostgreSQL y Drizzle. Biome, la comprobación de tipos y las pruebas pueden formar parte de CI. Justifica cada elección y deja las dependencias opcionales para cuando exista una necesidad concreta.
4. **Planifica una entrega de extremo a extremo.** Describe el primer flujo desde la entrada del usuario hasta la persistencia. Define contrato HTTP, validación, permisos, estado de interfaz, migración y datos de prueba. Acordar la validación en `staging` y, si hay datos importantes, la reversión y restauración forma parte del alcance de la puesta en producción.
5. **Revisa y aprueba el plan.** Pide etapas, criterios por flujo, comprobaciones, riesgos, responsabilidades y decisiones aún abiertas. Si todavía no hay Git, acuerda una ruta temporal de trabajo con permiso de escritura para el registro del plan y guarda esa ruta para reanudar.

### Mensaje para copiar

> Usa task-delivery-workflow y engineering-orchestrator. Quiero planificar una agenda web para un consultorio. La primera versión permite crear y consultar citas. Agrupa tus preguntas sobre roles, reservas incompatibles, zona horaria y entornos. Propón cómo preparar el repositorio con main, staging y dev si aún no existen. Define la primera entrega de extremo a extremo, pruebas y criterios de aceptación. Guarda el plan temporal y espera mi aprobación antes de preparar ramas o implementar.

Un plan de ejemplo podría verificar que la cita conserve su zona horaria al recargar la pantalla, que dos solicitudes concurrentes para un horario incompatible no generen dos reservas y que otro consultorio no pueda leer esa cita.

## Proyecto existente

1. **Ubica la entrada real.** Abre el repositorio correcto y revisa sus instrucciones, índice de documentación, manifiestos y configuración de CI. Traza el flujo solicitado desde un punto de entrada y comprueba un ejemplo equivalente que ya funcione.
2. **Anota lo que debe conservarse.** Identifica contratos, consumidores, datos previos, permisos y casos límite. Para un filtro nuevo, comprueba la paginación, el orden y cómo se comporta un cliente que omite el parámetro.
3. **Delimita el plan.** Registra la base, los módulos y pruebas previsiblemente afectados y qué se reutilizará. Si identificas una mejora independiente, documenta ubicación, evidencia y riesgos para que el usuario decida si entra en el alcance. Para orientarte en un repositorio grande, consulta [Mapa y contexto](mapa-del-repositorio.md).
4. **Conserva el estado del usuario.** Antes de desarrollar, comprueba la rama, el remoto y los cambios locales. Una vez aprobado el plan, crea la rama desde la referencia actualizada de `dev` en un worktree aislado cuando sea viable.

### Mensaje para copiar

> Usa task-delivery-workflow para planificar un filtro por estado en el listado de citas. Revisa las instrucciones y el índice del repositorio. Sigue solo el flujo del listado y sus consumidores directos. Conserva los contratos y la paginación existentes. Indica pruebas de regresión, oportunidades con evidencia y decisiones pendientes. Guarda la ruta del registro y espera mi aprobación.

## Aprobaciones para ambos casos

| Momento | Ejemplo de respuesta | Qué habilita |
| --- | --- | --- |
| Plan recibido | «Apruebo el plan. Empieza el desarrollo desde dev». | Crear la rama de tarea, implementar, probar y hacer la revisión previa dentro del alcance. La preparación inicial que se necesite se acuerda en el plan. |
| Revisión profunda completada | «Corrige el escenario de reintento y repite la revisión». | Ajustar el cambio antes del commit. |
| Cambio revisado | «Apruebo commit, documentación y publicación del PR». | Guardar documentación duradera, hacer el commit, actualizar la base, ejecutar el rebase y publicar el PR hacia `dev`. Si autorizas solo commit y documentación, la publicación queda pendiente de aprobación. |
| PR abierto y checks identificados | «Usa engineering-quality para la revisión final de este PR». | Revisar el diff remoto y el commit identificado, y presentar alternativas con su evidencia. |
| Revisión final lista | «Apruebo fusionar el PR #42 con el SHA que acabas de verificar». | Fusionar ese commit si pasan los checks y se cumplen las reglas del repositorio. |

Si eliges una corrección después de abrir el PR, el agente conserva la rama y el PR, repite las comprobaciones afectadas y pide aprobación para el merge del nuevo SHA. Tras confirmar el merge, elimina el registro temporal de esa tarea y conserva la documentación permanente e indexada.

Para retomar otra sesión, abre el repositorio y pide «Retoma task-delivery-workflow con el registro en [ruta]. Comprueba rama, commit, PR y checks antes de seguir». [Registro y planificación](../skills/task-delivery-workflow/references/task-record.md)

[Volver al manual](README.md)
