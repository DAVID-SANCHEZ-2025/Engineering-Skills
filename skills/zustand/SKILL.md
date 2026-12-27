---
name: zustand
description: Gestiona estado compartido del cliente con Zustand, selectores estables, persistencia y limpieza de sesión.
---

# Zustand

Confirma la versión resuelta de `zustand` en el proyecto, sus imports y el lockfile. Consulta la documentación oficial compatible antes de implementar. Respeta la arquitectura local y evita añadir o actualizar paquetes solo por activar esta guía.

Identifica qué consumidores necesitan compartir el estado. Conserva el estado efímero en React, filtros navegables en la URL y respuestas remotas en su caché. Usa stores/ del dominio para estado cliente transversal.

- Agrupa acciones e invariantes con los datos. set combina solo el primer nivel. Actualiza objetos anidados de forma inmutable y usa el estado previo cuando la transición dependa de él.
- Selecciona campos concretos. En v5 evita devolver objetos, arrays o funciones nuevos en cada lectura sin estabilizarlos. Si agrupas campos y basta igualdad superficial, comprueba la exportación de useShallow en la versión instalada.
- Para persistencia, limita campos con partialize y decide versión, migración e hidratación. Excluye credenciales y estado temporal. Limpia el ámbito de sesión sin borrar preferencias independientes.
- En SSR aísla el estado por solicitud y verifica la coincidencia de la primera vista con el contenido del servidor.

Comprueba actualización de un campo no seleccionado, restauración de datos antiguos, reinicio y cambio de usuario.

## Documentación oficial

- [Migración a v5](https://zustand.docs.pmnd.rs/reference/migrations/migrating-to-v5)
- [Actualización inmutable](https://zustand.docs.pmnd.rs/guides/immutable-state-and-merging)
