import { Link } from "@tanstack/react-router";
import { Bookmark } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import type { Skill } from "../schemas/catalog";
import { useFavorites } from "../stores/favorites";

export function SkillCard({ skill }: { skill: Skill }) {
  const isFavorite = useFavorites((state) => state.ids.includes(skill.id));
  const toggle = useFavorites((state) => state.toggle);
  return (
    <Card role="article" data-category={skill.category} className="skill-card relative isolate gap-4 rounded-2xl border-border p-5 shadow-none transition-colors hover:border-accent">
      <div className="flex items-start justify-between gap-2">
        <Badge variant="ghost" className="category rounded-md border-0 px-2.5 py-1 font-mono">{skill.category}</Badge>
        <Button type="button" variant="ghost" className="relative z-10 -my-2 -mr-2 px-2" aria-label={`Favorito: ${skill.title}`} aria-pressed={isFavorite} onClick={() => toggle(skill.id)}>
          <Bookmark size={18} className={isFavorite ? "fill-current text-accent" : "text-muted-foreground"} aria-hidden />
        </Button>
      </div>
      <div>
        <h2 className="text-xl font-semibold tracking-tight">
          <Link
            to="/skills/$skillId"
            params={{ skillId: skill.id }}
            search={(current) => current}
            className="after:absolute after:inset-0 after:rounded-2xl focus-visible:outline-none focus-visible:after:ring-2 focus-visible:after:ring-accent"
          >
            {skill.title}
          </Link>
        </h2>
        <p className="break-all font-mono text-xs text-muted-foreground">{skill.id}</p>
      </div>
      <p className="grow text-sm leading-relaxed text-muted-foreground">{skill.description}</p>
    </Card>
  );
}
