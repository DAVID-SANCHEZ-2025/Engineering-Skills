type Branch = {
  label: string;
  action: string;
  exit?: boolean;
};

type Step = {
  skill?: string;
  title: string;
  detail?: string;
  branches?: Branch[];
};

export type Workflow = {
  start: string;
  steps: Step[];
  end: string;
};

export const workflows: Record<string, Workflow> = {
  "Proyecto desde cero": {
    start: "Quiero iniciar un proyecto",
    steps: [
      {
        skill: "engineering-orchestrator",
        title: "¿Ya hay una aplicación en la carpeta de destino?",
        branches: [
          { label: "Sí", action: "Sigue el flujo de proyecto existente y delimita qué vas a añadir.", exit: true },
          { label: "No", action: "Define la ubicación, el gestor de paquetes y las restricciones." },
        ],
      },
      {
        skill: "project-initialization",
        title: "¿Qué necesitas construir?",
        branches: [
          { label: "Frontend", action: "React en la raíz. Usa frontend-architecture y frontend-engineering." },
          { label: "Backend", action: "Hono en la raíz. Usa backend-architecture y api-engineering." },
          { label: "Ambos", action: "Crea api/ y front-end/ como repositorios independientes. Ábrelos juntos con el archivo .code-workspace del proyecto." },
        ],
      },
      {
        title: "Generar la base ejecutable",
        detail: "Configura TypeScript, dependencias, variables y scripts dentro de cada aplicación. Si hay dos, cada una tendrá su propio package.json, lockfile y node_modules. Conéctalas por HTTP.",
      },
      {
        skill: "github-workflow",
        title: "Preparar Git y la validación de PR",
        detail: "En cada repositorio nuevo inicializa main. Prepara .gitignore, Biome cuando corresponda, Conventional Commits, GitHub Actions y las plantillas de desarrollo, staging y producción.",
      },
      {
        title: "¿Funciona cada entrada?",
        detail: "Instala y arranca las aplicaciones. Comprueba la vista inicial o GET /health. Si hay ambas, prueba éxito y error de conexión. Ejecuta Biome, TypeScript y compilación. Reserva Playwright para staging.",
        branches: [
          { label: "No", action: "Corrige la configuración o el código y repite las pruebas.", exit: true },
          { label: "Sí", action: "Detén los procesos de prueba y documenta comandos, variables y estructura." },
        ],
      },
      {
        skill: "github-workflow",
        title: "¿Autorizas el commit inicial y la publicación?",
        detail: "Revisa los archivos y excluye secretos. Confirma propietario, nombre y visibilidad del repositorio.",
        branches: [
          { label: "Solo local", action: "Crea el commit solo si está autorizado. Genera el grafo local y deja la publicación pendiente.", exit: true },
          { label: "Sí", action: "Crea el commit inicial en main. Crea o conecta origin y verifica que esté vacío. Si tiene historial, revisa las diferencias antes de continuar." },
        ],
      },
      {
        title: "Publicar main",
        detail: "git push -u origin main",
      },
      {
        title: "Crear staging desde main y publicarla",
        detail: "git switch -c staging main → git push -u origin staging",
      },
      {
        title: "Crear dev desde staging y publicarla",
        detail: "git switch -c dev staging → git push -u origin dev",
      },
      {
        title: "Verificar ramas y protecciones",
        detail: "Confirma los SHA y las ramas de seguimiento. Con permiso configura PR obligatorios, controles de CI y restricciones de borrado y push forzado. Informa de cualquier protección pendiente.",
      },
      {
        skill: "project-context",
        title: "Indexar el proyecto desde dev",
        detail: "Deja dev activa, genera el grafo y documenta cómo añadir un dominio.",
      },
    ],
    end: "Base verificada · Continúa con Crear una tarea",
  },
  "Proyecto existente": {
    start: "Quiero trabajar en un repositorio existente",
    steps: [
      {
        skill: "engineering-orchestrator",
        title: "Identificar el proyecto y el objetivo",
        detail: "Confirma raíz, rama y cambios locales. Revisa remoto, main, staging, dev, plantillas y CI sin alterar el historial. Lee las instrucciones, los manifiestos y los archivos de bloqueo.",
      },
      {
        skill: "project-context",
        title: "¿Conoces el punto de entrada?",
        branches: [
          { label: "Sí", action: "Usa query con la ruta y un nivel de profundidad. La consulta también actualiza el índice." },
          { label: "No", action: "Usa update para crear o actualizar el grafo. Ubica el módulo y consulta sus conexiones." },
        ],
      },
      {
        title: "¿El grafo cubre el flujo?",
        branches: [
          { label: "Parcial o sin grafo", action: "Indica la limitación. Rastrea a mano rutas, llamadas HTTP, datos e imports sin resolver." },
          { label: "Sí", action: "Revisa dependencias y consumidores directos. Amplía la consulta solo cuando haga falta." },
        ],
      },
      {
        title: "Contrastar el mapa con el código",
        detail: "Sigue un caso equivalente. Identifica arquitectura, convenciones, contratos, pruebas y riesgos. Conserva las decisiones locales y selecciona las especialidades necesarias.",
      },
      {
        title: "¿Qué quieres hacer con el análisis?",
        branches: [
          { label: "Solo explorar", action: "Recibe el mapa y sus límites. Termina sin modificar la aplicación.", exit: true },
          { label: "Nueva tarea", action: "Lleva las conclusiones relevantes a task-planning." },
          { label: "Retomar", action: "Recupera el Markdown y verifica rama, permisos, PR y etapa pendiente." },
        ],
      },
    ],
    end: "Continúa en la etapa correspondiente de Crear una tarea",
  },
  "Consultar tareas y estados": {
    start: "Quiero revisar el trabajo pendiente",
    steps: [
      {
        skill: "task-manager",
        title: "¿Dónde están registradas las tareas?",
        branches: [
          { label: "Local", action: "Lista los planes e historiales del directorio Git común." },
          { label: "GitHub", action: "Consulta Issues y compáralos con los registros locales. Si hay acceso, revisa el tablero de Projects." },
        ],
      },
      {
        title: "Revisar estado y próxima acción",
        detail: "Agrupa por repositorio y estado. Contrasta los criterios, bloqueos, rama, SHA y PR de la tarea elegida. Señala diferencias antes de sincronizar.",
      },
    ],
    end: "Consulta el historial o retoma la etapa pendiente",
  },
  "Crear una tarea": {
    start: "Tengo una solicitud o un plan pendiente",
    steps: [
      {
        skill: "engineering-orchestrator",
        title: "¿Existe un plan para esta tarea?",
        detail: "Actualiza el grafo con project-context y selecciona las especialidades del cambio. Repite al reanudar o cambiar de worktree.",
        branches: [
          { label: "No", action: "Usa task-planning. Aclara el alcance y guarda criterios, archivos, riesgos y pruebas en Markdown. Comparte la ruta." },
          { label: "Sí", action: "Identifica el registro correcto, contrástalo con Git y retoma la etapa pendiente conservando las aprobaciones vigentes." },
        ],
      },
      {
        skill: "task-development",
        title: "¿Apruebas la versión actual del plan?",
        branches: [
          { label: "Pendiente o con cambios", action: "Actualiza el plan si corresponde y espera aprobación antes de crear la rama.", exit: true },
          { label: "Sí", action: "Actualiza dev desde el remoto. Si falta, acuerda la base. Crea una rama aislada o reutiliza la registrada." },
        ],
      },
      {
        title: "Implementar y comprobar el cambio",
        detail: "Aplica las guías de arquitectura y las especialidades elegidas. Prueba los criterios y registra la rama, el SHA y los resultados en el Markdown.",
      },
      {
        title: "¿Quieres ajustes?",
        branches: [
          { label: "Sí", action: "Vuelve a implementar y probar. Si cambia el alcance, revisa primero la aprobación del plan.", exit: true },
          { label: "No", action: "Marca la tarea lista para entrega. Continúa cuando solicites la entrega." },
        ],
      },
      {
        skill: "task-delivery",
        title: "¿Pasa la revisión previa?",
        detail: "Ejecuta formato, lint, tipos, pruebas y compilación. Usa engineering-quality y las guías pertinentes. Solicita otro modelo si está disponible y autorizado. Si falta, informa y repite la revisión local. Si era obligatorio, pausa la publicación.",
        branches: [
          { label: "No", action: "Corrige los hallazgos y repite controles y revisión. Registra los bloqueos.", exit: true },
          { label: "Sí", action: "Presenta evidencias y confirma los permisos de entrega." },
        ],
      },
      {
        title: "¿Qué autorizaste?",
        branches: [
          { label: "Sin commit", action: "Espera autorización o vuelve a desarrollo si hay ajustes.", exit: true },
          { label: "Solo commit", action: "Documenta y crea commits atómicos con Conventional Commits. Espera permiso para publicar.", exit: true },
          { label: "Commit y PR", action: "Completa los commits pendientes y verifica que la rama de tarea esté limpia." },
        ],
      },
      {
        skill: "github-workflow",
        title: "¿Faltan cambios de origin/dev en la rama de tarea?",
        detail: "Antes de cada push, ejecuta git fetch origin y comprueba los SHA locales y remotos. Las ramas permanentes se mantienen sin rebase.",
        branches: [
          { label: "Sí", action: "Ejecuta git rebase origin/dev en la rama de tarea. Resuelve conflictos con git add y git rebase --continue. Si hay dudas, pausa. Revisa el diff final y repite las pruebas." },
          { label: "No", action: "Conserva el historial y verifica el diff contra la base actual." },
        ],
      },
      {
        title: "¿El push requiere reescribir la rama publicada?",
        branches: [
          { label: "No", action: "Publica la rama de tarea con un push normal." },
          { label: "Sí", action: "Solo en una rama exclusiva y con autorización expresa, usa --force-with-lease con el SHA remoto esperado. Si cambió, detente y revisa los commits remotos." },
        ],
      },
      {
        title: "¿Pasan CI y la revisión del PR?",
        detail: "Completa development.md y abre o actualiza un único PR hacia dev. Registra el enlace, el SHA y los controles. Si necesitas actualizar la base, vuelve al paso de sincronización.",
        branches: [
          { label: "No o pendientes", action: "Espera los controles pendientes o corrige los fallos en la misma rama. Revisa el nuevo SHA y repite CI.", exit: true },
          { label: "Sí", action: "Entrega el PR y comprueba si se solicitó la fusión." },
        ],
      },
      {
        title: "¿Confirmas la fusión de este PR y SHA?",
        branches: [
          { label: "No", action: "Deja el PR abierto y conserva el registro para retomarlo.", exit: true },
          { label: "Sí", action: "Verifica base, permisos y controles. Si cambia el SHA, repite la revisión y pide nueva confirmación. Fusiona y verifica el resultado." },
        ],
      },
    ],
    end: "Verifica la fusión en dev y la documentación. Marca la tarea completada y conserva el historial con task-manager.",
  },
};
