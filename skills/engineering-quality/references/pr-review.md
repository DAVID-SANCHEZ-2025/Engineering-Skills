# Revisión de pull requests

## Establecer el alcance

1. Identifica el repositorio, el propósito del PR, la rama base y el commit del PR. Usa el diff del proveedor. Si solo tienes Git local y ambas referencias están confirmadas, compara desde su ancestro común con `git diff <base>...<head>`. Si solo tienes un parche, identifica la parte que puedes verificar.
2. Revisa todos los archivos modificados. Lee las instrucciones y convenciones aplicables. Sigue el cambio desde la entrada habitual hasta sus consumidores, servicios, restricciones y efectos externos. Consulta también los archivos relacionados que quedaron fuera del diff.
3. Durante una revisión conserva la rama y los archivos del usuario. Para ejecutar verificaciones que escriban artefactos, usa un entorno aislado si está disponible y revisa qué hacen los scripts antes de ejecutarlos.

## Examinar comportamiento y evidencia

| Área | Qué comprobar cuando aplique |
| --- | --- |
| Lógica de negocio | Reglas, cálculos, estados y transiciones. Recorre el éxito, el fallo parcial, el reintento y las invocaciones concurrentes. Verifica pérdida, duplicación o inconsistencia de datos. |
| API y TypeScript | Contratos de entrada y salida, validaciones, estrechamiento de tipos, errores y compatibilidad con consumidores existentes. Sigue promesas y operaciones que pueden fallar. |
| Persistencia | Contrasta las consultas con el esquema, restricciones y alcance transaccional. Revisa migraciones con datos existentes, orden de paginación, N+1 y consultas cuyo costo crece con el volumen. |
| Seguridad defensiva | Traza identidad, permisos por recurso, límites de confianza y exposición de datos. Comprueba si hay una protección efectiva en otra capa antes de reportar. Mantén las credenciales fuera de los comentarios. |
| Rendimiento y diseño | Señala acoplamiento, duplicación, concurrencia sin límite o I/O redundante cuando puedas explicar el efecto. Para pedir una optimización, aporta medición o evidencia del costo según un volumen razonable. |
| Pruebas | Comprueba si cubren los contratos y escenarios afectados a través de la entrada real. Identifica una prueba concreta para cada regresión relevante que carezca de cobertura. |

Antes de incluir un hallazgo, comprueba que el PR lo introduzca o lo agrave, que el camino sea alcanzable y que ningún control existente lo mitigue. Apunta a la causa en el diff y explica el escenario con evidencia. Agrupa síntomas que compartan causa. Deja fuera cuestiones de formato cubiertas por herramientas, preferencias personales y problemas preexistentes que el PR no agrava. Distingue comprobaciones pendientes de hallazgos confirmados.

## Clasificar y entregar

Usa la escala del repositorio si existe. En su ausencia, aplica estas prioridades según impacto y probabilidad.

- **P0** para un fallo crítico, como corrupción de datos o interrupción grave con alcance importante.
- **P1** para un fallo importante de funcionalidad, concurrencia o seguridad en un escenario realista.
- **P2** para una regresión concreta con condiciones específicas o de alcance limitado.
- **P3** para una mejora menor y sustentada, separada de los bloqueantes.

Ordena los hallazgos por prioridad. Incluye título, archivo y línea, problema, condiciones en que ocurre, impacto y corrección concreta. Cierra con recomendación sobre si pedir cambios, riesgos pendientes y pruebas ejecutadas o faltantes. Si la revisión no arroja hallazgos verificables, indícalo y describe los límites de la verificación.

## Publicar en GitHub cuando se solicite

Publica únicamente si el usuario autorizó expresamente la publicación y dispones de permisos. Relee el commit del PR antes de enviar. Si cambió, confirma que cada hallazgo siga vigente y recalcula las líneas. Comprueba los comentarios existentes y evita duplicarlos. Usa un comentario inline por causa en un archivo y rango válidos del diff. Si no hay una línea válida, incluye el hallazgo en el resumen con su ubicación.

Para una corrección local y completa, usa el bloque nativo `suggestion` con el texto que reemplaza todas las líneas seleccionadas. Cuando la corrección requiere cambios coordinados en varios archivos, explica la solución en el comentario. Si la publicación no está autorizada o disponible, entrega los comentarios preparados en la sesión. [Revisiones de PR en GitHub](https://docs.github.com/en/pull-requests/how-tos/review-pull-requests/reviewing-proposed-changes-in-a-pull-request)
