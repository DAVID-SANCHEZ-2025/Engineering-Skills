# Contexto de Engineering Skills

- **Objetivo.** Mantener diez guías reutilizables de ingeniería y ofrecerlas desde un catálogo público para Codex y Claude Code.
- **Fuentes.** `skills/` contiene las guías, referencias y scripts tomados de `proyecto-skill`. La aplicación sigue la organización por features del proyecto administrativo de referencia.
- **Arquitectura.** Vite, React y Tailwind generan un sitio estático. TanStack Router usa rutas por archivo con el historial del navegador y conserva los filtros activos en la URL. TanStack Query carga el catálogo generado, Zod valida su forma y Zustand guarda las favoritas en el navegador.
- **Distribución.** `bun run build` genera `dist/` con el sitio y 22 ZIP. Cada agente tiene un ZIP por skill y uno con el paquete completo.
- **GitHub Pages.** `bun run build:pages` prepara las rutas directas en `dist/` bajo la base `/Engineering-Skills/` y agrega un respaldo `404.html`.
- **Instalación y lectura.** El catálogo enlaza las descargas completas y la guía de instalación. La guía y cada ficha ofrecen comandos con Bun. Cada ficha muestra el manifiesto y permite desplegar los archivos de referencia. `bun run install:skills` instala desde la copia local.
- **Referencias.** La navegación incluye una página con las once guías externas del catálogo original y enlaces a sus fuentes oficiales.
- **Tema.** Un control en la navegación alterna entre claro y oscuro y guarda la preferencia en el navegador. El tema inicial es oscuro.
- **Componentes de interfaz.** Usa los componentes de shadcn/ui de `src/components/ui/` para controles y tarjetas. Los selectores de categoría y agente usan `Select` con Radix.
- **Verificación inicial.** Compilación, instalación congelada, auditoría de dependencias, contenido de los ZIP y prueba en Chrome a 320, 768 y 1440 px.
- **Entrega y grafo.** `bun run graph update` indexa el checkout. El manual indexa la documentación de uso, arquitectura y entrega. El workflow de PR valida Conventional Commits y ejecuta la compilación para GitHub Pages.
- **Estado de entrega.** Cambios locales en `dev`. La publicación del catálogo se realizará en una etapa posterior.
