---
name: engineering-delivery
description: Mantiene Docker, GitHub Actions, dependencias, Git, Conventional Commits y documentación técnica.
---

# Entrega

Para el flujo completo usa engineering-orchestrator. La etapa de commits y PR corresponde a task-delivery.

- Usa packageManager y lockfile del repositorio. Conserva la instalación reproducible y valida compatibilidad de runtime y dependencias. Evalúa cambios transitivos, scripts de instalación y avisos cuando actualices dependencias.
- Para un cambio del grafo o un control de vulnerabilidades de paquetes, aplica dependency-audit cuando esté disponible. Registra cada control y su cobertura de forma independiente.
- Para problemas del runtime o resolución con Bun consulta bun. Para imágenes y Compose aplica docker. En CI comprueba que el artefacto probado coincida con el publicado y mantén las credenciales fuera del contexto y los registros.
- En GitHub Actions aplica permisos mínimos, selectores y concurrencia según el flujo. Protege secretos de código no confiable, evita ejecutar con privilegios datos provenientes de PR y valida la sintaxis localmente cuando haya herramientas. Preserva el caché asociado al lockfile.
- Revisa diff y estado antes de operaciones Git. Respeta cambios simultáneos. Si se pide un commit, usa la convención validada por el repositorio. Con Conventional Commits, usa el esquema `tipo(ámbito): descripción` y documenta cambios incompatibles conforme a commitlint. Mantén la publicación sujeta a la autorización correspondiente.
- Actualiza contratos, configuración o instrucciones operativas afectadas. Registra una decisión de arquitectura cuando sea costosa de revertir o introduzca una responsabilidad durable.
