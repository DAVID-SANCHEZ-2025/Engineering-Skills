# Convenciones y CI

Usa una rama de tarea basada en `dev` y abre el PR hacia `dev`. Las promociones a `staging` y `main` se hacen mediante PR separados.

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

El workflow de PR comprueba la entrega. El procedimiento para publicar el sitio está en el [README del proyecto](../README.md#desarrollo-local).

## Limpieza después de fusionar

Después de confirmar en GitHub que un PR hacia `dev` quedó fusionado, elimina su rama de trabajo en GitHub y en local. Comprueba que las ramas apuntan al último commit revisado del PR. Si alguna avanzó después de la revisión, conserva esa rama y revisa sus cambios antes de eliminarla.

Conserva las ramas permanentes `dev`, `staging` y `main`.
