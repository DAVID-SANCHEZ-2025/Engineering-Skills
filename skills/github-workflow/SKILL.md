---
name: github-workflow
description: Inicializa ramas y protecciones en GitHub, sincroniza ramas de tarea por rebase y selecciona la plantilla del PR según el destino.
---

# Flujo de GitHub

Aplica solo la operación solicitada. Distingue permisos para commits, creación del remoto, push, configuración y fusión. Reutiliza permisos vigentes. Comprueba el propietario, repositorio y rama antes de cada operación remota.

## Inicializar un proyecto

1. Desde project-initialization, comprueba la raíz Git y las referencias locales y remotas. Solo en una carpeta nueva fuera de otro repositorio usa `git init -b main`. Si ya hay historial, conserva sus ramas, inspecciona el remoto y acuerda cómo incorporar lo que falte. Nunca reemplaces un origen existente.
2. Prepara .gitignore, formato con Biome si es compatible, Conventional Commits y CI para PR hacia dev, staging y main con engineering-delivery. Adapta las tres plantillas de abajo en .github/PULL_REQUEST_TEMPLATE/ respetando los archivos existentes. Ejecuta los controles del proyecto. Revisa el índice y excluye secretos, dependencias y artefactos antes del commit inicial autorizado en main.
3. Con autorización, crea un repositorio vacío en la cuenta y con la visibilidad acordadas o conecta el existente como origin. Comprueba su URL y consulta las referencias. Si hay historial distinto o falla el acceso, conserva el estado local y resuelve la discrepancia antes del push.
4. Para publicar una base nueva autorizada, ejecuta en orden y verifica cada paso antes de continuar.

```sh
git push -u origin main
git switch -c staging main
git push -u origin staging
git switch -c dev staging
git push -u origin dev
```

5. Al reanudar, compara cada referencia con el SHA inicial y omite las operaciones completadas. Si una rama existe con otro SHA, detente y revisa la divergencia. Verifica las tres ramas con `git ls-remote --heads origin main staging dev`, sus upstreams y la rama activa dev. Para repositorios separados repite la verificación en cada uno.
6. Con permiso de administración, configura y verifica protecciones en las tres ramas permanentes. Exige PR y controles de CI disponibles, bloquea borrados y pushes forzados, y aplica las revisiones acordadas. Si faltan permisos, checks o soporte, informa qué queda pendiente. Sin autorización de publicación, entrega la base local y detalla los pasos pendientes.

## Tareas y promociones

Sigue la [sincronización y revisión de GitHub](references/github-delivery.md). Para cada PR comprueba origen y destino. Selecciona el archivo por la base del PR en .github/PULL_REQUEST_TEMPLATE/ y usa la referencia incluida si falta. Rellena el cuerpo con evidencia real y pásalo explícitamente al crear el PR, por ejemplo mediante `gh pr create --base dev --head <rama> --body-file <archivo>`. Conserva las aportaciones humanas al actualizar un PR existente.

| Origen | Destino | Plantilla |
| --- | --- | --- |
| Rama de tarea | dev | [development.md](references/development.md) |
| dev | staging | [staging.md](references/staging.md) |
| staging | main | [production.md](references/production.md) |

Cada promoción requiere una solicitud propia. Revisa el rango y las pruebas contra la base de destino. Si hay conflictos entre ramas permanentes, propone una rama temporal de integración y un PR de reconciliación. Nunca hagas rebase ni push forzado sobre main, staging o dev.
