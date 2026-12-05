import { Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { downloadUrl } from "../queries/catalog";

export function Downloads({ id, className }: { id?: string; className?: string }) {
  return (
    <div className={cn("flex flex-wrap gap-2", className)}>
      <Button asChild>
        <a download href={downloadUrl("codex", id)}><Download size={16} aria-hidden /> {id ? "ZIP para Codex" : "Descargar todas para Codex"}</a>
      </Button>
      <Button asChild variant="outline">
        <a download href={downloadUrl("claude", id)}><Download size={16} aria-hidden /> {id ? "ZIP para Claude Code" : "Descargar todas para Claude Code"}</a>
      </Button>
    </div>
  );
}
