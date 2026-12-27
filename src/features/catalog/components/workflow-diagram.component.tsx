import { ArrowDown, ChevronDown, Diamond, GitFork } from "lucide-react";
import type { Workflow } from "../constants/workflows.constant";

function Connector() {
  return <ArrowDown aria-hidden className="mx-auto my-1 size-5 text-accent" />;
}

export function WorkflowDiagram({ flow, title }: { flow: Workflow; title: string }) {
  return (
    <details className="group rounded-xl border border-border">
      <summary className="flex cursor-pointer list-none items-center gap-2 rounded-xl p-4 text-sm font-semibold text-accent hover:bg-muted">
        <GitFork aria-hidden className="size-4" />
        Diagrama de flujo
        <span className="sr-only"> de {title}</span>
        <ChevronDown aria-hidden className="ml-auto size-4 group-open:rotate-180" />
      </summary>
      <figure className="border-t border-border bg-background/60 p-3 text-sm [overflow-wrap:anywhere] sm:p-5">
        <figcaption className="mb-4 text-center text-xs text-muted-foreground">
          Sigue las flechas. En cada decisión, elige la ruta que corresponda a tu caso.
        </figcaption>
        <p className="mx-auto w-fit rounded-full bg-primary px-5 py-2 text-center font-semibold text-primary-foreground">
          {flow.start}
        </p>
        <ol aria-label={title}>
          {flow.steps.map(({ skill, title: step, detail, branches }, index) => (
            <li key={step}>
              <Connector />
              <div className="mx-auto max-w-md rounded-xl border border-border bg-card p-4 text-center">
                {skill && <code className="mb-1 block text-xs text-accent">{skill}</code>}
                <h3 className="font-semibold">
                  {branches && <Diamond aria-hidden className="mr-2 inline size-3 fill-accent text-accent" />}
                  <span className="sr-only">Paso {index + 1}. </span>{step}
                </h3>
                {detail && <p className="mt-1 leading-relaxed text-muted-foreground">{detail}</p>}
              </div>
              {branches && (
                <ul className={branches.length === 3
                  ? "relative grid sm:grid-cols-3 sm:before:inset-x-1/6"
                  : "relative grid sm:grid-cols-2 sm:before:inset-x-1/4"}
                  data-flow-branches>
                  {branches.map(({ label, action, exit }) => (
                    <li key={label} className="flex min-w-0 flex-col sm:px-1">
                      <div aria-hidden className="mx-auto h-3 border-l border-accent/60 sm:mt-3" />
                      <div className={exit
                        ? "flex-1 rounded-lg border border-dashed border-border bg-card p-3"
                        : "flex-1 rounded-lg border border-accent/40 bg-muted p-3"}>
                        <strong className="block text-accent">{label}</strong>
                        <p className="mt-1 leading-relaxed">{action}</p>
                        {!exit && <span className="mt-2 block text-xs font-semibold text-accent">↓ Continuar</span>}
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ol>
        <Connector />
        <p className="mx-auto w-fit rounded-full border border-accent bg-muted px-5 py-2 text-center font-semibold text-accent">
          {flow.end}
        </p>
      </figure>
    </details>
  );
}
