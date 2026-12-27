---
name: tanstack-router
description: Implementa rutas tipadas, parámetros de búsqueda, loaders y navegación con TanStack Router para React.
---

# TanStack Router

Confirma la versión resuelta de `@tanstack/react-router` en el proyecto, sus imports y el lockfile. Consulta la documentación oficial compatible antes de implementar. Respeta la arquitectura local y evita añadir o actualizar paquetes solo por activar esta guía. Busca las skills oficiales instaladas en `node_modules/@tanstack/react-router/skills/` y `node_modules/@tanstack/router-core/skills/` o mediante [TanStack Intent](https://tanstack.com/intent/latest/docs/overview) si está disponible. Lee solo el SKILL.md pertinente y sus prerrequisitos. Si faltan, usa la documentación de la versión instalada.

Identifica si el árbol se define por archivos o código. Mantén el modo actual, la ruta base y las convenciones de layouts. En proyectos con generación automática modifica los archivos fuente y regenera el árbol con el comando del proyecto.

- Valida search con validateSearch en la ruta propietaria. Diferencia parámetros ausentes de inválidos y usa valores iniciales compatibles con enlaces existentes. Conserva filtros ajenos al navegar mediante actualizaciones funcionales.
- Usa Link para destinos navegables y navegación programática tras acciones. Mantén params y search tipados sin forzar conversiones. Decide si cada actualización crea historial o reemplaza la entrada actual.
- Declara en loaderDeps solo los valores de búsqueda que cambian la carga. Con TanStack Query comparte el QueryClient del contexto y la misma clave entre carga y vista. Elige si puedes mostrar datos en caché o necesitas esperar una lectura actualizada.
- Resuelve redirecciones de sesión antes de cargar datos privados. La API debe comprobar los permisos de cada operación.

Verifica enlaces directos, recarga, historial, parámetros inválidos, acceso restringido y estados pendiente, error y ruta inexistente.

## Documentación oficial

- [Carga de datos](https://tanstack.com/router/latest/docs/framework/react/guide/data-loading)
- [Skill oficial de React Router de TanStack](https://github.com/TanStack/router/blob/main/packages/react-router/skills/react-router/SKILL.md)
