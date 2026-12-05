import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Bookmark } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import type { Skill } from "../schemas/catalog";
import { useFavorites } from "../stores/favorites";

export function SkillCard({ skill }: { skill: Skill }) {
  const isFavorite = useFavorites((state) => state.ids.includes(skill.id));
  const toggle = useFavorites((state) => state.toggle);
  return (
    <Card role="article" data-category={skill.category} className="skill-card gap-4 rounded-2xl border-border p-5 shadow-none">
      <div className="flex items-start justify-between gap-2">
        <Badge variant="ghost" className="category rounded-md border-0 px-2.5 py-1 font-mono">{skill.category}</Badge>
        <Button type="button" variant="ghost" className="-my-2 -mr-2 px-2" aria-label={`Favorito: ${skill.title}`} aria-pressed={isFavorite} onClick={() => toggle(skill.id)}>
          <Bookmark size={18} className={isFavorite ? "fill-current text-accent" : "text-muted-foreground"} aria-hidden />
        </Button>
      </div>
      <div>
        <h2 className="text-xl font-semibold tracking-tight">{skill.title}</h2>
        <p className="break-all font-mono text-xs text-muted-foreground">{skill.id}</p>
      </div>
      <p className="grow text-sm leading-relaxed text-muted-foreground">{skill.description}</p>
      <Link to="/skills/$skillId" params={{ skillId: skill.id }} search={(current) => current} className="inline-flex w-fit items-center gap-1 font-semibold text-accent hover:underline">
        Ver skill <ArrowUpRight size={16} aria-hidden />
      </Link>
    </Card>
  );
}
