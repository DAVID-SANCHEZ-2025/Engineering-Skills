import { execFileSync } from "node:child_process";
import { existsSync, lstatSync, mkdirSync, readFileSync, readdirSync, renameSync, unlinkSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { parseArgs } from "node:util";

const states = ["pendiente", "por-aprobar", "en-desarrollo", "bloqueada", "lista", "en-revision", "completada", "cancelada"];
const git = (...args) => execFileSync("git", args, { encoding: "utf8" }).trim();

function repository() {
  const url = git("remote", "get-url", "origin");
  const match = /^(?:https:\/\/github\.com\/|git@github\.com:)([\w.-]+\/[\w.-]+?)(?:\.git)?\/?$/i.exec(url);
  if (!match) throw Error("Comprueba el origen de GitHub del repositorio.");
  return match[1];
}

export function issueState(issue) {
  if (issue.pull_request) throw Error("El número corresponde a un PR, no a un Issue.");
  if (issue.state === "closed") return issue.state_reason === "not_planned" ? "cancelada" : "completada";
  const labels = issue.labels.map(({ name }) => name).filter(name => name.startsWith("task:"));
  if (!labels.length) return "pendiente";
  const state = labels[0].slice(5);
  return labels.length === 1 && states.slice(0, -2).includes(state) ? state : "conflicto";
}

async function github(repo, path) {
  const headers = { Accept: "application/vnd.github+json" };
  const token = process.env.GH_TOKEN || process.env.GITHUB_TOKEN;
  if (token) headers.Authorization = "Bearer " + token;
  const response = await fetch("https://api.github.com/repos/" + repo + "/" + path, {
    headers, redirect: "error", signal: AbortSignal.timeout(15000),
  });
  if (!response.ok) throw Error("GitHub HTTP " + response.status + ". Revisa permisos y conexión. Usa list para consultar el registro local.");
  return response.json();
}

function readTask(directory, file) {
  const raw = readFileSync(join(directory, file), "utf8");
  const match = /^---\r?\n(\{[^\n]+\})\r?\n---\r?\n/.exec(raw);
  if (match) {
    try {
      const meta = JSON.parse(match[1]);
      if (meta.id === file.slice(0, -3) && states.includes(meta.state) && typeof meta.title === "string") {
        return { meta, raw, body: raw.slice(match[0].length) };
      }
    } catch { /* Mantener los planes antiguos en modo de lectura. */ }
  }
  return { meta: { id: file.slice(0, -3), title: raw.match(/^# (.+)/m)?.[1] || file, state: "sin-clasificar" } };
}

function positive(value) {
  if (!/^[1-9]\d*$/.test(value) || !Number.isSafeInteger(Number(value))) throw Error("Número de GitHub inválido.");
  return Number(value);
}

export async function main(args) {
  const { values, positionals } = parseArgs({
    args, allowPositionals: true,
    options: {
      github: { type: "boolean" },
      ...Object.fromEntries(["issue", "pr", "branch", "sha", "state", "note"].map(key => [key, { type: "string" }])),
    },
  });
  const [command = "list", arg, extra] = positionals;
  if (extra || !["list", "show", "create", "update", "sync"].includes(command)) {
    throw Error("Uso: list [--github] | show ID | create \"título\" | update ID | sync ID");
  }
  const directory = join(git("rev-parse", "--path-format=absolute", "--git-common-dir"), "agent-tasks");
  if (existsSync(directory) && !lstatSync(directory).isDirectory()) throw Error("Directorio de tareas inválido.");
  const files = existsSync(directory) ? readdirSync(directory, { withFileTypes: true })
    .filter(entry => entry.isFile() && entry.name.endsWith(".md")).map(entry => entry.name) : [];
  const tasks = files.map(file => readTask(directory, file));
  if (command === "list") {
    const rows = tasks.map(({ meta }) => ({ ...meta }));
    if (values.github) {
      const repo = repository();
      for (let page = 1; ; page++) {
        const items = await github(repo, "issues?state=all&per_page=100&page=" + page);
        for (const issue of items.filter(item => !item.pull_request)) {
          const row = rows.find(item => item.repo === repo && item.issue === issue.number);
          if (row) row.remote = issueState(issue);
          else rows.push({ title: issue.title, issue: issue.number, remote: issueState(issue) });
        }
        if (items.length < 100) break;
      }
    }
    const result = rows.filter(row => !values.state || (row.remote ?? row.state) === values.state);
    if (!result.length) return console.log("Sin tareas para esta consulta.");
    return console.table(result.map(row => ({
      ID: row.id ?? "—", Tarea: row.title, Local: row.state ?? "—", GitHub: row.remote ?? "—",
      Issue: row.issue ?? "—", PR: row.pr ?? "—", Rama: row.branch ?? "—", SHA: row.sha ?? "—",
    })));
  }
  const create = command === "create";
  if (!arg?.trim()) throw Error("Falta el título o el ID.");
  const next = tasks.reduce((max, { meta }) => Math.max(max, Number(/^TASK-(\d+)$/i.exec(meta.id)?.[1] || 0)), 0) + 1;
  const id = create ? "TASK-" + String(next).padStart(3, "0") : arg;
  const path = join(directory, id + ".md");
  const current = tasks.find(task => task.meta.id === id);
  if (!create && !current) throw Error("ID desconocido. Consulta list.");
  if (command === "show") return console.log(path, "\n", readFileSync(path, "utf8"));
  if (!create && current.body === undefined) throw Error("Formato antiguo o inválido. Revisa el Markdown antes de migrarlo.");
  const meta = create ? { id, title: arg.trim(), state: "pendiente" } : { ...current.meta };
  if (command === "sync") {
    if (!meta.issue || meta.repo !== repository()) throw Error("Comprueba el Issue vinculado y el origen.");
    const issue = await github(meta.repo, "issues/" + positive(meta.issue));
    meta.state = issueState(issue);
    if (meta.state === "conflicto") throw Error("Resuelve las etiquetas task: del Issue antes de sincronizar.");
    if (meta.state === "completada" && meta.pr) {
      const pr = await github(meta.repo, "pulls/" + positive(meta.pr));
      if (!pr.merged_at || pr.base.ref !== "dev") throw Error("El PR vinculado aún no se ha fusionado en dev.");
    }
  } else {
    if (values.state) meta.state = values.state;
    if (!states.includes(meta.state)) throw Error("Estados: " + states.join(", "));
    if (values.issue || values.pr) {
      const repo = repository();
      if (meta.repo && meta.repo !== repo) throw Error("El repositorio del registro no coincide con origin.");
      meta.repo = repo;
      if (values.issue) {
        meta.issue = positive(values.issue);
        if (tasks.some(t => t.meta.id !== id && t.meta.issue === meta.issue && t.meta.repo === repo)) {
          throw Error("Este Issue ya tiene un registro local.");
        }
      }
      if (values.pr) meta.pr = positive(values.pr);
    }
    if (values.branch) meta.branch = values.branch;
    if (values.sha) meta.sha = values.sha;
  }
  const body = current?.body ?? "\n# " + meta.title + "\n\n## Plan y criterios de aceptación\n\n## Historial\n";
  const stamp = new Date().toISOString();
  const note = values.note?.replace(/[\r\n]+/g, " ") || "";
  const event = [stamp, command, meta.state, meta.branch, meta.sha, meta.pr && "PR #" + meta.pr, meta.issue && "Issue #" + meta.issue, note].filter(Boolean).join(" · ");
  mkdirSync(directory, { recursive: true });
  const content = "---\n" + JSON.stringify(meta) + "\n---\n" + body + "\n- " + event + "\n";
  if (create) writeFileSync(path, content, { flag: "wx" });
  else {
    const lock = path + ".lock";
    writeFileSync(lock, content, { flag: "wx" });
    try {
      if (readFileSync(path, "utf8") !== current.raw) throw Error("Registro modificado. Vuelve a leer la tarea.");
      renameSync(lock, path);
    } catch (error) {
      unlinkSync(lock);
      throw error;
    }
  }
  console.log(id, meta.state, path);
}

if (import.meta.main) main(process.argv.slice(2)).catch(error => {
  console.error(error.message);
  process.exitCode = 1;
});
