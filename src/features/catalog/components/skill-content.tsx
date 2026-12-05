export function SkillContent({ files }: { files: Record<string, string> }) {
  const references = Object.entries(files).filter(([path]) => path !== "SKILL.md");

  return (
    <section className="space-y-4 rounded-2xl border border-border bg-card p-5 sm:p-8">
      <h2 className="text-xl font-semibold">Contenido de la skill</h2>
      <h3 className="font-mono text-sm text-accent">SKILL.md</h3>
      <pre className="whitespace-pre-wrap [overflow-wrap:anywhere] rounded-lg bg-muted p-4 text-sm leading-relaxed">{files["SKILL.md"]}</pre>
      {references.length > 0 && (
        <div className="space-y-2">
          <h3 className="font-semibold">Referencias y archivos incluidos</h3>
          {references.map(([path, text]) => (
            <Collapsible key={path} className="rounded-lg border border-border">
              <CollapsibleTrigger className="group flex w-full cursor-pointer items-center justify-between gap-2 rounded-lg p-3 text-left font-mono text-sm break-all text-accent">
                {path}<ChevronDown size={16} className="shrink-0 group-data-[state=open]:rotate-180" aria-hidden />
              </CollapsibleTrigger>
              <CollapsibleContent>
                <pre className="whitespace-pre-wrap [overflow-wrap:anywhere] px-3 pb-3 text-sm leading-relaxed">{text}</pre>
              </CollapsibleContent>
            </Collapsible>
          ))}
        </div>
      )}
    </section>
  );
}
import { ChevronDown } from "lucide-react";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
