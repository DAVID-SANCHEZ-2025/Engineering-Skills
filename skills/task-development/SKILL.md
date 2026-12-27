---
name: task-development
description: Recupera una tarea pendiente, valida el plan y desarrolla en una rama desde dev hasta cerrar los ajustes.
---

# Desarrollo de tareas

1. Usa task-manager si está disponible para listar las tareas y recuperar el ID solicitado. Excluye las completadas y canceladas salvo petición de reapertura. Localiza el Markdown indicado o busca registros activos en agent-tasks/ del directorio Git común (git rev-parse --path-format=absolute --git-common-dir). Si hay varios candidatos, pide seleccionar uno por ID. Si falta, usa task-planning o pide la ruta alternativa.
2. Usa engineering-orchestrator para actualizar el contexto y seleccionar especialidades. Contrasta plan, estado Git, alcance y criterios. Muestra el plan y solicita aprobación si esa versión sigue pendiente. Ante cambios sustanciales, actualiza el Markdown y confirma el nuevo alcance.
3. Con aprobación, verifica el remoto, actualiza dev con fetch y crea una rama de tarea desde el SHA remoto de dev, preferentemente en un worktree aislado. Si falta dev, resuelve la base con el usuario. Al reanudar verifica y reutiliza rama y worktree registrados. Protege cambios ajenos.
4. Con task-manager marca en-desarrollo y registra bloqueada con el motivo si surge un impedimento. Registra rama, SHA y ruta. Implementa con las especialidades elegidas, verifica los criterios y actualiza el registro. Resume resultados y pregunta «¿Quieres algún ajuste?». Si pide cambios, aplícalos y repite pruebas y pregunta.
5. Si termina los ajustes, marca el registro con estado lista para entrega e indica task-delivery. Pasa a esa etapa si fue solicitada. Termina desarrollo sin commits ni publicación.
