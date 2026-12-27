---
name: postgresql
description: Analiza planes SQL, índices, bloqueos, aislamiento y concurrencia específicos de PostgreSQL.
---

# PostgreSQL

Confirma versión del servidor, esquema, estadísticas y forma de consulta. Usa data-engineering para las invariantes y la estrategia de migración. Si está disponible, consulta la guía de PostgreSQL de Supabase para el tema relevante.

- Empieza con EXPLAIN y parámetros representativos. EXPLAIN ANALYZE ejecuta la sentencia. Reserva mediciones con efectos para una base de prueba aislada y autorizada.
- Contrasta estimaciones y filas reales, bucles, filtros y ordenamientos. Antes de agregar un índice revisa los existentes, selectividad, patrón de acceso y coste en escritura. Un recorrido secuencial puede ser adecuado para conjuntos pequeños.
- En concurrencia, identifica nivel de aislamiento, duración y orden de adquisición de locks. Para fallos de serialización evalúa reintentos acotados de la transacción completa y evita repetir efectos externos.
- Para DDL estima el bloqueo, revisa si la operación admite el bloque transaccional del ejecutor y define cómo comprobar su finalización.

Verifica equivalencia de resultados y rendimiento con el mismo conjunto de datos. Distingue hipótesis de mediciones reales.

## Referencias

- [EXPLAIN](https://www.postgresql.org/docs/current/using-explain.html)
- [Aislamiento de transacciones](https://www.postgresql.org/docs/current/transaction-iso.html)
