# Estructuras de API

## API modular con Hono

```text
src/
  index.ts
  app.ts
  env.ts
  routes/v1/<superficie>/
  features/<dominio>/
    schemas/
    services/
    queries/
    mutations/
  db/
    schema/
    client.ts
    transaction.ts
  middlewares/
  lib/api/
```

La referencia usa Bun, Hono, Zod, Drizzle, postgres, Pino, jose y rutas montadas en /api/v1. El punto de entrada arranca el servidor, app.ts compone middleware y rutas, las rutas delimitan el transporte y las features contienen casos de uso. El contexto transaccional utiliza AsyncLocalStorage. Cerca del dominio pueden vivir utilidades, tipos o constantes que tengan consumidores reales.

Para reforzar el diseño, usa migraciones revisables en entornos compartidos, añade pruebas HTTP de contratos prioritarios y documenta qué comprueba /health. Si se despliegan réplicas, comprueba que rate limits y revocación cumplen sus garantías entre instancias. Distingue health de readiness y construye el registro de build sin importar claves privadas. Adopta separaciones adicionales cuando haya un límite de negocio o de dependencias que las justifique.

## API existente con Express

En la referencia con Express, Bun, Drizzle y Zod, la entrada registra /api. Las áreas en src/apis/v1 se agrupan por dominio y módulo, con router.ts, controller/ y helpers/. Si el repositorio ya usa ApiResponse, ApiError o un helper transaccional, conserva su semántica y los filtros de borrado lógico aplicables. Evalúa por separado cualquier cambio de framework, estructura, contratos o distribución de claves.
