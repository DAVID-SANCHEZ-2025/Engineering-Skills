# Grafo del repositorio

Ejecuta el [generador Bun](../scripts/repository-graph.mjs) desde la raíz del repositorio que estás analizando. Usa la ruta del script relativa a la skill instalada, con ruta absoluta si está en el perfil personal.

```text
bun <ruta-del-script> update
bun <ruta-del-script> query src/agenda/service.ts 2
```

Si el usuario pide un grafo general, usa `update` para construir el índice y comunicar su cobertura. En planificación o revisión de un flujo concreto, usa `query` con el punto de entrada o el directorio para obtener dependencias y consumidores hasta la profundidad pedida. La consulta actualiza el índice. El valor predeterminado es un nivel y acepta hasta tres. Las consultas devuelven como máximo 25 rutas por dirección y 12 archivos raíz por módulo, con indicadores de truncamiento.

La caché local se guarda por ruta de checkout en la carpeta temporal del sistema. Al consultar se verifica el inventario y los metadatos de cada archivo, y solo se vuelven a leer los archivos JS/TS nuevos o cambiados. El índice contiene rutas, imports y huellas de metadatos, sin copiar el código. Usa Git para respetar exclusiones cuando esté disponible. En modo de filesystem aplica exclusiones comunes de carpetas ocultas, dependencias y compilación.

Interpreta las aristas como imports estáticos detectables en JavaScript y TypeScript, incluidos reexports, require e imports dinámicos con destino literal cuando el analizador los detecta. Resuelve rutas relativas y aliases simples de `compilerOptions.paths` de `tsconfig.json`. La salida agrupa imports externos y no resueltos. Revisa manualmente relaciones de rutas generadas, configuraciones extendidas, alias de bundler o workspaces que no resuelva, imports de solo tipo y vínculos por HTTP o datos. Comprueba en el código las rutas decisivas antes de cambiar una interfaz o una regla de negocio. Si faltan Bun o permisos de caché, continúa con la exploración dirigida. [Analizador de Bun](https://bun.com/docs/runtime/transpiler)
