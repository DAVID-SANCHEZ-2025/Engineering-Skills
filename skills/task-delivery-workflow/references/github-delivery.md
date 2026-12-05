# Git y GitHub Actions

Las ramas permanentes son `main`, `staging` y `dev`. Para una tarea, la referencia de arranque, el destino del rebase y la base del PR son `dev`. Las promociones a `staging` y `main` se gestionan como entregas separadas con sus propios permisos y reglas.

## Rama y commits

- Verifica el remoto, estado, worktrees y rama dev. Después de confirmar el plan, actualiza la referencia de dev con fetch y crea una rama de tarea desde ese SHA. Conserva el checkout y los cambios locales del usuario. Usa nombres de rama y convenciones del repositorio.
- Tras la autorización de commit, actualiza la documentación indexada, inspecciona el diff y ejecuta los controles afectados. Prepara commits atómicos con Conventional Commits y el formato validado por el proyecto. Agrega al índice solo archivos de la tarea. Respeta hooks y reglas de firma.
- Antes de publicar, vuelve a obtener dev y haz rebase en la rama de tarea. Ante conflictos, conserva la intención de ambos cambios y vuelve a probar los flujos afectados. Si hay ambigüedad funcional, documenta el conflicto y presenta opciones. Si el rebase cambia el código, repite la revisión antes de publicar.
- Publica únicamente la rama de tarea tras autorización. Después de un rebase de una rama ya publicada, usa force-with-lease con SHA remoto esperado solo si esa rama es exclusiva de la tarea y la reescritura está autorizada. Si el remoto cambió o la rama es compartida, conserva el trabajo remoto y plantea opciones. [Git push y force-with-lease](https://git-scm.com/docs/git-push)

## PR y ejecución de CI

- Abre o actualiza un único PR hacia dev. Incluye problema, cambio, pruebas, riesgos, migración o rollback cuando apliquen y documentación. Usa el formato del repositorio y un argumento estructurado o archivo para el cuerpo.
- Reusa los workflows al abrir o actualizar el PR. Inspecciona checks obligatorios, eventos, caché por lockfile, duplicación de jobs y cancelación de ejecuciones obsoletas. No alteres CI fuera del alcance para conseguir un resultado verde. Si el cambio autorizado toca CI, aplica permisos mínimos, dependencias de Actions fijadas a SHA cuando corresponda y evita ejecutar código de PR no confiable con secretos o permisos elevados. [Uso seguro de GitHub Actions](https://docs.github.com/en/actions/reference/security/secure-use)
- Comprueba la rama base, SHA del PR y ejecución que GitHub asocia a ese cambio. Vigila checks obligatorios con GitHub CLI o la integración disponible. Distingue fallos, checks pendientes y checks omisos. Diagnostica fallos con los logs. Si el fallo es de infraestructura, reintenta de forma acotada y conforme a los permisos. Si requiere cambiar alcance o permisos, registra el bloqueo. [Comprobaciones de PR con GitHub CLI](https://cli.github.com/manual/gh_pr_checks)
- Antes de fusionar, confirma PR, base y SHA exacto aprobados, checks requeridos, revisiones y reglas del repositorio. Si cambia el SHA o la base invalida las comprobaciones, repite los controles y solicita confirmación actualizada. Usa el método permitido o la cola de merge y fija el SHA esperado si la herramienta lo soporta. Confirma que GitHub reporte el PR fusionado antes de cerrar. [Merge con GitHub CLI](https://cli.github.com/manual/gh_pr_merge)
