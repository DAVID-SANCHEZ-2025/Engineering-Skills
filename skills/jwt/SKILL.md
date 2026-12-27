---
name: jwt
description: Integra emisión y verificación de JWT con bibliotecas mantenidas, políticas por tipo de token y rotación de claves.
---

# JWT

Identifica el emisor, consumidor, propósito y biblioteca instalada. Define el perfil de validación de cada tipo de token antes de modificar el middleware. Usa application-security para autorización, sesiones, cookies y revocación.

- Usa la verificación de la biblioteca y una lista explícita de algoritmos admitidos. La decodificación por sí sola no autentica al usuario. Obtén las claves de una configuración confiable vinculada al emisor.
- Comprueba firma, emisor y audiencia. Para tokens de acceso exige caducidad y valida los límites temporales aplicables, incluido nbf cuando exista. Define una tolerancia de reloj acotada y comprueba el tipo de los datos antes de construir la identidad.
- Separa perfiles de acceso, renovación e identidad para evitar que un token válido para un propósito se acepte en otro. Evita datos sensibles en la carga y en los registros.
- Con rotación, comprueba coexistencia de claves y el comportamiento ante identificadores desconocidos. Mantén las operaciones criptográficas dentro de la biblioteca.

Usa claves y tokens de prueba aislados. Comprueba aceptación del perfil vigente y rechazo por expiración, destinatario incorrecto, firma inválida y propósito distinto.

## Referencias

- [RFC 8725](https://www.rfc-editor.org/rfc/rfc8725)
- [RFC 7519](https://www.rfc-editor.org/rfc/rfc7519)
