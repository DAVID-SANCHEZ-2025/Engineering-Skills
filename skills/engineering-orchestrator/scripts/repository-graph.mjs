import { createHash, randomUUID } from "node:crypto";
import { lstatSync, readdirSync, readFileSync, realpathSync, renameSync, writeFileSync, unlinkSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, posix } from "node:path";

const CACHE_VERSION = 1;
const excluded = new Set(["node_modules", "dist", "build", "coverage", "vendor", "out"]);
const loaders = { ".js": "jsx", ".jsx": "jsx", ".mjs": "js", ".cjs": "js",
  ".ts": "ts", ".tsx": "tsx", ".mts": "ts", ".cts": "ts" };
const extensions = Object.keys(loaders);
const MAX_FILE_SIZE = 2 * 1024 * 1024;

function included(path) {
  return path.split("/").every(part => part && !excluded.has(part) &&
    ([".github", ".agents", ".claude"].includes(part) || !part.startsWith(".")));
}

function inventory(root) {
  try {
    const result = Bun.spawnSync(["git", "ls-files", "--cached", "--others", "--exclude-standard", "-z"], {
      cwd: root, stderr: "ignore",
    });
    if (result.exitCode === 0) {
      return { mode: "git", paths: [...new Set(result.stdout.toString().split("\0"))].filter(included) };
    }
  } catch {
    // The launcher may deny subprocesses. A local traversal still works.
  }
  const paths = [];
  function walk(prefix) {
    for (const entry of readdirSync(join(root, prefix), { withFileTypes: true })) {
      const path = prefix + entry.name;
      if (!included(path)) continue;
      if (entry.isDirectory()) walk(path + "/");
      else if (entry.isFile()) paths.push(path);
    }
  }
  walk("");
  return { mode: "filesystem", paths };
}

function cacheFile(root) {
  const key = createHash("sha256").update(root).digest("hex").slice(0, 24);
  return join(tmpdir(), "engineering-skills-graph-" + key + ".json");
}

function readCache(path) {
  try {
    if (lstatSync(path).isFile()) {
      const cache = JSON.parse(readFileSync(path, "utf8"));
      if (cache.version === CACHE_VERSION && cache.files) return cache.files;
    }
  } catch {
    // Missing, inaccessible and incompatible caches can be rebuilt.
  }
  return {};
}

function saveCache(path, files) {
  const temp = path + "." + randomUUID() + ".tmp";
  try {
    writeFileSync(temp, JSON.stringify({ version: CACHE_VERSION, files }), { flag: "wx", mode: 0o600 });
    renameSync(temp, path);
  } catch (error) {
    if (error.code !== "EEXIST") {
      try { unlinkSync(temp); } catch {}
    }
    throw error;
  }
}

function resolveFile(candidate, files) {
  if (candidate === ".." || candidate.startsWith("../") || posix.isAbsolute(candidate)) return null;
  if (files.has(candidate)) return candidate;
  const ext = posix.extname(candidate);
  const typescriptAlternatives = { ".js": [".ts", ".tsx"], ".mjs": [".mts"], ".cjs": [".cts"] };
  for (const suffix of typescriptAlternatives[ext] ?? []) {
    const path = candidate.slice(0, -ext.length) + suffix;
    if (files.has(path)) return path;
  }
  for (const suffix of [...extensions, ".json"]) {
    if (files.has(candidate + suffix)) return candidate + suffix;
    const index = posix.join(candidate, "index" + suffix);
    if (files.has(index)) return index;
  }
  return null;
}

