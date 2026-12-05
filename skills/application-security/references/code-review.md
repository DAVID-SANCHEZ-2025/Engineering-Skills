# Revisión defensiva del código

- Delimita revisión de diff o de repositorio. Inventaría entradas, roles, límites de confianza y operaciones de alto impacto. Sigue el dato hasta su consumidor y comprueba los controles efectivos y rutas alternativas.
- Revisa reglas de negocio explícitas, cambios de estado, aislamiento entre organizaciones, idempotencia y carreras. Para operaciones de alto impacto, comprueba permisos y transiciones en distintas combinaciones de rol y estado. Para cambios de arquitectura, documenta activos, límites y supuestos.
- Usa el análisis estático existente, por ejemplo [CodeQL para JavaScript y TypeScript](https://docs.github.com/en/code-security/concepts/code-scanning/codeql/codeql-code-scanning). Considera cada alerta una hipótesis hasta validar contexto, alcance y mitigaciones. Registra si el escáner o sus reglas no cubren una ruta.
- Entrega hallazgos ordenados por impacto y probabilidad, con ubicación, evidencia, condiciones, corrección y verificación. Señala qué queda fuera de alcance y qué solo se inspeccionó manualmente.
