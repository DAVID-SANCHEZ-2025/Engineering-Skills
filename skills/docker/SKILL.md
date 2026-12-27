---
name: docker
description: Diseña y verifica Dockerfiles, contextos de compilación, imágenes y servicios de Docker Compose.
---

# Docker

Identifica si el cambio es de imagen, composición o ejecución. Consulta las skills oficiales de Docker disponibles para ese caso. Coordina la publicación y CI con engineering-delivery. En proyectos con repositorios independientes usa contextos de build autosuficientes.

- Revisa .dockerignore, directorio de trabajo y archivos que requiere cada etapa. Copia manifiesto y lockfile antes del código cuando sea compatible con la instalación. Aísla compilación y runtime si permite excluir herramientas o fuentes innecesarias.
- Comprueba arquitectura de destino, dependencias nativas, usuario sin privilegios y permisos de escritura. Evita incluir credenciales en el contexto, argumentos, capas o registros. Usa secretos de build si se necesitan.
- En Compose distingue nombres de servicios de direcciones del host, puertos internos de publicados y orden de inicio de disponibilidad real. Ajusta health checks con herramientas presentes en la imagen y prueba la recuperación del servicio.
- Valida la configuración sin exponer variables sensibles, construye la imagen y comprueba arranque, respuesta y parada cuando el entorno lo permita. Aísla las pruebas y conserva volúmenes y contenedores ajenos.

Usar PostgreSQL local para una prueba no requiere rediseñar la infraestructura Docker.

## Referencias

- [Skills oficiales de Docker](https://docs.docker.com/ai/skills/)
- [Construcción de imágenes](https://docs.docker.com/build/building/best-practices/)
