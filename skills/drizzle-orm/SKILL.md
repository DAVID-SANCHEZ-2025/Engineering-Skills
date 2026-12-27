---
name: drizzle-orm
description: Gestiona esquemas tipados, consultas y migraciones de Drizzle ORM y Drizzle Kit según el dialecto instalado.
---

# Drizzle ORM

Identifica versiones de drizzle-orm y drizzle-kit, dialecto, controlador, archivos de configuración, esquema y directorio de salida. Si hay una guía oficial instalada comprueba que corresponde al dialecto y versión.

- Distingue el flujo basado en código del basado en introspección. Respeta la fuente de verdad existente. Examina el historial y evita introducir un segundo mecanismo de migración.
- En el flujo generate y migrate usa los scripts locales. generate calcula cambios del esquema y genera artefactos. Revisa SQL, metadatos y posibles renombres antes de aplicar migrate al destino autorizado. Versiona los artefactos que espera el ejecutor.
- Conserva las migraciones ya compartidas. Evita push en bases compartidas. Para validación usa una base desechable con datos previos y verifica tanto una instalación limpia como una actualización.
- En consultas utiliza el ejecutor transaccional recibido y verifica el SQL generado y sus parámetros sin registrar valores sensibles. Para restricciones y compatibilidad usa data-engineering. Para planes o locks de PostgreSQL consulta postgresql cuando afecten al cambio.

Confirma el estado de migraciones y el contrato de lectura y escritura tras el cambio.

## Referencias

- [Generación de migraciones](https://orm.drizzle.team/docs/drizzle-kit-generate)
- [Aplicación de migraciones](https://orm.drizzle.team/docs/drizzle-kit-migrate)
