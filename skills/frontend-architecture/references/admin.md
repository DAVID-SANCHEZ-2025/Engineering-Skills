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
    types/
    constants/
    utils/
  components/ui/
  lib/
  config/
  styles/
```

Crea las carpetas útiles para cada dominio. Las rutas gestionan navegación y composición. Los servicios hablan HTTP, las queries describen caché y los componentes presentan el estado. Mantén configuración de bibliotecas en los adaptadores existentes y funciones puras junto a su dominio.

Revisa package.json, los flujos vecinos y la documentación de arquitectura, datos y rutas. Si el índice documental menciona una librería de validación distinta al código, confirma la implementación vigente. Verifica con los scripts de estilo y build del repositorio.

## Convenciones para dominios nuevos

Usa kebab-case y el sufijo singular de la responsabilidad. Mantén los nombres que exige el router y deja que genere routeTree.gen.ts. Crea solo carpetas con consumidores.

| Dentro de features/citas/ | Responsabilidad |
| --- | --- |
| components/listado-citas.component.tsx | Renderizar datos, carga, vacío y error |
| hooks/use-citas.hook.ts | Coordinar interacción reutilizable |
| queries/citas.query.ts | Definir claves, opciones e invalidación de TanStack Query |
| services/citas.service.ts | Ejecutar HTTP con el cliente configurado y validar la respuesta |
| schemas/cita.schema.ts | Validar datos externos con Zod |
| types/cita.type.ts | Declarar tipos que no se puedan inferir del esquema |
| stores/seleccion.store.ts | Compartir estado cliente entre vistas |
| constants/estados.constant.ts | Mantener constantes del dominio |
| utils/fecha-cita.util.ts | Transformar valores sin efectos secundarios |

La ruta compone la pantalla y valida filtros de URL. Puede precargar las mismas opciones de consulta que consume la vista. Los componentes usan hooks u opciones de consulta, las consultas usan servicios y los servicios ignoran React y el router. Mantén datos remotos en la caché de Query. Reserva components/ui para primitivas sin dependencias de negocio y lib para adaptadores reutilizados. Evita imports privados entre dominios y comprueba que compartir código no cree ciclos.
