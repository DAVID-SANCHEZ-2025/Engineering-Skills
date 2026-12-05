import { ExternalLink } from "lucide-react";
import { references } from "../constants/references.constant";

export function ReferencesPage() {
  return (
    <section className="space-y-6" aria-labelledby="references-heading">
      <header className="space-y-3">
        <h1 id="references-heading" className="text-4xl font-bold tracking-tight">Referencias</h1>
        <p className="max-w-3xl text-muted-foreground">
          Guías mantenidas por los equipos de cada herramienta. Abre la fuente para consultar su alcance e instalación.
        </p>
      </header>
      <ul className="grid gap-4 md:grid-cols-2">
        {references.map(({ title, provider, url, use }) => (
          <li key={url} className="space-y-2 rounded-2xl border border-border bg-card p-5">
            <h2 className="text-lg font-semibold">
              <a href={url} className="inline-flex items-center gap-2 text-accent underline underline-offset-4">
                <span>{title} · {provider}</span><ExternalLink size={16} className="shrink-0" aria-hidden />
              </a>
            </h2>
            <p className="text-sm leading-relaxed text-muted-foreground">{use}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
