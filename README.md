# Engineering Skills

Catálogo en español de treinta y tres skills de ingeniería para Codex y Claude Code. Cada skill incluye su manifiesto `SKILL.md` y las referencias que necesita.

## Flujo recomendado

Instala el paquete completo para que `engineering-orchestrator` coordine las especialidades. Para una base nueva selecciona `project-initialization`. En proyectos existentes `project-context` actualiza el grafo.

1. `task-planning` guarda un plan Markdown por tarea.
2. `task-development` confirma el plan, crea la rama desde `dev` y repite los ajustes solicitados.
3. `task-delivery` formatea, revisa y prepara commits y PR hacia `dev`.

Estas tres etapas sustituyen a `task-delivery-workflow`. El instalador conserva las carpetas anteriores. Si ya tenías esa guía, retírala de las skills activas al actualizar. Consulta [ejemplos y especialidades](docs/skills.md).

## Consultar tareas

En este repositorio usa `bun run tasks list` para ver tareas locales, `bun run tasks list --github` para incluir Issues y `bun run tasks show TASK-001` para consultar un plan. En otros proyectos usa el script de la [skill task-manager](skills/task-manager/SKILL.md) desde la raíz correspondiente. El historial privado permanece en el directorio Git común y no se distribuye al clonar.

## Desarrollo local

Requiere Bun 1.4.4. Ejecuta desde la raíz del repositorio.

```powershell
bun install --frozen-lockfile
bun run dev
```

Abre la dirección que muestra Vite. Usa `bun run build` para validar TypeScript y generar el sitio en `dist/`. En un servidor estático de propósito general, configura el respaldo a `index.html` para las rutas de la aplicación.

Para comprobar la compilación local, ejecuta `bun run build` y luego `bun run preview`. Abre la URL que muestra Vite.

Cada actualización de `main` activa [Publicar GitHub Pages](.github/workflows/pages.yml). GitHub Actions ejecuta `bun run build:pages` y publica `dist-pages/` en [Engineering Skills](https://david-sanchez-2025.github.io/Engineering-Skills/). La compilación usa la ruta base `/Engineering-Skills/` y genera un `index.html` por ruta pública y un respaldo `404.html`.

En Settings → Pages, selecciona GitHub Actions como origen. El entorno `github-pages` permite desplegar desde `main`. Para repetir una publicación, ejecuta el workflow manualmente desde esa rama.

## Catálogo web e instalación

Puedes buscar por nombre o tecnología, filtrar por categoría, guardar favoritas en el navegador y descargar un ZIP individual o el paquete completo. Extrae el ZIP en la raíz del proyecto donde quieras usar las skills. Conserva la estructura `.agents/skills/` para Codex o `.claude/skills/` para Claude Code.

Para instalar desde una copia del repositorio, ejecuta uno de estos comandos. Escribe el identificador de otra skill en lugar de `frontend-engineering` para instalarla de forma individual.

```powershell
bun run install:skills codex todas
bun run install:skills claude todas
bun run install:skills codex frontend-engineering
```

El instalador escribe en el perfil del agente y actualiza los archivos de las skills seleccionadas. Desde el sitio web, la guía ofrece el comando para instalar todas y cada ficha ofrece su comando individual y el contenido de `SKILL.md` y sus referencias.

Consulta el [manual y ejemplos](docs/README.md) para decidir qué skill usar.
El apartado **Referencias** del sitio reúne guías y documentos externos y enlaza la fuente oficial de cada una.

Para contribuir, consulta las [convenciones de commits y comprobaciones de PR](docs/entrega.md). El [mapa del repositorio](docs/mapa-del-repositorio.md) explica cómo generar y consultar el grafo local.

## Estructura

- `skills/` contiene las treinta y tres skills y sus archivos de distribución.
- `src/features/catalog/` contiene los componentes, esquemas, consultas y favoritos del catálogo.
- `src/routes/` define las rutas por archivo. `src/features/tanstack-router/` contiene la configuración del router y sus componentes compartidos.
- `src/components/ui/` contiene los componentes compartidos de shadcn/ui.
- `scripts/` prepara los datos públicos y los ZIP para los dos agentes.
