import{G as e,K as t,q as n,v as r,y as i}from"./index-Dgijkry-.js";import{a,c as o,i as s,n as c,r as l,t as u}from"./select-DDpkWk3p.js";var d=n(t(),1),f=`import { randomUUID } from "node:crypto";
import { lstat, mkdir, readFile, rename, unlink, writeFile } from "node:fs/promises";
import { homedir } from "node:os";
import { join } from "node:path";

async function inspect(path) {
  try {
    return await lstat(path);
  } catch (error) {
    if (error.code === "ENOENT") return null;
    throw error;
  }
}

async function directory(parent, part) {
  const path = join(parent, part);
  try {
    await mkdir(path);
  } catch (error) {
    if (error.code !== "EEXIST") throw error;
  }
  const info = await lstat(path);
  if (info.isSymbolicLink() || !info.isDirectory()) throw new Error("Carpeta no válida: " + path);
  return path;
}

export async function installGlobal(catalogUrl, agent, selection, home = homedir()) {
  if (!["codex", "claude"].includes(agent) || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(selection ?? "")) {
    throw new Error("Indica codex o claude y el identificador de la skill o todas.");
  }
  const url = new URL(catalogUrl);
  const localFile = url.protocol === "file:";
  if (!localFile && url.protocol !== "https:" && !(url.protocol === "http:" && ["localhost", "127.0.0.1", "[::1]"].includes(url.hostname))) {
    throw new Error("Usa la URL HTTPS del catálogo o una vista previa local.");
  }
  let manifest;
  if (localFile) {
    manifest = JSON.parse(await readFile(url, "utf8"));
  } else {
    const response = await fetch(url, { redirect: "error", signal: AbortSignal.timeout(15000) });
    if (!response.ok) throw new Error("El catálogo respondió HTTP " + response.status + ".");
    manifest = await response.json();
  }
  const catalog = manifest?.skills;
  if (!Array.isArray(catalog)) throw new Error("Catálogo inválido.");
  const selected = selection === "todas" ? catalog : catalog.filter(skill => skill?.id === selection);
  if (!selected.length) throw new Error("La skill no existe en este catálogo.");
  const seen = new Set();
  for (const { id, files } of selected) {
    if (typeof id !== "string" || id.length > 64 || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(id) || seen.has(id) ||
        typeof files?.["SKILL.md"] !== "string" || !files["SKILL.md"].startsWith("---\\nname: " + id + "\\n")) {
      throw new Error("Manifiesto de skill inválido.");
    }
    seen.add(id);
    for (const [path, text] of Object.entries(files)) {
      if (!/^(?:SKILL\\.md|references\\/[a-z0-9_-]+\\.md|scripts\\/[a-z0-9_-]+\\.mjs)$/.test(path) || typeof text !== "string") {
        throw new Error("Archivo de skill inválido.");
      }
    }
  }

  const config = await directory(home, agent === "codex" ? ".agents" : ".claude");
  const skills = await directory(config, "skills");
  for (const { id, files } of selected) {
    const skill = await directory(skills, id);
    const updates = [];
    const ordered = Object.entries(files).sort(([left], [right]) => Number(left === "SKILL.md") - Number(right === "SKILL.md"));
    for (const [path, text] of ordered) {
      const parts = path.split("/");
      const targetDir = parts.length === 2 ? await directory(skill, parts[0]) : skill;
      const target = join(targetDir, parts.at(-1));
      const info = await inspect(target);
      if (info?.isSymbolicLink() || (info && !info.isFile())) throw new Error("Archivo no válido: " + target);
      if (info && (await readFile(target, "utf8")).replaceAll("\\r\\n", "\\n") === text) continue;
      updates.push({ targetDir, target, text });
    }
    for (const { targetDir, target, text } of updates) {
      const temporary = join(targetDir, ".skill-" + randomUUID());
      await writeFile(temporary, text, { flag: "wx" });
      try {
        await rename(temporary, target);
      } catch (error) {
        await unlink(temporary).catch(() => {});
        throw error;
      }
    }
    console.log((updates.length ? "Instalada o actualizada: " : "Ya estaba al día: ") + id);
  }
  console.log("Skills disponibles en " + skills + ". Abre una sesión nueva en tu agente.");
}

export async function main(args) {
  try {
    await installGlobal(...args.slice(0, 3));
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}

if (import.meta.main) {
  await main([new URL("../public/catalog/skills.json", import.meta.url).href, ...process.argv.slice(2)]);
}
`,p=e();function m({className:e,...t}){return(0,p.jsx)(`textarea`,{"data-slot":`textarea`,className:i(`flex field-sizing-content min-h-16 w-full rounded-md border border-input bg-transparent px-3 py-2 text-base shadow-xs transition-[color,box-shadow] outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-destructive/20 md:text-sm dark:bg-input/30 dark:aria-invalid:ring-destructive/40`,e),...t})}var h="await import(`data:text/javascript;base64,`+process.argv[1])",g=f+`
await main(process.argv.slice(2));`,_=btoa(Array.from(new TextEncoder().encode(g),e=>String.fromCharCode(e)).join(``)),v=/^win/i.test(navigator.platform);function y(e){return`'`+e.replaceAll(`'`,v?`''`:`'"'"'`)+`'`}function b({id:e=`todas`}){let[t,n]=(0,d.useState)(`codex`),[i,f]=(0,d.useState)(``),g=`bun -e `+[h,_,o.href,t,e].map(y).join(` `);async function v(){try{await navigator.clipboard.writeText(g),f(`Comando copiado.`)}catch{f(`Selecciona el comando y cópialo manualmente.`)}}return(0,p.jsxs)(`section`,{className:`space-y-3 rounded-2xl border border-border bg-card p-5 sm:p-6`,children:[(0,p.jsx)(`h2`,{className:`text-xl font-semibold`,children:e===`todas`?`Instalar todas desde la terminal`:`Instalar desde la terminal`}),(0,p.jsx)(`p`,{className:`text-sm text-muted-foreground`,children:`Requiere Bun. El comando instala o actualiza las skills en tu perfil del agente. Abre una sesión nueva al terminar.`}),(0,p.jsxs)(`div`,{className:`flex flex-wrap items-end gap-3`,children:[(0,p.jsxs)(`div`,{className:`grid gap-1 text-sm`,children:[(0,p.jsx)(`span`,{id:`installer-agent-label`,children:`Agente`}),(0,p.jsxs)(u,{value:t,onValueChange:e=>{n(e),f(``)},children:[(0,p.jsx)(s,{"aria-labelledby":`installer-agent-label`,className:`min-h-10 rounded-lg bg-card`,children:(0,p.jsx)(a,{})}),(0,p.jsxs)(c,{position:`popper`,align:`start`,children:[(0,p.jsx)(l,{value:`codex`,children:`Codex`}),(0,p.jsx)(l,{value:`claude`,children:`Claude Code`})]})]})]}),(0,p.jsx)(r,{type:`button`,onClick:()=>void v(),children:`Copiar comando`})]}),(0,p.jsx)(m,{"aria-label":`Comando de instalación`,className:`block field-sizing-fixed resize-y rounded-lg bg-muted p-3 font-mono text-xs md:text-xs`,readOnly:!0,rows:3,value:g,onFocus:e=>e.target.select()}),(0,p.jsx)(`p`,{role:`status`,className:`text-sm text-accent`,children:i})]})}export{b as t};