import { randomUUID } from "node:crypto";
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
        typeof files?.["SKILL.md"] !== "string" || !files["SKILL.md"].startsWith("---\nname: " + id + "\n")) {
      throw new Error("Manifiesto de skill inválido.");
    }
    seen.add(id);
    for (const [path, text] of Object.entries(files)) {
      if (!/^(?:SKILL\.md|references\/[a-z0-9_-]+\.md|scripts\/[a-z0-9_-]+\.mjs)$/.test(path) || typeof text !== "string") {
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
      if (info && (await readFile(target, "utf8")).replaceAll("\r\n", "\n") === text) continue;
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
