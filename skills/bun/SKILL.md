---
name: bun
description: Configura la ejecución, resolución de paquetes y scripts de Bun cuando cambian el runtime o la instalación reproducible.
---

# Bun

Compara bun --version, packageManager, scripts y versión de CI. Identifica por separado el gestor de paquetes y el runtime real de cada entrada. Conserva Node cuando un script o dependencia lo requiera.

- Ejecuta desde la raíz de la aplicación afectada. En un espacio de trabajo del editor con api/ y front-end/ independientes, mantén un lockfile y una instalación por repositorio. Usa filtros solo en workspaces de paquetes declarados.
- Para reproducir CI con un lockfile existente usa bun install --frozen-lockfile. Si falla, identifica la divergencia entre manifiesto, versión y lockfile antes de regenerarlo. Revisa cambios de scripts de instalación con dependency-audit.
- Distingue transpilación y comprobación de tipos. Ejecuta el chequeo TypeScript del proyecto además del build. Valida el destino de compilación y los módulos nativos si cambias de runtime.
- Comprueba el comando real de arranque y la salida del proceso en el entorno de destino. Usa engineering-quality para decidir qué pruebas ejecutar y engineering-delivery para la configuración de CI.

## Referencias

- [Instalación](https://bun.com/docs/pm/cli/install)
- [TypeScript](https://bun.com/docs/runtime/typescript)
