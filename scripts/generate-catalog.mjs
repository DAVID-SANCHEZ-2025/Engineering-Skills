import { mkdir, readdir, readFile, realpath, unlink, writeFile } from "node:fs/promises";
import { join, posix } from "node:path";
import { fileURLToPath } from "node:url";

import { catalog } from "./catalog.mjs";
const agentFolders = { codex: ".agents", claude: ".claude" };
import { createZip } from "./zip.mjs";

const root = await realpath(fileURLToPath(new URL("../", import.meta.url)));
const source = join(root, "skills");
const output = join(root, "public", "catalog");

async function examplesFromManual(filename) {
  const manual = (await readFile(join(root, "docs", filename), "utf8")).replaceAll("\r\n", "\n");
  const examples = new Map();
  for (const section of manual.split(/^## /m).slice(1)) {
    const title = section.slice(0, section.indexOf("\n")).trim();
    const quote = section.match(/^> .+(?:\n> .+)*/m)?.[0];
    if (quote) examples.set(title, quote.replace(/^> /gm, ""));
  }
  return examples;
}

const skillExamples = await examplesFromManual("skills.md");
const workflowExamples = [...await examplesFromManual("flujos-de-trabajo.md")].map(([title, prompt]) => ({ title, prompt }));
if (!["Proyecto desde cero", "Proyecto existente", "Crear una tarea", "Consultar tareas y estados"].every(
  (title) => workflowExamples.some((example) => example.title === title)
) || !workflowExamples.some(({ prompt }) => prompt.includes("[Describe la tarea]"))) {
  throw new Error("Revisa los ejemplos de proyectos, la plantilla de tarea y la consulta de estados.");
}

async function collectSkillFiles(directory, prefix = "") {
  const result = [];
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const path = join(directory, entry.name);
    if (entry.isDirectory() && /^[a-z0-9_-]+$/.test(entry.name)) {
      result.push(...await collectSkillFiles(path, prefix + entry.name + "/"));
    } else if (entry.isFile() && (/^[a-zA-Z0-9_-]+\.md$/.test(entry.name) ||
        (prefix === "scripts/" && /^[a-z0-9_-]+\.mjs$/.test(entry.name)))) {
      const text = (await readFile(path, "utf8")).replaceAll("\r\n", "\n");
      result.push([prefix + entry.name, text]);
    } else {
      throw new Error("Unsupported skill asset: " + path);
    }
  }
  return result;
}

const ids = new Set(catalog.map((skill) => skill.id));
const directories = await readdir(source, { withFileTypes: true });
if (ids.size !== catalog.length || directories.length !== ids.size ||
    directories.some((item) => !item.isDirectory() || !ids.has(item.name))) {
  throw new Error("Catalog and skill directories must match.");
}

const skills = await Promise.all(catalog.map(async (item) => {
  const entries = await collectSkillFiles(join(source, item.id));
  entries.sort(([a], [b]) => a === "SKILL.md" ? 1 : b === "SKILL.md" ? -1 : a.localeCompare(b, "en"));
  const files = Object.fromEntries(entries);
  if (item.id === "github-workflow") {
    for (const template of ["development.md", "staging.md", "production.md"]) {
      const source = await readFile(join(root, ".github", "PULL_REQUEST_TEMPLATE", template), "utf8");
      if (files["references/" + template] !== source.replaceAll("\r\n", "\n")) {
        throw new Error("La plantilla de github-workflow difiere de la del repositorio: " + template);
      }
    }
  }
  const header = /^---\nname: ([a-z0-9]+(?:-[a-z0-9]+)*)\ndescription: ([^\n]+)\n---\n/.exec(files["SKILL.md"] ?? "");
  if (!header || header[1] !== item.id || item.id.length > 64 || header[2].length > 1024) {
    throw new Error("Invalid SKILL.md metadata for " + item.id);
  }
  for (const [name, text] of entries) {
    if (!name.endsWith(".md")) continue;
    for (const [, target] of text.matchAll(/\]\(([^)]+)\)/g)) {
      if (!/^https:\/\//.test(target) && !Object.hasOwn(files, posix.join(posix.dirname(name), target))) {
        throw new Error("Missing bundled reference: " + item.id + "/" + name + " -> " + target);
      }
    }
  }
  const example = skillExamples.get(item.id);
  if (!example) throw new Error("Falta un ejemplo en el manual para " + item.id);
  return { ...item, description: header[2], example, files };
}));

const archiveNames = new Set(["todas.zip", ...skills.map(({ id }) => id + ".zip")]);
for (const [agent, folder] of Object.entries(agentFolders)) {
  const destination = join(output, "downloads", agent);
  await mkdir(destination, { recursive: true });
  const combined = [];
  for (const skill of skills) {
    const entries = Object.entries(skill.files).map(([path, text]) => [folder + "/skills/" + skill.id + "/" + path, text]);
    await writeFile(join(destination, skill.id + ".zip"), createZip(entries));
    combined.push(...entries);
  }
  await writeFile(join(destination, "todas.zip"), createZip(combined));
  for (const entry of await readdir(destination, { withFileTypes: true })) {
    if (entry.isFile() && /^[a-z0-9]+(?:-[a-z0-9]+)*\.zip$/.test(entry.name) && !archiveNames.has(entry.name)) {
      await unlink(join(destination, entry.name));
    }
  }
}
await writeFile(join(output, "skills.json"), JSON.stringify({ skills, workflowExamples }));
console.log("Catálogo generado en public/catalog/ con " + skills.length + " skills para Codex y Claude Code.");
