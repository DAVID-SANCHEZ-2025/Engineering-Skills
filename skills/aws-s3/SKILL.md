---
name: aws-s3
description: Implementa cargas, descargas y URLs prefirmadas de Amazon S3 con permisos por objeto y aislamiento entre clientes.
---

# Amazon S3

Identifica SDK, región, endpoint, bucket y operación. Usa el cliente ya configurado y credenciales temporales del entorno. Para proveedores compatibles verifica sus diferencias antes de asumir comportamiento de Amazon S3.

- Aplica application-security para autorizar al actor sobre el recurso. Deriva la clave en el servidor con el ámbito de la organización y un identificador de objeto. Decide explícitamente si se permite reemplazar un objeto existente.
- Mantén objetos privados por defecto y limita los permisos al prefijo y operación necesarios. Para acceso directo firma el método y la clave concretos durante el plazo mínimo útil. Evita registrar o compartir la URL completa.
- Considera que la URL puede reutilizarse mientras sea válida y que las credenciales pueden vencer antes. Si se requiere un único uso, diseña el control adicional en el flujo de aplicación.
- En cargas directas verifica tamaño, integridad y metadatos reales antes de publicar el archivo. Define recuperación ante cargas incompletas o fallo de la escritura en base de datos.

Prueba con recursos aislados el acceso autorizado, aislamiento de organizaciones, vencimiento y reintento. Evita modificar políticas de producción en una prueba.

## Referencias

- [URLs prefirmadas](https://docs.aws.amazon.com/AmazonS3/latest/userguide/using-presigned-url.html)
- [Prácticas de seguridad](https://docs.aws.amazon.com/AmazonS3/latest/userguide/security-best-practices.html)
