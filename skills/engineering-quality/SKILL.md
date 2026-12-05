---
name: engineering-quality
description: Revisa pull requests, diffs, arquitectura y pruebas. Prioriza regresiones de lógica, contratos y concurrencia con hallazgos verificables.
---

# Arquitectura, revisión y pruebas

Para revisar un PR o un diff, sigue el [procedimiento de revisión de PR](references/pr-review.md). Aplícalo al stack y a las convenciones que detectes en el repositorio.

En una entrega completa, aplica ese procedimiento también al diff local antes del commit y repítelo si el rebase cambia el código. Registra los flujos existentes afectados y la evidencia de regresión junto con los criterios de aceptación.

- Define qué contrato e invariante debe sobrevivir. Escoge el límite más pequeño que haga el cambio mantenible. Usa adaptadores para aislar integraciones, Strategy cuando existan reglas intercambiables y repositorios cuando exista un límite de persistencia útil.
- Evalúa tiempo, memoria y llamadas a DB o red con volúmenes esperados. Mide el cuello de botella antes de incorporar Redis, colas, caché o paralelismo. Si el cambio escala trabajo asíncrono, define capacidad, límites, manejo de duplicados y señales operativas.
- Usa inferencia TypeScript desde esquemas y contratos. Trata la entrada externa como unknown hasta validarla. Mantén las uniones discriminadas y los generics donde expresen invariantes reales.
- En revisión prioriza errores y regresiones verificables. Señala archivo y línea, impacto y condiciones de ocurrencia. Distingue evidencia directa de hipótesis que requieren ejecución.
- Usa el runner del proyecto. Elige Vitest o Bun para lógica y contratos según el stack, integración con PostgreSQL aislado para invariantes SQL y Playwright cuando el flujo depende del navegador. Prueba por el límite público, con los pocos dobles necesarios. Prioriza la regresión específica y los casos límite del cambio.
- Ejecuta scripts existentes de estilo, tipos, build y pruebas que apliquen. Registra resultados y los impedimentos concretos a la verificación.
