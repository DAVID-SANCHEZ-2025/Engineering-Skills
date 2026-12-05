# Mapa y contexto del repositorio

**Puedes crear un grafo del repositorio y reutilizarlo entre sesiones de la misma máquina.** El orquestador lo consulta cuando pides un grafo o el cambio cruza módulos. Para un ajuste puntual, sigue usando exploración dirigida desde el punto de entrada. [Orquestador](../skills/engineering-orchestrator/SKILL.md)

## Crear y consultar el grafo

En el repositorio del catálogo, ejecuta:

```powershell
bun run graph update
bun run graph query src/main.tsx 2
bun run graph query src/features/catalog 2
```

En otro proyecto, instala o actualiza `engineering-orchestrator` y pídele en el chat «Crea un grafo del repositorio y consúltalo al planificar el flujo de citas». Para ejecutarlo directamente, usa Bun con la ruta al script instalado y corre el comando **desde la raíz del proyecto objetivo**. Por ejemplo, en Windows con una instalación personal de Codex:

```powershell
$script = Join-Path $env:USERPROFILE '.agents/skills/engineering-orchestrator/scripts/repository-graph.mjs'
bun $script update
bun $script query src/agenda/service.ts 2
```

Para Claude Code, usa `.claude/skills/`. Sustituye la ruta de ejemplo por un archivo o directorio del proyecto. El número indica cuántos niveles seguir en ambas direcciones. La caché guarda relaciones y metadatos, y se vuelve a analizar el contenido de los archivos nuevos o modificados. Cada consulta muestra un grupo acotado de dependencias y consumidores para evitar cargar el grafo completo en el chat.

El generador cubre imports de JavaScript y TypeScript, reexports y aliases simples de `tsconfig.json`. Usa las instrucciones y el código para confirmar vínculos de negocio, contratos HTTP, tablas, imports dinámicos calculados y configuraciones que el índice no resuelva. [Cobertura del generador](../skills/engineering-orchestrator/references/repository-graph.md)

## Entradas de Engineering Skills

| Flujo | Punto de entrada |
| --- | --- |
| Inicio de React y navegación | `src/main.tsx` → `src/features/tanstack-router/lib/tanstack-router.lib.ts` → `src/routeTree.gen.ts` |
| Catálogo y datos públicos | `src/routes/index.tsx` → `src/features/catalog/components/catalog-page.tsx` → `src/features/catalog/queries/catalog.ts` |
| Generación de catálogo y ZIP | `scripts/generate-catalog.mjs` → `scripts/catalog.mjs` y `scripts/zip.mjs` |

## Qué leer según la tarea

| Situación | Contexto inicial de mayor valor |
| --- | --- |
| Ajuste local en una pantalla | Ruta, componente, estilos o tokens usados y pruebas del componente. |
| Cambio de extremo a extremo | Pantalla y cliente HTTP, contrato, ruta del servidor, servicio, consultas, esquema y pruebas del flujo. |
| Cambio transversal o incorporación a un repositorio grande | Índice existente y un mapa breve de dominios, entradas y dependencias relevantes. |
| Aviso de un paquete vulnerable | Manifiesto, lockfile y cadena de dependencias del paquete. |

El grafo de dependencias de paquetes sirve para rastrear versiones y avisos de seguridad. Un mapa de arquitectura muestra puntos de entrada y cómo se conectan los módulos. El registro temporal de una tarea guarda decisiones, evidencia y el siguiente paso para reanudar. Cada recurso responde a preguntas distintas.

## Cómo reutilizar un mapa

Si varios cambios necesitan repetir la misma exploración, pide un mapa pequeño con rutas a módulos, contratos y pruebas. Usa el índice de documentación existente como entrada. Si falta, puedes guardar un mapa autorizado en `docs/architecture/repository-map.md` y enlazarlo desde `docs/README.md`. Indica la rama o commit verificado cuando importe y actualiza solo las secciones afectadas por cambios de rutas, contratos o dependencias. Comprueba las rutas relevantes contra el código actual antes de basar una decisión en el mapa.

### Mensaje para copiar

> Antes de planificar, revisa el índice de documentación y localiza el flujo afectado. Si el mismo recorrido se va a reutilizar, propón un mapa breve con entradas, servicios, datos, consumidores y pruebas. Usa enlaces a archivos en vez de copiar su contenido. Confirma en el código los puntos importantes para esta tarea.

Un mapa útil puede reducir lecturas repetidas y el contexto que se carga en futuras tareas. El ahorro depende del tamaño, la precisión y la reutilización del mapa. En cambios pequeños, comenzar por el punto de entrada suele requerir menos exploración que construir un grafo completo.

[Volver al manual](README.md)
