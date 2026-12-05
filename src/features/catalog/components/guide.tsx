import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { catalogQuery } from "../queries/catalog";
import { Downloads } from "./downloads";
import { TerminalInstall } from "./terminal-install";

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
            <section key={title} className="space-y-3 rounded-2xl border border-border bg-card p-6">
              <h2 className="text-xl font-semibold">{title}</h2>
              <pre className="whitespace-pre-wrap break-words rounded-lg bg-muted p-4 text-sm">{prompt}</pre>
            </section>
          ))}
        </>
      )}
    </div>
  );
}
