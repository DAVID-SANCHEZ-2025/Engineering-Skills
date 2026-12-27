---
name: backend-architecture
description: Organiza rutas versionadas, servicios y persistencia por dominio en APIs Hono y reconoce estructuras Express existentes.
---

# Arquitectura backend

Aplica la [estructura de API](references/api-layout.md) para nuevos módulos Hono. En proyectos existentes sigue las reglas locales y el flujo equivalente. Limita migraciones a las solicitadas.

Antes de implementar identifica superficie, dominio y límite transaccional. Revisa el diff con api-engineering y, si hay persistencia, data-engineering. Comprueba nombres, sentido de los imports y separación entre transporte y acceso a datos. Indica archivo y corrección ante cada desviación.
