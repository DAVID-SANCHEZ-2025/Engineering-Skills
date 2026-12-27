# Revisiones y decisiones

## Revisión profunda antes de publicar

Aplica engineering-quality y su procedimiento de revisión al diff completo, con el mismo rigor que una revisión de PR. Inspecciona además los límites que toca la tarea con las skills disponibles, por ejemplo API, frontend, datos, seguridad defensiva o dependencias. Recorre desde las entradas reales del flujo hasta persistencia, efectos secundarios y consumidores. Usa una revisión fresca tras implementar, siguiendo el diff y el contexto relevante antes de sacar conclusiones.

Por cada criterio de aceptación, valida el caso nominal y las regresiones plausibles de flujos vecinos. Según el riesgo, incluye compatibilidad con datos previos, transacciones, reintentos, permisos, contratos, recuperación de errores y estados de interfaz. Ejecuta las comprobaciones del repositorio que cubran los cambios, con datos y servicios de prueba autorizados. Registra qué se ejecutó, resultados y límites. Corrige hallazgos confirmados dentro del plan y repite comprobaciones afectadas. Si queda una regresión o una verificación esencial bloqueada, explica evidencia y opciones antes de avanzar.

Después, presenta el resumen del cambio, los flujos verificados y las decisiones pendientes. Si aún falta autorización, ofrece **Pedir cambios** o **Autorizar commit y documentación**. Si ya es oportuno, ofrece como opción separada **Autorizar commit, documentación y publicación del PR**. En cada alternativa indica exactamente qué sucederá. Una respuesta que pida ajustes vuelve a implementación y revisión.

## Revisión del PR e iteración

Revisa el SHA remoto y el diff real con engineering-quality y cualquier guía adicional solicitada. Combina sus hallazgos con engineering-quality y los checks. Prioriza P0–P3 según el impacto y la probabilidad. Verifica que cada hallazgo siga vigente y que el cambio lo introduzca o agrave.

Propón opciones seleccionables. Para cada corrección incluye el resultado, el impacto para el usuario o sistema, las pruebas que se repetirán y la opción recomendada. Si todo está verificado, ofrece **Fusionar este PR** con su número y SHA o **Pedir cambios**. Si hay bloqueantes, ofrece correcciones concretas o dejar el PR abierto, con el motivo. Si hay riesgo residual, descríbelo con la evidencia necesaria para decidir.

Tras escoger una corrección, conserva el PR y la rama de trabajo. Aplica los cambios autorizados, actualiza la documentación si corresponde, repite la revisión previa y verifica los checks y la revisión externa del nuevo SHA. Cubre con nueva aprobación las operaciones remotas que la autorización anterior no incluya. Pide aprobación de merge para el nuevo SHA. Escribe en GitHub únicamente con autorización expresa.
