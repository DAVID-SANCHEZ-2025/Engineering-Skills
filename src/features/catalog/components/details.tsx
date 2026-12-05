import { useSuspenseQuery } from "@tanstack/react-query";
import { Link, useParams, type ErrorComponentProps } from "@tanstack/react-router";
import { Suspense, type ReactNode } from "react";
import { Badge } from "@/components/ui/badge";
import { Pending } from "@/features/tanstack-router/components/pending.component";
import { QueryError } from "@/features/tanstack-router/components/query-error.component";
import { catalogQuery } from "../queries/catalog";
import { Downloads } from "./downloads";
import { SkillContent } from "./skill-content";
import { TerminalInstall } from "./terminal-install";

function DetailsLayout({ children }: { children: ReactNode }) {
  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <Link to="/" search={(current) => current} className="inline-block font-semibold text-accent hover:underline">← Catálogo</Link>
      {children}
    </div>
  );
}

export function Details() {
  return (
    <DetailsLayout>
      <Suspense fallback={<Pending message="Cargando la skill…" />}>
        <SkillDetails />
      </Suspense>
    </DetailsLayout>
  );
}

export function DetailsError({ reset }: ErrorComponentProps) {
  return (
    <DetailsLayout>
      <QueryError message="No se pudo cargar la skill." reset={reset} />
    </DetailsLayout>
  );
}

function SkillDetails() {
  const { skillId } = useParams({ from: "/skills/$skillId" });
  const { data } = useSuspenseQuery(catalogQuery);
  const skill = data.skills.find((item) => item.id === skillId);

  if (!skill) return <h1 className="text-3xl font-bold">Skill no encontrada</h1>;

  return (
    <>
      <header className="space-y-4 rounded-2xl border border-border bg-card p-6 sm:p-8">
        <Badge variant="ghost" className="category rounded-md border-0 px-2.5 py-1 font-mono">{skill.category}</Badge>
        <h1 className="text-3xl font-bold tracking-tight sm:text-5xl">{skill.title}</h1>
        <p className="break-all font-mono text-sm text-muted-foreground">{skill.id}</p>
        <p className="text-muted-foreground">{skill.description}</p>
        <Downloads id={skill.id} />
      </header>
      <TerminalInstall key={skill.id} id={skill.id} />
      <section className="space-y-3 rounded-2xl border border-border bg-card p-6 sm:p-8">
        <h2 className="text-xl font-semibold">Cómo invocarla</h2>
        <p>Una vez instalada, escribe <code className="break-all text-accent">{"$"}{skill.id}</code> en Codex o <code className="break-all text-accent">/{skill.id}</code> en Claude Code.</p>
        {skill.example && <><h3 className="font-semibold">Ejemplo</h3><pre className="whitespace-pre-wrap break-words rounded-lg bg-muted p-4 text-sm">{skill.example}</pre></>}
        <ul aria-label="Tecnologías" className="flex flex-wrap gap-2">{skill.tags.map((tag) => <li className="rounded-md border border-border px-2 py-1 text-sm" key={tag}>{tag}</li>)}</ul>
      </section>
      <SkillContent files={skill.files} />
    </>
  );
}
