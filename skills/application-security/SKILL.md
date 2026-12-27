---
name: application-security
description: Revisa vulnerabilidades de código y lógica, permisos, JWT, sesiones, aislamiento de datos y controles defensivos.
---

# Seguridad defensiva

Para una revisión de código, lee [procedimiento de revisión](references/code-review.md). Para avisos de paquetes y lockfiles, aplica dependency-audit cuando esté disponible.

- Rastrea quién puede ejecutar la operación, sobre qué recurso y a través de qué entrada. Verifica permiso, pertenencia y estado del recurso en el servidor, incluso para tareas en segundo plano y rutas de tiempo real.
- Para perfiles y verificación de tokens consulta jwt cuando esté disponible. Exige validación criptográfica y de destinatario antes de usar la identidad. Para sesiones evalúa revocación, rotación de refresh tokens, concurrencia y caducidad.
- Si hay cookies, revisa atributos, CORS con orígenes concretos y protección CSRF según los flujos del navegador. Revisa límites de tamaño, frecuencia y tiempos de espera donde el riesgo lo justifique.
- Inspecciona los límites de confianza para evitar interpolación de SQL, renderizado inseguro, solicitudes salientes a destinos no permitidos y exposición de secretos. Para S3 comprueba que cada operación respete el aislamiento del recurso y consulta aws-s3 para los detalles del acceso firmado.
- Reporta hallazgos con ubicación, impacto, precondiciones, evidencia de código y corrección. Verifica la mitigación con pruebas defensivas de permisos, rechazo y aislamiento en el proyecto autorizado.
