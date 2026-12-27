---
name: project-context
description: Indexa repositorios existentes y localiza dependencias, consumidores y convenciones antes de una tarea.
---

# Contexto y grafo

Desde la raíz real del checkout, revisa instrucciones, manifiestos, lockfiles y entradas de las aplicaciones. Ejecuta el [grafo incremental](references/repository-graph.md) al iniciar o retomar cada tarea. Usa update para una vista general o query si conoces la entrada, pues también actualiza el índice. Repite en el worktree activo y después de cambios estructurales.

Consulta primero un nivel del módulo afectado. Amplía solo para resolver una dependencia concreta. Contrasta los resultados con un flujo vecino y los contratos entre aplicaciones. Resume rutas clave, convenciones, consumidores, pruebas y límites de cobertura para engineering-orchestrator. Guarda en el plan solo esas conclusiones. Si el analizador falla o el lenguaje queda fuera de cobertura, informa la limitación y rastrea las entradas manualmente.
