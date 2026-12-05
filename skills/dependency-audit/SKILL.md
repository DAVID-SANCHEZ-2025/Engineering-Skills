---
name: dependency-audit
description: Audita dependencias directas y transitivas, lockfiles y avisos de seguridad, y verifica actualizaciones correctivas.
---

# Auditoría de dependencias

Usa esta guía para una auditoría de dependencias, un cambio en el grafo, la evaluación de un aviso concreto o el diseño de controles para el pipeline. Lee [herramientas y cobertura](references/tools.md) antes de elegir el escáner.

1. Identifica la raíz, los workspaces, packageManager, el lockfile que CI usa y los registros permitidos. Revisa el diff de manifiestos, lockfiles, scripts de instalación, registros y overrides.
2. Ejecuta el auditor configurado o uno compatible con el lockfile real. Incluye dependencias transitivas y distingue producción, desarrollo y herramientas con acceso privilegiado. Registra la versión de la herramienta, el alcance y los fallos de red, permisos o cobertura.
3. Por aviso, confirma identificador, versión resuelta, ruta de dependencia y rango corregido. Evalúa exposición según dónde se instala y ejecuta. Deduplica identificadores equivalentes. Usa la severidad y la exposición para priorizar.
4. Si se pidió corregir, aplica la actualización compatible más acotada. Revisa el diff del lockfile, ejecuta instalación congelada y las verificaciones del proyecto. Repite el análisis y reporta los avisos que persisten. Para excepciones usa la política existente, con responsable, justificación y vencimiento.

Informa por cada alcance si se ejecutó, qué halló y qué quedó sin cubrir. Mantén la revisión del código en la skill de seguridad de aplicación.
