# GitHub Issues y Projects

Usa la integración disponible o GitHub CLI desde el repositorio correcto. Los ejemplos usan valores ilustrativos. Comprueba propietario y visibilidad antes de escribir. Publicar código o un PR no autoriza crear Issues ni cambiar el tablero.

## Issues

1. Busca el ticket existente por número o título antes de crear otro. Con autorización usa `gh issue create --title "Filtrar citas" --body-file resumen-publico.md` con un resumen revisado de alcance y criterios. Vincula el número localmente con `update TASK-001 --issue 12`. Para un Issue remoto sin plan usa `create "Filtrar citas" --issue 12` y luego `sync`.
2. Para tareas abiertas usa una sola etiqueta de etapa con prefijo `task:`, por ejemplo `task:en-desarrollo`. Sin etiqueta se interpreta pendiente. Ante varias etiquetas de etapa resuelve el conflicto antes de sincronizar. Crea únicamente las etiquetas necesarias y autorizadas. Conserva las etiquetas de otros equipos.
3. Para publicar un cambio verifica primero `gh issue view 12 --json state,labels,url`. Si la etiqueta previa es task:pendiente, usa `gh issue edit 12 --remove-label task:pendiente --add-label task:en-desarrollo`. Omite la eliminación si no hay etiqueta previa. Antes de cerrar confirma la entrega o cancelación y usa `gh issue close 12 --reason completed` o `--reason "not planned"` según corresponda. Verifica el resultado con `list --github`.
4. En el PR incluye una referencia al Issue del mismo repositorio. Comprueba el cierre real tras fusionar en dev. Si GitHub no lo cerró, informa lo pendiente o ciérralo cuando esté autorizado. Si se reabre, verifica primero la causa y actualiza la etiqueta vigente.

## Tablero Kanban opcional

Usa [GitHub Projects](https://docs.github.com/en/issues/planning-and-tracking-with-projects/automating-your-project/using-the-api-to-manage-projects). Con un token clásico, la lectura requiere `read:project` y los cambios requieren `project`. Sin acceso, informa la limitación y sigue usando Issues y Markdown. No cambies permisos automáticamente.

1. Identifica el tablero con `gh project list --owner OWNER --format json`. Si no existe y se pidió crearlo, usa `gh project create --owner OWNER --title "Tareas"` y vincúlalo al repositorio. Usa una vista de tablero agrupada por Status.
2. Consulta `gh project field-list NUMBER --owner OWNER --format json`. Mapea los estados a las opciones reales de Status. Si solo hay tres columnas, usa Todo para pendiente y por-aprobar, In Progress para en-desarrollo, bloqueada, lista y en-revision, y Done para completada y cancelada. La etiqueta o cierre del Issue conserva el detalle.
3. Busca el Issue por URL en los elementos del tablero, con paginación cuando sea necesaria. Si falta, con autorización ejecuta `gh project item-add NUMBER --owner OWNER --url ISSUE_URL --format json`. Usa el ID del elemento del tablero, distinto del número de Issue.
4. Si la automatización del tablero aún no refleja la etapa correcta, actualiza solo el campo requerido con `gh project item-edit --id ITEM_ID --project-id PROJECT_ID --field-id STATUS_FIELD_ID --single-select-option-id OPTION_ID`. Verifica con una lectura posterior. Si falla, informa que el tablero sigue pendiente sin repetir la creación del Issue.
