import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { workflows } from "../constants/workflows.constant";
import { catalogQuery } from "../queries/catalog";
import { Downloads } from "./downloads";
import { TerminalInstall } from "./terminal-install";
import { WorkflowDiagram } from "./workflow-diagram.component";

function WorkflowExample({ title, prompt }: { title: string; prompt: string }) {
  const [task, setTask] = useState("");
  const [status, setStatus] = useState("");
  const placeholder = "[Describe la tarea]";
  const isTask = prompt.includes(placeholder);
  const message = prompt.replace(placeholder, () => task.trim() || placeholder);

  async function copy() {
    try {
      await navigator.clipboard.writeText(message);
      setStatus("Mensaje copiado.");
    } catch {
      setStatus("Selecciona el mensaje y cópialo manualmente.");
    }
  }

  return (
    <section className="space-y-3 rounded-2xl border border-border bg-card p-4 sm:p-6">
      <h2 className="text-xl font-semibold">{title}</h2>
      {workflows[title] && <WorkflowDiagram flow={workflows[title]} title={title} />}
      {isTask && (
        <>
          <label className="block text-sm font-medium" htmlFor="task-description">
            ¿Qué quieres cambiar y qué resultado esperas?
          </label>
          <Textarea
            id="task-description"
            placeholder="Ejemplo: Filtrar las citas por estado y conservar el filtro al cambiar de página."
            value={task}
            onChange={(event) => {
              setTask(event.target.value);
              setStatus("");
            }}
          />
          <p className="text-sm text-muted-foreground">
            Pega este mensaje en tu agente para que guarde el plan en Markdown.
          </p>
        </>
      )}
      <pre className="whitespace-pre-wrap [overflow-wrap:anywhere] rounded-lg bg-muted p-4 text-sm">{message}</pre>
      <div className="flex flex-wrap items-center gap-3">
        <Button type="button" disabled={isTask && !task.trim()} onClick={copy}>Copiar mensaje</Button>
        <span role="status" className="text-sm">{status}</span>
      </div>
      {isTask && (
        <div className="space-y-2 text-sm text-muted-foreground">
          <p>
          Cuando apruebes el plan, usa <code>task-development</code> para desarrollar desde <code>dev</code>.
          Tras los ajustes, usa <code>task-delivery</code> para revisar y preparar el PR.
          </p>
          <p>
            <code>github-workflow</code> usa <code>development.md</code> para tareas hacia <code>dev</code>.
            Las promociones se solicitan por separado, sin rebase de ramas permanentes.
          </p>
          <ul className="list-inside list-disc">
            <li>dev → staging · <code>staging.md</code></li>
            <li>staging → main · <code>production.md</code></li>
          </ul>
          <details className="rounded-xl border border-border p-4">
            <summary className="cursor-pointer font-semibold text-accent">Pruebas por etapa</summary>
            <ol className="mt-3 list-decimal space-y-2 pl-5">
              <li><strong>Local.</strong> Ejecuta Biome, TypeScript y compilación. Verifica el flujo afectado y usa Bun Test para lógica crítica del backend.</li>
              <li><strong>PR a dev.</strong> Repite los controles en CI, ejecuta las pruebas disponibles y revisa el código con IA.</li>
              <li><strong>PR a staging.</strong> Comprueba la integración de las versiones candidatas, los contratos y las migraciones.</li>
              <li><strong>Staging desplegado.</strong> Valida los recorridos críticos manualmente o con Playwright desde <code>e2e/</code> cuando exista. Corrige los fallos antes de promover.</li>
              <li><strong>Producción.</strong> Tras desplegar, comprueba la página inicial y <code>GET /health</code> según corresponda.</li>
            </ol>
          </details>
        </div>
      )}
    </section>
  );
}

export function Guide() {
  const query = useQuery(catalogQuery);
  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <h1 className="text-4xl font-bold tracking-tight">Cómo usar las skills</h1>
      <ol className="list-decimal space-y-3 rounded-2xl border border-border bg-card py-6 pr-6 pl-11">
        <li>Descarga el ZIP de una skill o el paquete completo para tu agente.</li>
        <li>Extrae la carpeta del agente en la raíz del proyecto. El ZIP de Codex contiene <code>.agents/skills/</code> y el de Claude Code contiene <code>.claude/skills/</code>.</li>
        <li>Abre una sesión en ese proyecto y usa el identificador que aparece en el detalle de la skill.</li>
      </ol>
      {query.isPending && <p role="status">Cargando ejemplos…</p>}
      {query.isError && <div role="alert"><p className="mb-3">No se pudieron cargar los ejemplos.</p><Button onClick={() => void query.refetch()}>Reintentar</Button></div>}
      {query.data && (
        <>
          <Downloads />
          <TerminalInstall />
          {query.data.workflowExamples.map(({ title, prompt }) => (
            <WorkflowExample key={title} title={title} prompt={prompt} />
          ))}
        </>
      )}
    </div>
  );
}
