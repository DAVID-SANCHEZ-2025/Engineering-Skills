---
name: engineering-orchestrator
description: Selecciona guías de ingeniería según el stack y el alcance e identifica oportunidades verificables de mejora en los flujos afectados.
---

# Orquestación de ingeniería

Identifica el resultado solicitado y el repositorio objetivo. Lee sus instrucciones, manifiestos, lockfiles, scripts y un flujo existente equivalente. Usa la versión instalada y preserva los contratos vigentes. Si el entorno no seleccionó una especialidad, lee su `SKILL.md` directamente.

Si el usuario pide un grafo o el cambio cruza módulos de un repositorio existente, consulta el [grafo del repositorio](references/repository-graph.md) antes de ampliar la búsqueda. Usa su salida acotada para decidir qué archivos leer.

| Cambio | Especialidad |
| --- | --- |
| Tarea completa con plan aprobado, desarrollo, PR y merge confirmado | `task-delivery-workflow` |
| Wireframe, diseño visual, maquetación, responsive o accesibilidad de una interfaz | `ui-ux-design` |
| Componentes React, rutas, estado, formularios, fechas o datos del cliente | `frontend-engineering` |
| Endpoint REST, caso de uso o eventos Socket.IO | `api-engineering` |
| SQL, persistencia, migraciones o transacciones | `data-engineering` |
| Identidad, permisos o revisión defensiva | `application-security` |
| Diseño transversal, rendimiento, revisión de PR o código, o pruebas | `engineering-quality` |
| Contenedores, CI, Git o documentación operativa | `engineering-delivery` |
| Lockfile, aviso de seguridad o actualización de dependencias | `dependency-audit` |

Aplica las filas pertinentes. Para un cambio transversal, sigue el flujo desde el consumidor hasta la persistencia y comprueba el contrato entre capas. Para cambios acotados, usa el flujo equivalente más cercano y las comprobaciones que cubran lo modificado.

En el plan y la revisión, aplica el [análisis proactivo de ingeniería](references/proactive-analysis.md) a los flujos pertinentes. Informa oportunidades con evidencia y distingue el beneficio demostrado del potencial. Mantén los cambios adicionales sujetos al alcance aprobado.

Si una instalación individual solo incluye este orquestador, aplica las convenciones del proyecto para las guías que falten y menciona su nombre cuando ayude a completar el trabajo.

Consulta el catálogo del proyecto si buscas una especialidad oficial. Si existe una skill oficial ya disponible y coincide con el stack y la tarea, usa su guía específica junto con las convenciones locales. No conviertas la selección en instalación de herramientas.
