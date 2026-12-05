# Herramientas y cobertura

| Alcance | Opción |
| --- | --- |
| Bun | `bun audit` con bun.lock. Usa `bun audit --prod` cuando también importe la cobertura exclusiva de producción. [Bun](https://bun.sh/docs/pm/cli/audit) |
| pnpm | `pnpm audit --json` y `pnpm audit --prod` según el alcance. [pnpm](https://pnpm.io/cli/audit) |
| npm | `npm audit --json` con el lockfile del proyecto. Para producción, `npm audit --omit=dev`. [npm](https://docs.npmjs.com/cli/audit/) |
| Varios ecosistemas | OSV-Scanner con extractores compatibles con las versiones y formatos presentes. [OSV-Scanner](https://google.github.io/osv-scanner/usage/scan-source) |
| PR en GitHub | Dependency Review para cambios del grafo y Dependabot para alertas y actualizaciones según cobertura del ecosistema y configuración. [GitHub](https://docs.github.com/en/code-security/getting-started/github-security-features) |

Elige el auditor nativo o una herramienta ya aprobada. Comprueba el destino de las consultas y la política de privacidad antes de enviar metadatos de paquetes privados. Verifica autenticación y cobertura en registros privados.

Un resultado vacío solo cubre los avisos, el lockfile y los formatos analizados. Distingue hallazgos de fallos del servicio de avisos. Para CI, separa los avisos nuevos de la deuda conocida donde el proyecto lo permita y decide el umbral conforme a su política. Si distribuyes contenedores, cubre también las dependencias del sistema operativo en la imagen final con el escáner del proyecto.
