---
name: api-engineering
description: Diseña e implementa APIs REST y eventos Socket.IO en proyectos Hono o Express con TypeScript y Bun.
---

# API y tiempo real

Si el proyecto utiliza Zod para los contratos afectados, aplica la guía zod. Para llamadas salientes mediante Axios consulta axios. Comprueba las versiones del backend por separado.

Aplica backend-architecture si está disponible para ubicar rutas, servicios y operaciones por dominio. Conserva las convenciones y el framework detectados. Para rutas y middleware Hono consulta hono-integration o la guía oficial hono disponible. Para objetos S3 consulta aws-s3 y para validación de tokens JWT consulta jwt.

- Rastrea registro de ruta, middleware, esquema, servicio, acceso a datos y contrato de respuesta. Valida params, query y body en sus límites con el validador instalado y aplica autorización por operación y recurso. Conserva códigos, forma de errores y consumidores existentes.
- Define semántica de paginación y orden estable con desempate único. Documenta los cambios observables con OpenAPI si es el contrato de referencia. Para escrituras reintentables verifica la semántica de idempotencia y concurrencia.
- Mantén el HTTP en rutas y el caso de uso en servicios. Orquesta las escrituras relacionadas en el límite transaccional existente. Evalúa timeout y efectos externos antes de mantener abierta una transacción.
- En Socket.IO valida eventos entrantes, deriva rooms de permisos comprobados en servidor y revisa cada operación cuando pueda cambiar la autorización. Diseña reconexión, deduplicación y resincronización desde una fuente de verdad. Comprueba compatibilidad de runtime, adaptador y proxy antes de planear varias réplicas.
- Verifica por la entrada normal del servicio. Incluye casos de validación, autorización, contrato y errores relevantes. Usa el runner existente, incluido Bun cuando corresponda.
