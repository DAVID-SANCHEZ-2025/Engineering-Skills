---
name: task-planning
description: Crea un plan Markdown recuperable para una tarea y prepara su aprobación antes del desarrollo.
---

# Planificación de tareas

Usa engineering-orchestrator para obtener el contexto y las especialidades pertinentes. Revisa el ticket, el flujo actual y dev sin modificar la aplicación. Resuelve las dudas que afecten al alcance. Sigue el [registro de tarea](references/task-record.md) y evita sobrescribir otra tarea.

Con task-manager disponible, consulta list para evitar duplicados y usa create con --state por-aprobar o actualiza el ID existente. Vincula el Issue mediante --issue si existe. Guarda en ese mismo Markdown el plan con estado pendiente de aprobación, criterios observables, archivos por dominio, contratos, pasos, pruebas y riesgos. Comunica la ruta y resume el plan. Deja como siguiente paso task-development. Si el usuario ya aprobó esta versión, registra la aprobación. No inicies una rama durante la planificación.
