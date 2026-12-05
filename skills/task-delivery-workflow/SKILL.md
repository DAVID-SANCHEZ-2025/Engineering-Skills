---
name: task-delivery-workflow
description: Coordina tareas de repositorio desde un plan aprobado hasta desarrollo autónomo, revisión profunda, commits, PR, CI y merge confirmado.
---

# Entrega de tareas de repositorio

Aplica cuando el usuario pida el ciclo completo o quiera retomar una tarea de este flujo. Lee [registro y planificación](references/task-record.md) para empezar o reanudar. Usa las instrucciones del repositorio y selecciona las skills de implementación según el cambio.

Si está disponible, aplica engineering-orchestrator desde el plan y en la revisión previa. Presenta las oportunidades adicionales con evidencia y conserva el alcance aprobado.

| Etapa | Acción y autorización |
| --- | --- |
| Plan | Inspecciona el repositorio en lectura y reúne en una sola ronda las preguntas necesarias. Guarda el plan temporal y solicita su confirmación explícita. |
| Desarrollo | Con el plan confirmado, crea una rama propia desde la referencia remota de dev en un worktree aislado cuando sea viable. Implementa, prueba y corrige de forma autónoma dentro del alcance. |
| Revisión previa | Aplica [revisión antes y después del PR](references/review-gates.md). Cuando todo esté verificado, ofrece dos opciones con contexto breve, pedir cambios o autorizar el commit y la documentación. |
| Publicación y CI | Sigue [Git y GitHub Actions](references/github-delivery.md). Si el usuario autorizó publicar, sincroniza la rama, publica el PR hacia dev y vigila los checks. Si solo autorizó el commit, solicita publicar el PR antes de enviar cambios al remoto. |
| Revisión del PR | Usa la skill que indique el usuario. Si aún no la entregó, deja preparada la evidencia y espera esa indicación. Presenta opciones de corrección o merge con consecuencias y comprobaciones concretas. Actualiza el mismo PR y repite la revisión cuando haya cambios. |
| Merge y cierre | Solicita confirmación explícita para el PR y SHA revisados. Comprueba protecciones y checks. Confirma el merge efectivo antes de conservar el índice de documentación y eliminar el registro temporal exacto. |

El silencio, el paso del tiempo y un comentario del PR carecen de valor como aprobación. Actualiza el registro al cambiar de etapa. Si ocurre un bloqueo, deja contexto suficiente para continuar desde una sesión nueva. La autonomía depende de que la sesión siga activa y de los permisos disponibles.
