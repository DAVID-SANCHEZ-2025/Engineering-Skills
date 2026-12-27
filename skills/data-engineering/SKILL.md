---
name: data-engineering
description: Diseña esquemas, consultas, transacciones y migraciones PostgreSQL con Drizzle.
---

# Datos y persistencia

Consulta postgresql para planes, índices y concurrencia del motor. Usa drizzle-orm para generación, revisión y ejecución de migraciones con Drizzle Kit. Selecciona únicamente las guías que apliquen al problema y dialecto reales.

- Lee schema, dialecto, configuración del acceso a datos, historial de migraciones y punto de ejecución. Modela invariantes con restricciones de base de datos cuando sean representables. Confirma alcance por organización, nulabilidad, unicidad, claves foráneas y borrado lógico.
- Usa parámetros, columnas necesarias y un orden estable. Para listas revisa N+1, cardinalidad y selectividad. Evalúa índices con el plan de ejecución y datos representativos en un entorno controlado. Recuerda que EXPLAIN ANALYZE ejecuta la sentencia.
- Al encontrar una lectura que solo decide entre insertar y actualizar, consulta [upsert por lote en PostgreSQL y Drizzle](references/batch-upsert.md) para evaluar unicidad, equivalencia y migración.
- En escrituras multi-tabla usa el executor transaccional del proyecto en cada consulta. Revisa rollback, concurrencia, restricciones e idempotencia. Mantén las transacciones cortas y decide cómo coordinar efectos externos cuando se requieran garantías.
- En entornos compartidos revisa SQL de migración y compatibilidad entre versiones. Para cambios incompatibles, planifica expandir, rellenar y contraer cuando exista despliegue escalonado. Evalúa locks, backfill, reversión o recuperación.
- Valida migraciones en una base desechable cuando haya acceso. Para pruebas locales con Docker prefiere una versión compatible con el servidor objetivo. Confirma el destino, usa variables de entorno, enlaza el puerto a loopback y evita reutilizar contenedores o volúmenes ajenos. Limita db:push a flujos locales donde el equipo lo use.
