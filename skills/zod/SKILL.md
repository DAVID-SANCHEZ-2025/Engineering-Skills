---
name: zod
description: Define contratos con Zod en frontend y backend, valida datos externos y distingue tipos de entrada y salida en v3 y v4.
---

# Zod

Confirma la versión resuelta de `zod` en el proyecto, sus imports y el lockfile. Consulta la documentación oficial compatible antes de implementar. Respeta la arquitectura local y evita añadir o actualizar paquetes solo por activar esta guía.

Comprueba el import efectivo además de la versión del paquete. Distingue zod, zod/v3, zod/v4 y las variantes Mini cuando existan. Mantén la API del proyecto. Para código nuevo en v4 comprueba formatos de nivel superior como z.email() y la opción error.

- Organiza esquemas por dominio en schemas/. Recibe datos externos como unknown y valida antes de usarlos. Valida también en el servidor aunque el formulario ya valide. En repositorios independientes comprueba el contrato con ejemplos equivalentes sin imports entre carpetas.
- Elige explícitamente qué hacer con propiedades desconocidas, campos ausentes, null y cadenas vacías. Evita coerciones que conviertan valores inválidos en entradas aceptables. Distingue creación y actualización parcial.
- Usa safeParse para errores esperados y parse cuando el límite gestione excepciones. Si hay transformaciones o validaciones asíncronas, usa la variante Async. Propaga el resultado validado, no el dato original.
- Deriva tipos con z.input y z.output si difieren. Convierte los issues en errores de campo conservando rutas e índices sin exponer valores sensibles.

Verifica valores límite, objetos anidados y compatibilidad de errores con el consumidor. En una migración revisa defaults, coerción y mensajes antes de sustituir APIs.

## Documentación oficial

- [Validación e inferencia](https://zod.dev/basics)
- [Migración a v4](https://zod.dev/v4/changelog)
