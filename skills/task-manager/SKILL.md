---
name: task-manager
description: Lista tareas por estado, recupera planes e historial y concilia Markdown local con GitHub Issues y el tablero de GitHub Projects.
---

# Gestión de tareas

Para consultar el inventario, ejecuta el [gestor Bun](scripts/tasks.mjs) desde la raíz del repositorio de trabajo. Usa la ruta absoluta de la skill instalada. En un espacio de trabajo con API y frontend independientes consulta cada repositorio por separado e identifica los resultados por repositorio e ID.

## Consultar y retomar

1. Ejecuta `bun <script> list` para el registro local o `bun <script> list --github` para contrastar todos los Issues de origin en GitHub.com. Admite GH_TOKEN o GITHUB_TOKEN y lectura pública anónima. No muestres credenciales. Si falla GitHub, consulta el registro local e informa de la cobertura.
2. Filtra con `--state en-revision` o cualquier estado del ciclo. La vista combinada filtra por estado remoto cuando existe. Muestra ID, título, estado, Issue, rama, SHA y PR. Explica diferencias entre estados y separa los bloqueos. Evita leer planes completos si solo se pide el listado.
3. Para una tarea concreta ejecuta `bun <script> show TASK-001`. Verifica rama, commits, PR, checks y próxima acción antes de reanudar la etapa correspondiente. Un estado o una etiqueta nunca otorgan aprobación. Antes de fusionar, contrasta los criterios del plan con el diff y los controles del SHA revisado.

## Registrar cambios

Usa el mismo Markdown durante todo el ciclo. Edita el plan bajo su encabezado y conserva el bloque inicial de metadatos y el historial. El ID es local al directorio Git común, compartido entre worktrees. El número de Issue identifica la tarea entre clones.

```text
bun <script> create "Filtrar citas" --state por-aprobar
bun <script> update TASK-001 --issue 12 --state en-desarrollo --branch feat/filtro
bun <script> update TASK-001 --state bloqueada --note "Falta definir el estado inicial"
bun <script> update TASK-001 --state en-revision --pr 18 --sha a1b2c3d
```

| Estado | Cuándo usarlo |
| --- | --- |
| pendiente | Solicitud registrada |
| por-aprobar | Plan listo para decisión |
| en-desarrollo | Plan aprobado e implementación activa |
| bloqueada | Impedimento concreto, registrado con la siguiente acción |
| lista | Ajustes cerrados y entrega pendiente |
| en-revision | PR abierto, pendiente de controles o aprobación |
| completada | Fusión y documentación verificadas, o aceptación comprobada para trabajos sin PR |
| cancelada | Cancelación expresa |

Conserva las tareas cerradas y sus eventos. Los Markdown antiguos aparecen como sin-clasificar y solo admiten lectura. Para migrar, crea un registro nuevo, conserva el original y copia el plan revisado sin perder su procedencia. Sin Git o sin permisos de escritura, usa la ruta alternativa de task-planning y señala que queda fuera del inventario automático.

## Sincronizar

Para tareas vinculadas, GitHub Issues es la fuente compartida de estado. Markdown conserva las decisiones y evidencia privadas. Primero compara con `list --github`. Si ambos lados difieren, explica el motivo y confirma la dirección cuando sea ambigua. Con `bun <script> sync TASK-001` importa el estado del Issue al Markdown. Este comando escribe solo en el registro local. No sobrescribas decisiones pendientes con datos desactualizados.

Para crear o actualizar Issues, reflejar los estados en el tablero y comprobar permisos, sigue [GitHub Issues y Projects](references/github.md). Sin autorización de publicación, trabaja en local e indica lo pendiente. Nunca envíes el plan privado, secretos o rutas personales al tablero.
