---
name: project-initialization
description: Crea frontend o backend independientes. Para ambos, prepara dos repositorios en un espacio de trabajo de VS Code y valida su integración.
---

# Inicio de proyectos

1. Coordina la selección con engineering-orchestrator. Pregunta «¿Necesitas frontend, backend o ambos?» si falta esa decisión. Verifica destino, gestor y restricciones. Si hay código de aplicación, usa project-context y delimita la incorporación antes de escribir.
2. Para una sola aplicación usa la raíz indicada. Cuando se pidan ambas, aplica por defecto el espacio de trabajo independiente descrito abajo. Respeta otra distribución solo si se solicita explícitamente.
3. Aplica frontend-architecture y frontend-engineering para React, backend-architecture y api-engineering para Hono. Si falta la guía correspondiente, usa la estructura indicada por el usuario o recupera la guía antes de fijar un estándar propio.
4. Aplica github-workflow y engineering-delivery para inicializar Git en main, configurar Biome cuando corresponda, Conventional Commits, CI y las tres plantillas de PR antes del primer commit. Genera una base ejecutable con manifiesto, lockfile, TypeScript, scripts de desarrollo, formato, lint, tipos y compilación, exclusiones y configuración de ejemplo sin secretos. Implementa una ruta inicial accesible en web y GET /health en API según corresponda. Si hay ambas, conecta la vista al endpoint mediante URL configurable y comprueba éxito y error. Añade persistencia con data-engineering solo cuando se requiera.
5. Instala dependencias, arranca y prueba cada entrada, ejecuta los controles y detén los procesos de prueba. Documenta comandos, variables, estructura y cómo añadir un dominio.
6. Con las autorizaciones correspondientes, sigue github-workflow para crear el commit inicial, conectar o crear el remoto y publicar primero main, luego staging desde main y dev desde staging. Verifica las protecciones y deja dev activa. Si falta la guía, conserva la base local y comprueba el procedimiento del repositorio antes de publicar.
7. Actualiza project-context en la rama activa. Informa del estado local, las ramas verificadas en GitHub y los permisos o controles pendientes. Deja las funcionalidades de negocio para task-planning.

## Pruebas en proyectos nuevos

- Aplica la estrategia por etapas de engineering-quality. Incluye Biome, comprobación de tipos y compilación en la verificación local y de PR. Ejecuta también las pruebas existentes. Añade comandos de prueba a CI solo cuando tengan casos que ejecutar.
- En frontend comprueba la vista inicial y los estados de conexión aplicables. Deja Vitest, React Testing Library y MSW para necesidades concretas.
- En backend con Bun utiliza `bun:test` cuando haya lógica crítica. Para una base que solo exponga GET /health basta comprobar su estado HTTP y respuesta al arrancar.
- Deja Playwright y la carpeta independiente `e2e/` para cuando se solicite automatizar flujos tras el despliegue en staging. Conserva las suites de proyectos existentes.

## Frontend y backend juntos

Usa el nombre de la carpeta elegida para el archivo de VS Code. Por ejemplo, para un proyecto llamado tienda crea exactamente estas entradas en la raíz nueva.

```text
tienda/
  tienda.code-workspace
  api/
  front-end/
```

El archivo de espacio de trabajo abre las dos carpetas mediante rutas relativas.

```json
{
  "folders": [
    { "path": "api" },
    { "path": "front-end" }
  ]
}
```

- La carpeta contenedora solo agrupa las aplicaciones en el editor. Evita inicializar Git o un gestor de paquetes allí. No crees workspaces de paquetes, carpetas de código común ni dependencias cruzadas.
- Ejecuta los pasos 3 a 7 por separado en cada raíz. Cada aplicación mantiene su propio .git, .github, README, package.json, lockfile, node_modules, configuración, variables, pruebas y salida de compilación. Usa remotos, ramas, PR y grafos independientes.
- Conecta los proyectos por HTTP con URL y origen configurables. Comprueba que cada uno instala, prueba, compila y arranca desde su propia carpeta. Verifica que el frontend maneje la API desconectada y luego prueba la integración con ambos procesos activos.
- Entrega la ruta del archivo .code-workspace y los comandos para iniciar cada aplicación en su propia terminal. Si el destino ya contiene un proyecto, conserva la estructura salvo que se pida migrarla.
