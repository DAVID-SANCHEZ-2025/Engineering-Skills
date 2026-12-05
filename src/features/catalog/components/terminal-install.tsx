import { useState } from "react";
import installer from "../../../../scripts/install-global.mjs?raw";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { catalogUrl } from "../queries/catalog";

const launcher = "await import(`data:text/javascript;base64,`+process.argv[1])";
const source = installer + "\nawait main(process.argv.slice(2));";
const encoded = btoa(Array.from(new TextEncoder().encode(source), (byte) => String.fromCharCode(byte)).join(""));
const windows = /^win/i.test(navigator.platform);

function quote(argument: string) {
  return "'" + argument.replaceAll("'", windows ? "''" : "'\"'\"'") + "'";
}

export function TerminalInstall({ id = "todas" }: { id?: string }) {
  const [agent, setAgent] = useState("codex");
  const [status, setStatus] = useState("");
  const command = "bun -e " + [launcher, encoded, catalogUrl.href, agent, id].map(quote).join(" ");

  async function copy() {
    try {
      await navigator.clipboard.writeText(command);
      setStatus("Comando copiado.");
    } catch {
      setStatus("Selecciona el comando y cópialo manualmente.");
    }
  }

  return (
    <section className="space-y-3 rounded-2xl border border-border bg-card p-5 sm:p-6">
      <h2 className="text-xl font-semibold">{id === "todas" ? "Instalar todas desde la terminal" : "Instalar desde la terminal"}</h2>
      <p className="text-sm text-muted-foreground">Requiere Bun. El comando instala o actualiza las skills en tu perfil del agente. Abre una sesión nueva al terminar.</p>
      <div className="flex flex-wrap items-end gap-3">
        <div className="grid gap-1 text-sm">
          <span id="installer-agent-label">Agente</span>
          <Select value={agent} onValueChange={(value) => {
            setAgent(value);
            setStatus("");
          }}>
            <SelectTrigger aria-labelledby="installer-agent-label" className="min-h-10 rounded-lg bg-card">
              <SelectValue />
            </SelectTrigger>
            <SelectContent position="popper" align="start">
              <SelectItem value="codex">Codex</SelectItem>
              <SelectItem value="claude">Claude Code</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <Button type="button" onClick={() => void copy()}>Copiar comando</Button>
      </div>
      <Textarea aria-label="Comando de instalación" className="block field-sizing-fixed resize-y rounded-lg bg-muted p-3 font-mono text-xs md:text-xs" readOnly rows={3} value={command} onFocus={(event) => event.target.select()} />
      <p role="status" className="text-sm text-accent">{status}</p>
    </section>
  );
}
