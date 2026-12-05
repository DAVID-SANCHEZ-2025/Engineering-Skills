# Análisis proactivo de ingeniería

Durante la planificación y antes de cerrar una implementación o revisión, recorre el flujo afectado y sus dependencias inmediatas. Busca oportunidades con un beneficio concreto y reúne evidencia proporcional al impacto. Extiende el análisis cuando el usuario pida una auditoría más amplia.

| Área | Señales que merece la pena comprobar |
| --- | --- |
| PostgreSQL y Drizzle | Índices faltantes o redundantes, unicidad que el modelo exige y el esquema no garantiza, consultas N+1, lecturas antes de escrituras, transacciones y contención. |
| Backend | Consultas y llamadas repetidas, esperas secuenciales independientes, concurrencia sin límite, reintentos y escrituras duplicadas. |
| Frontend | Renderizados evitables, estado con dos fuentes de verdad, solicitudes redundantes e invalidaciones demasiado amplias. |
| Arquitectura y mantenimiento | Acoplamiento entre módulos, responsabilidades duplicadas, abstracciones sin beneficio, complejidad y deuda que dificultan cambios reales. |
| Seguridad | Validación incompleta, vulnerabilidades observables, permisos por recurso e inconsistencias entre capas. |
| Rendimiento | Complejidad de algoritmos, memoria, trabajo repetido, latencia y operaciones cuyo costo aumenta con el volumen. |

Consulta la especialidad pertinente cuando una señal justifique profundizar. Usa código, esquema, trazas, planes de consulta, pruebas o mediciones existentes. Distingue entre un comportamiento observado, su efecto deducido y un beneficio medido. Por ejemplo, contar las consultas en un bucle sustenta una estimación de sentencias. Para atribuir una mejora de latencia, mide ambas alternativas con datos y carga representativos. Identifica como potenciales los beneficios que dependan de condiciones sin comprobar.

Por cada oportunidad que merezca comunicar, incluye **Hallazgo**, **Ubicación** (archivo, función y líneas), **Problema**, **Evidencia**, **Alternativa**, **Impacto esperado** (beneficio y costo), **Riesgos** (qué validar antes de aplicar) y **Recomendación** (qué harías y por qué). Indica si el beneficio es demostrado o potencial en la dimensión correspondiente. Agrupa causas repetidas y prioriza por impacto, confianza y esfuerzo. Si el cambio introduciría una regresión concreta, trátala como hallazgo de revisión. Presenta oportunidades independientes como propuestas para decidir alcance. Aplica correcciones que pertenezcan al alcance autorizado.
