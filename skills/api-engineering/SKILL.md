---
name: api-engineering
description: Diseña e implementa APIs REST y eventos Socket.IO en proyectos Hono o Express con TypeScript y Bun.
---

# API y tiempo real

Lee [estructuras de API](references/api-layout.md) para definir una API nueva o ubicar cambios en una API existente. Conserva las convenciones y el framework detectados. Si la skill oficial de Hono está disponible, úsala para confirmar las APIs de la versión instalada. [Hono Skills](https://hono.dev/docs/agents)

- Rastrea registro de ruta, middleware, esquema, servicio, acceso a datos y contrato de respuesta. Valida params, query y body en sus límites con Zod y aplica autorización por operación y recurso. Conserva códigos, forma de errores y consumidores existentes.
- Define semántica de paginación y orden estable con desempate único. Documenta los cambios observables con OpenAPI si es el contrato de referencia. Para escrituras reintentables verifica la semántica de idempotencia y concurrencia.
- Mantén el HTTP en rutas y el caso de uso en servicios. Orquesta las escrituras relacionadas en el límite transaccional existente. Evalúa timeout y efectos externos antes de mantener abierta una transacción.
- En Socket.IO valida eventos entrantes, deriva rooms de permisos comprobados en servidor y revisa cada operación cuando pueda cambiar la autorización. Diseña reconexión, deduplicación y resincronización desde una fuente de verdad. Comprueba compatibilidad de runtime, adaptador y proxy antes de planear varias réplicas.
- Verifica por la entrada normal del servicio. Incluye casos de validación, autorización, contrato y errores relevantes. Usa el runner existente, incluido Bun cuando corresponda.
