---
name: tailwind-css
description: Implementa Tailwind CSS v4 con tema en CSS, tokens, variantes responsive y modo oscuro. Conserva proyectos v3 sin migrarlos implícitamente.
---

# Tailwind CSS

Confirma la versión resuelta de `tailwindcss` en el proyecto, sus imports y el lockfile. Consulta la documentación oficial compatible antes de implementar. Respeta la arquitectura local y evita añadir o actualizar paquetes solo por activar esta guía.

Identifica la hoja de entrada, el plugin de Vite o PostCSS, la detección de clases y el mecanismo de tema. Mantén la configuración de v3 si el proyecto la usa. En v4 comprueba @import "tailwindcss" y la integración activa antes de cambiar el pipeline.

- Reutiliza los tokens del sistema de diseño. Usa @theme para variables que deban generar utilidades. Si un token referencia una variable de tema que cambia por selector, evalúa @theme inline. Deja los valores CSS privados en su ámbito.
- Respeta el selector de tema existente. Si hay shadcn/ui, revisa components.json y la hoja de tokens antes de modificar componentes compartidos. Verifica contraste, foco y estados deshabilitados en ambos temas.
- Escribe clases completas detectables al compilar. Para variantes dinámicas usa mapas de clases completas. Registra con @source solo rutas adicionales necesarias que queden fuera de la detección automática en v4.
- Parte de la vista estrecha y añade variantes según el contenido. Revisa desbordamiento, textos largos, zoom y navegación por teclado.

Compila para producción y confirma que las utilidades se generen. En una migración explícita compara estilos de bordes, anillos y espaciado con la vista anterior.

## Documentación oficial

- [Variables del tema](https://tailwindcss.com/docs/theme)
- [Migración a v4](https://tailwindcss.com/docs/upgrade-guide)
