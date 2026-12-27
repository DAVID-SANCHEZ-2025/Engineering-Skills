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
    types/
    constants/
    utils/
  db/
    schema/
    client.ts
    transaction.ts
  middlewares/
  lib/api/
```

La referencia usa Bun, Hono, Zod, Drizzle, postgres, Pino, jose y rutas montadas en /api/v1. El punto de entrada arranca el servidor, app.ts compone middleware y rutas, las rutas delimitan el transporte y las features contienen casos de uso. El contexto transaccional utiliza AsyncLocalStorage. Cerca del dominio pueden vivir utilidades, tipos o constantes que tengan consumidores reales.

Para reforzar el diseño, usa migraciones revisables en entornos compartidos, añade pruebas HTTP de contratos prioritarios y documenta qué comprueba /health. Si se despliegan réplicas, comprueba que rate limits y revocación cumplen sus garantías entre instancias. Distingue health de readiness y construye el registro de build sin importar claves privadas. Adopta separaciones adicionales cuando haya un límite de negocio o de dependencias que las justifique.

## Convenciones para dominios nuevos

Usa kebab-case con sufijo singular. Crea únicamente los directorios necesarios. Para POST /api/v1/citas sigue este recorrido desde src/ con una superficie pública de ejemplo.

1. routes/v1/public/citas.route.ts registra la operación, aplica middleware y valida con features/citas/schemas/crear-cita.schema.ts. La ruta convierte el resultado en HTTP.
2. features/citas/services/crear-cita.service.ts recibe datos validados e identidad, comprueba permisos del recurso y coordina la regla de negocio y la transacción. Mantén el contexto HTTP fuera del servicio.
3. features/citas/queries/disponibilidad.query.ts lee datos y features/citas/mutations/crear-cita.mutation.ts escribe mediante el contexto de base de datos. Protege la exclusión de reservas concurrentes en la base de datos. Las operaciones de datos no importan rutas ni servicios.
4. db/schema/ contiene definiciones persistentes. Mantén los esquemas de entrada en el dominio. Usa los sufijos .type.ts, .constant.ts y .util.ts en sus carpetas correspondientes y .middleware.ts para middleware. Reserva middlewares/ de la raíz para políticas transversales.

Expón operaciones entre dominios mediante servicios públicos. Evita importar consultas privadas de otro dominio. Comprueba el registro en app.ts, una entrada inválida, permisos y el resultado persistido.

## API existente con Express

En la referencia con Express, Bun, Drizzle y Zod, la entrada registra /api. Las áreas en src/apis/v1 se agrupan por dominio y módulo, con router.ts, controller/ y helpers/. Si el repositorio ya usa ApiResponse, ApiError o un helper transaccional, conserva su semántica y los filtros de borrado lógico aplicables. Evalúa por separado cualquier cambio de framework, estructura, contratos o distribución de claves.
