import { useQuery } from "@tanstack/react-query";
import { Link, useNavigate, useSearch } from "@tanstack/react-router";
import { Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { terminalPreviewSkills } from "../constants/terminal-preview.constant";
import { catalogQuery } from "../queries/catalog";
import { useFavorites } from "../stores/favorites";
import { Downloads } from "./downloads";
import { SkillCard } from "./skill-card";

function normalize(value: string) {
  return value.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLocaleLowerCase("es");
}

export function CatalogPage() {
  const search = useSearch({ from: "/" });
  const navigate = useNavigate({ from: "/" });
  const { data, isPending, isError, refetch } = useQuery(catalogQuery);
  const favorites = useFavorites((state) => state.ids);
  const skills = data?.skills ?? [];
  const categories = [...new Set(skills.map((skill) => skill.category))];
  const terms = normalize(search.q.trim()).split(/\s+/);
  const filtered = skills.filter((skill) => {
    const text = normalize([skill.title, skill.id, skill.category, skill.description, ...skill.tags].join(" "));
    return (!search.category || skill.category === search.category)
      && (!search.favorites || favorites.includes(skill.id))
      && terms.every((term) => text.includes(term));
  });

  return (
    <>
      <section className="hero grid items-center gap-6 rounded-3xl px-5 py-9 sm:gap-8 sm:px-10 sm:py-12 lg:grid-cols-[1.15fr_1fr] lg:gap-x-10 lg:gap-y-7 lg:px-14 lg:py-16">
        <div className="text-center lg:col-start-1 lg:row-start-1 lg:self-end lg:text-left">
          <h1 className="text-[clamp(1.75rem,4vw,3rem)] leading-tight font-bold tracking-tight">
            Engineering Skills
          </h1>
          <p className="mx-auto mt-5 max-w-md text-base leading-relaxed text-slate-300 sm:text-lg lg:mx-0">
            Guías reutilizables para trabajar con Codex y Claude Code en proyectos de software.
          </p>
        </div>
        <div className="min-w-0 overflow-hidden rounded-2xl border border-slate-500/60 bg-[#111624] shadow-xl lg:col-start-2 lg:row-span-2 lg:row-start-1" aria-label="Ejemplo de estructura de skills">
          <div className="flex items-center justify-between gap-3 bg-[#20283a] px-4 py-3 font-mono text-xs text-slate-300 sm:px-5 sm:text-sm">
            <span aria-hidden="true" className="flex gap-2">
              <span className="size-2 rounded-full bg-slate-400" />
              <span className="size-2 rounded-full bg-slate-400" />
              <span className="size-2 rounded-full bg-slate-400" />
            </span>
            workspace
          </div>
          <div className="space-y-3 px-3 py-4 font-mono text-xs leading-relaxed sm:px-5 sm:py-6 sm:text-sm">
            <p className="text-slate-300"><span className="text-lime-300">$</span> tree .agents/skills</p>
            <p>.agents/skills/</p>
            <ul className="space-y-1.5">
              {terminalPreviewSkills.map((id, index) => (
                <li key={id} className="flex gap-2">
                  <span aria-hidden="true" className="text-slate-400">{index === terminalPreviewSkills.length - 1 ? "└──" : "├──"}</span>
                  <Link to="/skills/$skillId" params={{ skillId: id }} search={search} className="[overflow-wrap:anywhere] hover:underline focus-visible:outline-lime-300">{id}</Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="grid gap-2 min-[420px]:grid-cols-2 lg:col-start-1 lg:row-start-2 lg:flex lg:flex-wrap lg:gap-4 lg:self-start">
          <Button asChild className="min-h-11 bg-lime-300 text-slate-950 hover:bg-lime-200 focus-visible:outline-lime-300">
            <Link to="/guia">Instalar todas</Link>
          </Button>
          <Button type="button" variant="outline" className="min-h-11 border-slate-300/70 bg-transparent text-slate-50 hover:border-slate-100 hover:bg-white/10 focus-visible:outline-lime-300"
            onClick={() => document.getElementById("catalog-heading")?.focus()}>
            Explorar catálogo
          </Button>
        </div>
      </section>
      <section aria-labelledby="catalog-heading" className="mt-9">
        <div className="mb-5 flex flex-col gap-3 md:flex-row md:flex-wrap md:items-center md:justify-between">
          <h2 id="catalog-heading" tabIndex={-1} className="scroll-mt-5 rounded text-center text-3xl font-bold tracking-tight md:text-left">Catálogo de skills</h2>
          {data && <Downloads className="grid grid-cols-1 md:flex" />}
        </div>
        {isPending && <p role="status">Cargando las skills…</p>}
        {isError && (
          <div role="alert" className="space-y-3">
            <p>No se pudo cargar el catálogo.</p>
            <Button type="button" onClick={() => void refetch()}>Reintentar</Button>
          </div>
        )}
        {data && (
          <>
            <div className="grid grid-cols-[minmax(0,1fr)_auto] items-stretch gap-2 md:flex md:flex-wrap md:items-center md:gap-3">
              <label className="relative col-span-2 min-w-0 md:grow md:basis-64">
                <span className="sr-only">Buscar skills</span>
                <Search size={18} className="pointer-events-none absolute top-3.5 left-3 text-muted-foreground" aria-hidden />
                <Input type="search" className="pl-10" placeholder="Buscar skills…" maxLength={160} value={search.q}
                  onChange={(event) => void navigate({ search: { ...search, q: event.target.value }, replace: true, resetScroll: false })} />
              </label>
              <Select value={`category:${search.category}`} onValueChange={(value) => {
                void navigate({ search: { ...search, category: value.slice("category:".length) }, resetScroll: false });
              }}>
                <SelectTrigger aria-label="Categoría" className="min-h-11 w-full min-w-0 max-w-full rounded-lg bg-card md:w-52 md:shrink-0">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent position="popper" align="start">
                  <SelectItem value="category:">Todas las categorías</SelectItem>
                  {search.category && !categories.includes(search.category) && (
                    <SelectItem value={`category:${search.category}`}>{search.category}</SelectItem>
                  )}
                  {categories.map((category) => <SelectItem key={category} value={`category:${category}`}>{category}</SelectItem>)}
                </SelectContent>
              </Select>
              <Button type="button" className="min-h-11" variant={search.favorites ? "default" : "outline"} aria-pressed={search.favorites}
                onClick={() => void navigate({ search: { ...search, favorites: !search.favorites }, resetScroll: false })}>Favoritas</Button>
            </div>
            <p role="status" className="my-4 text-sm text-muted-foreground">{filtered.length} de {skills.length} skills</p>
            {filtered.length ? (
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{filtered.map((skill) => <SkillCard key={skill.id} skill={skill} />)}</div>
            ) : (
              <div className="rounded-2xl border border-border bg-card p-6">
                <p className="mb-3">No hay skills que coincidan con estos filtros.</p>
                <Button type="button" variant="outline" onClick={() => void navigate({ search: {}, resetScroll: false })}>Limpiar filtros</Button>
              </div>
            )}
          </>
        )}
      </section>
    </>
  );
}
