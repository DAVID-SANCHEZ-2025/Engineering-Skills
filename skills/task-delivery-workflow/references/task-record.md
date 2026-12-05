# Registro y planificación

## Crear y actualizar el registro

Crea un archivo Markdown por tarea bajo `agent-tasks/` dentro del directorio Git común que devuelve `git rev-parse --path-format=absolute --git-common-dir`. Comprueba que corresponde al repositorio objetivo y usa un nombre acotado con ID de issue o slug de tarea. Esto permite retomar desde un worktree vinculado y mantiene el registro fuera de los commits. Si el directorio está protegido por el entorno, usa una carpeta local con permiso y confirma que Git la ignore antes de escribir. Comunica la ruta exacta al usuario. Si se usa un archivo alternativo, ajusta el procedimiento de reanudación a esa ruta.

Incluye estos campos según la etapa.

- Objetivo y criterios observables de aceptación. Referencia al ticket y a instrucciones aplicables.
- Supuestos, decisiones acordadas y trabajo excluido.
- Repositorio, remoto, base dev y SHA inicial. Rama, ruta del worktree, SHA actual y URL de PR cuando existan.
- Pasos del plan y comprobaciones por flujo. Dependencias, permisos o datos de prueba necesarios. Riesgos y respuesta para fallos esperables.
- Autorizaciones explícitas con su alcance. Guarda el SHA cuando se confirme un merge. Al reanudar, contrasta el estado real con el registro antes de continuar.
- Etapa actual, comprobaciones ejecutadas, resultados, hallazgos, enlaces de CI y siguiente acción.

Conserva referencias y hechos duraderos. Excluye secretos y transcripciones. Actualiza el registro antes de esperar al usuario, después de cambios en el remoto y tras una validación importante. Para retomar, pide al agente continuar con la ruta del registro y verificar Git, PR y checks.

## Preguntas antes de confirmar

Inspecciona primero el repo y el ticket. Agrupa solamente las decisiones abiertas que afecten alcance, comportamiento, compatibilidad, validación y entrega. Si la evidencia no basta, incluye la estrategia de cambios de datos, dependencias, alcance de CI y responsables de aprobación. Si dev no existe, solicita la base correcta. Indica qué operaciones se harán de forma autónoma tras el plan y qué decisiones se dejan para después de revisar.

La aprobación del plan habilita rama, implementación y revisión interna. En la decisión posterior distingue commit/documentación de publicación remota y deja claro qué cubre cada opción. El merge tiene confirmación aparte. Si durante desarrollo aparece una incertidumbre que cambia el alcance o un permiso imprescindible, registra el bloqueo y plantea una decisión concreta.

## Documentación permanente y cierre

Usa el índice que ya tenga el repositorio. Cuando falte y la tarea produzca documentación permanente, crea un índice breve en `docs/README.md` con enlaces y una frase sobre cuándo consultar cada página. Organiza por dominio, operación o decisión. Mantén cada tema en su archivo y enlázalo desde el índice. Documenta comportamiento, contratos, operación o decisiones que otro desarrollador necesite para mantener el cambio. Incluye esta documentación en los cambios revisados del PR.

Después de confirmar que el PR quedó fusionado y la documentación llegó a la base, verifica la ruta del registro que pertenece a esta tarea y elimina solo ese archivo temporal. Conserva registros de tareas abiertas, bloqueadas o rechazadas. Deja al usuario el enlace al PR, las verificaciones y la ubicación de la documentación.
