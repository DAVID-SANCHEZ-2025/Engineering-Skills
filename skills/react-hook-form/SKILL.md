---
name: react-hook-form
description: Construye formularios con React Hook Form, campos controlados, validación, errores de servidor y esquemas Zod.
---

# React Hook Form

Confirma la versión resuelta de `react-hook-form` en el proyecto, sus imports y el lockfile. Consulta la documentación oficial compatible antes de implementar. Respeta la arquitectura local y evita añadir o actualizar paquetes solo por activar esta guía.

Identifica el modelo de edición, valores iniciales, esquema y contrato de envío. Verifica la compatibilidad de @hookform/resolvers si se usa Zod.

- Usa register para controles nativos y Controller o useController para componentes controlados. Conecta valor, cambio, blur y ref al control real. Evita registrar dos veces el mismo campo.
- Define defaultValues coherentes con los controles. Para cargar otra entidad usa reset o el mecanismo reactivo compatible con la versión. Conserva cambios sin guardar ante refrescos en segundo plano según el comportamiento acordado.
- Con transformaciones distingue los valores de entrada del formulario de la salida validada. Usa el resolver instalado y evita convertir el mismo valor en dos capas. Limita las suscripciones con useWatch o useFormState cuando el formulario sea extenso.
- Envía mediante handleSubmit. Gestiona fallos de red, evita envíos duplicados y asocia errores del servidor con setError. Conserva valores, muestra errores accesibles y dirige el foco al campo pertinente.

Prueba edición, envío inválido, rechazo del servidor, doble envío y cambio de registro.

## Documentación oficial

- [useForm](https://react-hook-form.com/docs/useform)
- [Controller](https://react-hook-form.com/docs/usecontroller/controller)
