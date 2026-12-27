# Convenciones y CI

Usa una rama de tarea basada en `dev` y abre el PR hacia `dev`. Las promociones a `staging` y `main` se hacen mediante PR separados.

## Ramas y plantillas

Al iniciar un repositorio vacío, sigue [github-workflow](../skills/github-workflow/SKILL.md). Con autorización publica main, crea y publica staging desde main y dev desde staging. Verifica las protecciones de cada rama y deja dev activa.

| Origen | Base | Plantilla que completa el agente |
| --- | --- | --- |
| Rama de tarea | dev | [Desarrollo](../.github/PULL_REQUEST_TEMPLATE/development.md) |
| dev | staging | [Validación](../.github/PULL_REQUEST_TEMPLATE/staging.md) |
| staging | main | [Producción](../.github/PULL_REQUEST_TEMPLATE/production.md) |

Antes de cada push de tarea, actualiza las referencias y aplica [el procedimiento de rebase](../skills/github-workflow/references/github-delivery.md) si falta parte de origin/dev. Las promociones se tramitan por PR separado sin rebase de ramas permanentes.

## Conventional Commits

Escribe cada mensaje con el formato `tipo(ámbito): descripción`. El ámbito es opcional. Commitlint aplica la configuración estándar de Conventional Commits con tipos como `feat`, `fix`, `docs`, `refactor`, `test`, `build`, `ci` y `chore`.

```text
feat(catalog): add category filters
fix(router): restore direct links
docs: document skill installation
ci: validate pull requests
```

Antes de abrir un PR de tarea, valida el rango local contra la referencia remota actualizada. Para un PR de promoción, cambia `origin/dev` por su rama base.

```powershell
bun run commitlint --from origin/dev --to HEAD --verbose
bun run build:pages
```

## Comprobaciones del PR

El [workflow de validación](../.github/workflows/pull-request.yml) se ejecuta para PR hacia `dev`, `staging` y `main`. Instala dependencias con el lockfile congelado, valida los commits del PR mediante sus SHA y ejecuta la compilación para GitHub Pages. Esa compilación genera el catálogo y los ZIP y verifica TypeScript.

El workflow de PR comprueba la entrega. Tras integrar en `main`, [GitHub Actions](../.github/workflows/pages.yml) publica el sitio automáticamente. Verifica que el despliegue corresponda al SHA integrado y comprueba el catálogo, una ruta directa y una descarga. Consulta el [README](../README.md#desarrollo-local) para repetir la publicación.

## Limpieza después de fusionar

Después de confirmar en GitHub que un PR hacia `dev` quedó fusionado, elimina su rama de trabajo en GitHub y en local. Comprueba que las ramas apuntan al último commit revisado del PR. Si alguna avanzó después de la revisión, conserva esa rama y revisa sus cambios antes de eliminarla.

Conserva las ramas permanentes `dev`, `staging` y `main`.
