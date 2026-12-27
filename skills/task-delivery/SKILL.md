---
name: task-delivery
description: Formatea, verifica y revisa una tarea terminada antes de preparar Conventional Commits y abrir un PR hacia dev.
---

# Entrega de tareas

1. Recupera el Markdown de la tarea y verifica rama, worktree, base dev y cierre de ajustes. Si quedan ajustes, vuelve a task-development. Usa engineering-orchestrator para actualizar contexto y elegir especialidades.
2. Ejecuta el formateador del proyecto sobre los archivos de la tarea. Revisa el diff y ejecuta lint, tipos, pruebas y build aplicables. Sigue la [revisión previa](references/review-gates.md).
3. Solicita una revisión independiente de solo lectura a otro modelo cuando esté disponible y autorizado. Proporciona criterios, diff, pruebas y las guías de engineering-quality y especialidades afectadas. Pide hallazgos con archivo, impacto y reproducción. Si no puedes usar otro modelo, identifica la limitación y realiza una segunda revisión local. Si se exigió un modelo específico, deja esa comprobación pendiente antes de publicar.
4. Verifica hallazgos, corrige y repite controles y revisión del diff final antes de pedir autorizaciones pendientes. Registra resultados y bloqueos. Con los permisos correspondientes, aplica github-workflow para crear commits atómicos con Conventional Commits, sincronizar la rama de tarea mediante rebase sobre origin/dev antes del push y abrir o actualizar un único PR hacia dev con development.md. Si falta la guía, sigue las reglas locales, revisa cualquier conflicto y repite los controles antes de publicar. Evita reescribir ramas remotas sin autorización.
5. Con task-manager marca en-revision al abrir el PR y contrasta el Issue vinculado y los criterios antes de fusionar. Registra URL, SHA y checks. Entrega el enlace y estado de CI. El merge requiere una solicitud y confirmación separadas para ese SHA. Tras verificar la fusión y documentación, marca completada y conserva el Markdown y el historial. Sincroniza Issues y Projects solo con autorización para esos cambios.
