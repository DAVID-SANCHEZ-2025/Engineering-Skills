# Referencia de frontend administrativo

La referencia usa React, TypeScript, Vite, pnpm, Biome, TanStack Router/Query/Table, Axios, Zustand, React Hook Form, Zod, date-fns, Tailwind 4, shadcn/ui y Socket.IO cliente. Considera el sistema de diseño que el equipo ya mantiene.

```text
src/
  main.tsx
  routes/
  features/<dominio>/
    components/
    services/
    queries/
    schemas/
    hooks/
    stores/
  components/ui/
  config/
  styles/
```

Crea las carpetas útiles para cada dominio. Las rutas gestionan navegación y composición. Los servicios hablan HTTP, las queries describen caché y los componentes presentan el estado. Mantén configuración de bibliotecas en los adaptadores existentes y funciones puras junto a su dominio.

Revisa package.json, los flujos vecinos y la documentación de arquitectura, datos y rutas. Si el índice documental menciona una librería de validación distinta al código, confirma la implementación vigente. Verifica con los scripts de estilo y build del repositorio.
