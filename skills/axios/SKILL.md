---
name: axios
description: Configura clientes Axios, interceptores, cancelación y manejo de errores HTTP en servicios de aplicación.
---

# Axios

Confirma la versión resuelta de `axios` en el proyecto, sus imports y el lockfile. Consulta la documentación oficial compatible antes de implementar. Respeta la arquitectura local y evita añadir o actualizar paquetes solo por activar esta guía.

Localiza la instancia y sus consumidores. Mantén el cliente HTTP común en el adaptador existente y las operaciones de negocio en services/. Conserva fetch en proyectos que no necesitan Axios.

- Usa una instancia por origen o política de credenciales. Verifica baseURL, destinos absolutos, timeout y configuración por petición antes de añadir encabezados de sesión.
- Registra interceptores una sola vez. Si su vida depende de un componente, conserva su identificador y usa eject al desmontar. Propaga rechazos para que los consumidores distingan éxito y fallo.
- Pasa signal desde el consumidor cuando la versión admita AbortController. Distingue cancelación, timeout, falta de respuesta y error con respuesta. Verifica validateStatus antes de asumir que un código concreto rechaza la promesa.
- Evita reintentos duplicados entre Axios y Query. No repitas escrituras sin garantías de idempotencia. Si ya existe renovación de sesión, coordina solicitudes simultáneas y limita la repetición tras un fallo de autenticación.

Comprueba cancelación sin alerta espuria, error de validación, sesión caducada y ausencia de credenciales en destinos ajenos.

## Documentación oficial

- [Interceptores](https://axios-http.com/docs/interceptors)
- [Cancelación](https://axios-http.com/docs/cancellation)
