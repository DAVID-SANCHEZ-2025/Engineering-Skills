import { afterEach, beforeEach, expect, test } from "bun:test";
import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { issueState, main } from "../skills/task-manager/scripts/tasks.mjs";

const cwd = process.cwd();
const request = globalThis.fetch;
let root;

beforeEach(() => {
  root = mkdtempSync(join(tmpdir(), "task-manager-"));
  process.chdir(root);
  execFileSync("git", ["init", "-q"]);
  execFileSync("git", ["remote", "add", "origin", "git@github.com:example/test.git"]);
});

afterEach(() => {
  globalThis.fetch = request;
  process.chdir(cwd);
  rmSync(root, { recursive: true, force: true });
});

const file = (id) => join(root, ".git", "agent-tasks", id + ".md");
const read = (id) => readFileSync(file(id), "utf8");

test("Conserva el plan y el historial al completar y no reutiliza el ID", async () => {
  await main(["create", "Citas", "--state", "por-aprobar"]);
  writeFileSync(file("TASK-001"), read("TASK-001").replace("## Historial", "Plan privado\n## Historial"));
  await main(["update", "TASK-001", "--state", "en-desarrollo", "--branch", "feat/citas"]);
  await main(["update", "TASK-001", "--state", "completada"]);
  await main(["create", "Usuarios"]);
  expect(read("TASK-001")).toContain("Plan privado");
  expect(read("TASK-001")).toContain("en-desarrollo");
  expect(read("TASK-001")).toContain("completada");
  expect(read("TASK-002")).toContain("Usuarios");
  expect(execFileSync("git", ["status", "--porcelain"], { encoding: "utf8" })).toBe("");
});

test("Impide duplicar Issues y protege planes antiguos", async () => {
  await main(["create", "Citas", "--issue", "7"]);
  await expect(main(["create", "Otra", "--issue", "7"])).rejects.toThrow("ya tiene");
  writeFileSync(file("original"), "# Plan anterior");
  await expect(main(["update", "original", "--state", "lista"])).rejects.toThrow("Formato");
  expect(read("original")).toBe("# Plan anterior");
});

test("Importa la etapa del Issue sin enviar el plan y verifica la fusión antes del cierre", async () => {
  await main(["create", "Privado", "--issue", "7", "--pr", "9"]);
  let closed = false;
  globalThis.fetch = async (url, options) => {
    expect(options.body).toBeUndefined();
    expect(options.method ?? "GET").toBe("GET");
    if (url.endsWith("/pulls/9")) return Response.json({ merged_at: null });
    expect(url).toBe("https://api.github.com/repos/example/test/issues/7");
    return Response.json({ state: closed ? "closed" : "open", labels: [{ name: "task:bloqueada" }] });
  };
  await main(["sync", "TASK-001"]);
  const previous = read("TASK-001");
  expect(previous).toContain("bloqueada");
  closed = true;
  await expect(main(["sync", "TASK-001"])).rejects.toThrow("fusionado");
  expect(read("TASK-001")).toBe(previous);
});

test("Distingue etiquetas en conflicto, cancelaciones y PR", () => {
  expect(issueState({ state: "closed", state_reason: "not_planned" })).toBe("cancelada");
  expect(issueState({ labels: [{ name: "task:lista" }, { name: "task:bloqueada" }] })).toBe("conflicto");
  expect(() => issueState({ pull_request: {} })).toThrow("PR");
});

test("La vista combinada conserva discrepancias y filtra sin contar PR ni duplicar Issues", async () => {
  await main(["create", "Citas", "--issue", "7"]);
  await main(["create", "Local"]);
  const original = read("TASK-001");
  globalThis.fetch = async () => Response.json([
    { number: 7, title: "Citas", state: "open", labels: [{ name: "task:lista" }] },
    { number: 8, title: "Remota", state: "open", labels: [] },
    { number: 9, title: "PR", pull_request: {} },
  ]);
  const table = console.table;
  const results = [];
  try {
    console.table = rows => results.push(rows);
    await main(["list", "--github"]);
    await main(["list", "--github", "--state", "lista"]);
  } finally {
    console.table = table;
  }
  expect(results[0]).toHaveLength(3);
  expect(results[1]).toHaveLength(1);
  expect(results[1][0]).toMatchObject({ ID: "TASK-001", Local: "pendiente", GitHub: "lista" });
  expect(read("TASK-001")).toBe(original);
});
