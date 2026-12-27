---
name: hono-integration
description: Implementa adaptadores HTTP de Hono, composición de routers, contexto tipado, middleware y manejo de errores.
---

# Hono

Confirma la versión de Hono, el adaptador de ejecución y el punto de montaje. Si está disponible la skill oficial hono, úsala para las firmas y ejemplos de la versión instalada. Esta guía se ocupa de la integración con la arquitectura del proyecto.

- Usa api-engineering para el contrato y backend-architecture para la ubicación. Compón la aplicación por separado del arranque para poder llamar a app.request sin abrir un puerto.
- Recorre los prefijos y el orden de registro. Registra las rutas hijas antes de montar el router. Verifica que el middleware cubra las superficies previstas sin bloquear inadvertidamente las públicas.
- Tipifica las variables del contexto por petición y comprueba quién las establece. En middleware que continúa la cadena espera next() y conserva la respuesta posterior. Si rechazas la operación, devuelve la respuesta de inmediato.
- Mantén la conversión de errores en el límite HTTP. Comprueba las respuestas de notFound y onError y evita exponer excepciones internas. Reutiliza el validador del proyecto.

Verifica con app.request el método y la ruta completos, el caso autorizado, el rechazo y una ruta inexistente.

## Referencias

- [Skills oficiales de Hono](https://hono.dev/docs/agents)
- [Middleware](https://hono.dev/docs/guides/middleware)
