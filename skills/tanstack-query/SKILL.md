---
name: tanstack-query
description: Caché, consultas, mutaciones e invalidación de datos remotos con TanStack Query para React.
---

# TanStack Query

Confirma la versión resuelta de `@tanstack/react-query` en el proyecto, sus imports y el lockfile. Consulta la documentación oficial compatible antes de implementar. Respeta la arquitectura local y evita añadir o actualizar paquetes solo por activar esta guía. Busca las skills oficiales instaladas en `node_modules/@tanstack/react-query/skills/` y `node_modules/@tanstack/query-core/skills/` o mediante [TanStack Intent](https://tanstack.com/intent/latest/docs/overview) si está disponible. Lee solo el SKILL.md pertinente y sus prerrequisitos. Si faltan, usa la documentación de la versión instalada.

Lee el servicio HTTP, las opciones de consulta y sus consumidores antes de cambiar la caché. En v5 usa la API de objeto y gcTime. Al mantener v4 comprueba sus firmas y cacheTime.

- Define en queries/ una clave serializable por recurso con los valores que cambian la respuesta, como organización, filtros, orden y página. Evita secretos en claves. Separa las claves de listas normales e infinitas.
- Centraliza queryOptions cuando esté disponible. Reutiliza las opciones en el loader y la vista con el mismo QueryClient. El servicio consume la señal de cancelación y rechaza respuestas fallidas. Mantén datos remotos en Query, fuera de Zustand.
- Ajusta staleTime según la vigencia real. Distingue la caducidad de la eliminación de consultas inactivas. Revisa reintentos y recargas por foco antes de añadir peticiones manuales.
- Tras una mutación, actualiza el detalle con datos confirmados o invalida las claves afectadas. Si hay optimismo, cancela lecturas que puedan sobrescribirlo, conserva el estado anterior y restaura solo el cambio fallido ante escrituras concurrentes.

Comprueba caché fría y caliente, navegación rápida entre filtros, mutación fallida y cambio de sesión. Verifica que no se muestren datos del ámbito anterior.

## Documentación oficial

- [Claves](https://tanstack.com/query/latest/docs/framework/react/guides/query-keys)
- [Valores predeterminados](https://tanstack.com/query/latest/docs/framework/react/guides/important-defaults)