function createResolver(root, files) {
  const configs = new Map();
  function getConfig(dir) {
    if (configs.has(dir)) return configs.get(dir);
    const path = posix.join(dir, "tsconfig.json");
    let config = null;
    if (files.has(path)) {
      try {
        const options = Bun.JSONC.parse(readFileSync(join(root, path), "utf8")).compilerOptions;
        config = { base: posix.join(dir, options?.baseUrl ?? "."), aliases: Object.entries(options?.paths ?? {}) };
      } catch {
        // Leave unsupported configurations as unresolved specifiers.
      }
    }
    if (!config && dir !== ".") config = getConfig(posix.dirname(dir));
    configs.set(dir, config);
    return config;
  }

  return (from, specifier) => {
    if (specifier.startsWith("#") || /^(?:[a-z][a-z0-9+.-]*:|\/)/i.test(specifier)) return null;
    const request = specifier.split(/[?#]/)[0];
    const dir = posix.dirname(from);
    if (request.startsWith(".")) return resolveFile(posix.join(dir, request), files);
    const config = getConfig(dir);
    if (!config) return null;
    for (const [pattern, destinations] of config.aliases) {
      if (!Array.isArray(destinations)) continue;
      const star = pattern.indexOf("*");
      const prefix = pattern.slice(0, star);
      const suffix = pattern.slice(star + 1);
      const matches = star < 0
        ? request === pattern
        : request.startsWith(prefix) && request.endsWith(suffix) && request.length >= prefix.length + suffix.length;
      if (!matches) continue;
      const wildcard = star < 0 ? "" : request.slice(prefix.length, request.length - suffix.length);
      for (const destination of destinations) {
        if (typeof destination !== "string" || posix.isAbsolute(destination) || /^[a-z]:/i.test(destination)) continue;
        const resolved = resolveFile(posix.join(config.base, destination.replace("*", wildcard)), files);
        if (resolved) return resolved;
      }
    }
    return null;
  };
}

function buildGraph(root) {
  const { mode, paths } = inventory(root);
  const allFiles = new Set();
  const scan = {};
  const cachePath = cacheFile(root);
  const previous = readCache(cachePath);
  const transpilers = new Map();
  let read = 0;
  let reused = 0;
  let skipped = 0;
  for (const path of paths.sort()) {
    let info;
    try { info = lstatSync(join(root, path), { bigint: true }); }
    catch (error) { if (error.code === "ENOENT") continue; throw error; }
    if (!info.isFile()) continue;
    allFiles.add(path);
    const loader = loaders[posix.extname(path)];
    if (!loader) continue;
    if (info.size > MAX_FILE_SIZE) {
      skipped++;
      continue;
    }
    const fingerprint = [info.size, info.mtimeNs, info.ctimeNs].join(":");
    const saved = previous[path];
    if (saved?.fingerprint === fingerprint && Array.isArray(saved.imports)) {
      scan[path] = saved;
      reused++;
      continue;
    }
    try {
      if (!transpilers.has(loader)) transpilers.set(loader, new Bun.Transpiler({ loader }));
      const code = readFileSync(join(root, path), "utf8");
      const imports = [...new Set(transpilers.get(loader).scanImports(code)
        .map(entry => typeof entry.path === "string" ? entry.path.replace(/[?].*$/, "") : null)
        .filter(specifier => typeof specifier === "string" && /^[\w@./#-][\w@./#?=+&-]{0,299}$/.test(specifier)))];
      scan[path] = { fingerprint, imports };
      read++;
    } catch {
      skipped++;
    }
  }
  if (read || Object.keys(previous).length !== Object.keys(scan).length) saveCache(cachePath, scan);

  const resolveImport = createResolver(root, allFiles);
  const outgoing = new Map();
  const incoming = new Map();
  let unresolved = 0;
  let edges = 0;
  for (const [from, file] of Object.entries(scan)) {
    const targets = new Set();
    for (const specifier of file.imports) {
      const target = resolveImport(from, specifier);
      if (target) targets.add(target);
      else unresolved++;
    }
    outgoing.set(from, targets);
    for (const target of targets) {
      if (!incoming.has(target)) incoming.set(target, new Set());
      incoming.get(target).add(from);
      edges++;
    }
  }
  return { allFiles, outgoing, incoming, mode, read, reused, skipped, unresolved, edges, cachePath };
}

function reachable(index, seeds, depth, limit) {
  const seen = new Set(seeds);
  const queue = seeds.map(path => ({ path, level: 0 }));
  const results = [];
  for (const { path, level } of queue) {
    if (level >= depth) continue;
    for (const next of [...(index.get(path) ?? [])].sort()) {
      if (seen.has(next)) continue;
      if (results.length === limit) return { paths: results, truncated: true };
      const item = { path: next, level: level + 1 };
      queue.push(item);
      results.push(item);
      seen.add(next);
    }
  }
  return { paths: results, truncated: false };
}

function query(graph, input, depth) {
  const term = posix.normalize(input.replaceAll("\\", "/")).replace(/\/$/, "");
  if (term === "." || term === ".." || term.startsWith("../") || posix.isAbsolute(term)) throw new Error("Indica una ruta relativa del repositorio.");
  let candidates = graph.allFiles.has(term)
    ? [term]
    : [...graph.allFiles].filter(path => path.startsWith(term + "/") && graph.outgoing.has(path));
  if (!candidates.length) {
    const matches = [...graph.allFiles].filter(path => path.endsWith("/" + term));
    candidates = matches.length === 1 ? matches : [];
    if (!candidates.length) {
      const hints = matches.slice(0, 12);
      throw new Error(hints.length ? "Hay varias coincidencias. Usa una ruta exacta:\n" + hints.join("\n") : "No se encontró la ruta en el índice.");
    }
  }
  const seeds = candidates.slice(0, 12);
  return { seeds, otherSeeds: candidates.length - seeds.length,
    dependencies: reachable(graph.outgoing, seeds, depth, 25),
    consumers: reachable(graph.incoming, seeds, depth, 25) };
}

const [action = "summary", target, depthArgument] = Bun.argv.slice(2);
try {
  const depth = depthArgument === undefined ? 1 : Number(depthArgument);
  if (!["summary", "update", "query"].includes(action) || (action === "query" && !target) ||
      !Number.isInteger(depth) || depth < 1 || depth > 3) {
    throw new Error("Uso desde la raíz: bun <script> summary | update | query <ruta> [1-3]");
  }
  const graph = buildGraph(realpathSync(process.cwd()));
  const stats = { inventory: graph.mode, files: graph.allFiles.size, indexed: graph.outgoing.size,
    edges: graph.edges, unresolvedOrExternal: graph.unresolved, skipped: graph.skipped,
    read: graph.read, reused: graph.reused, cache: graph.cachePath };
  if (action === "query") {
    console.log(JSON.stringify({ ...query(graph, target, depth), stats }, null, 2));
  } else {
    const groups = new Map();
    for (const path of graph.allFiles) {
      const key = path.includes("/") ? path.split("/")[0] : "(raíz)";
      groups.set(key, (groups.get(key) ?? 0) + 1);
    }
    console.log(JSON.stringify({ ...stats, directories: [...groups].sort((a, b) => b[1] - a[1]).slice(0, 15) }, null, 2));
  }
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
