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
- Conserva los controles y las suites existentes. Prueba el comportamiento público afectado y registra resultados, omisiones y bloqueos. Para invariantes SQL usa una base de datos de prueba aislada.

## Verificación por etapa

1. **Desarrollo local.** Ejecuta Biome, TypeScript y compilación según el stack. Verifica directamente el flujo cambiado. En backend con Bun usa `bun:test` para lógica crítica como permisos, cálculos y transacciones. En frontend añade pruebas específicas cuando una regresión o la complejidad lo justifique. Evita instalar Vitest, React Testing Library o MSW por defecto.
2. **PR hacia dev.** Repite en CI los controles disponibles y las pruebas aplicables. Revisa el diff con IA según task-delivery y verifica los hallazgos. Si cambia el código tras un rebase, repite los controles afectados.
3. **PR hacia staging.** Mantén los controles anteriores y revisa integración, compatibilidad de contratos, configuración y migraciones entre las versiones candidatas. Identifica qué flujos se comprobarán tras desplegar.
4. **Después del despliegue en staging.** Confirma la URL y la versión desplegada de cada aplicación. Ejecuta Playwright desde el proyecto independiente `e2e/` si existe. Usa datos de prueba y registra resultados por flujo y versión. Si falta la suite, verifica manualmente los escenarios prioritarios e indica qué quedó sin automatizar. Ante fallos, corrige la tarea y repite sobre el nuevo despliegue antes de recomendar la promoción.
5. **Producción.** Tras un despliegue autorizado, comprueba disponibilidad con lecturas sin efectos secundarios, como la página inicial y GET /health. Informa de fallos y sigue el plan de reversión acordado.

Cuando se solicite automatizar los recorridos E2E, crea `e2e/` junto a `api/` y `front-end/`, con repositorio, manifiesto, dependencias y configuración propios. Añádelo al archivo .code-workspace si existe. Configura el destino de staging por entorno y evita ejecutar la suite contra producción. En proyectos que ya tienen una suite, usa su ubicación y herramientas.
