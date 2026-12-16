import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import childProcess from "node:child_process";

export const repoRoot = process.cwd();

export const requiredMemoryFiles = [
  "AGENTS.md",
  ".ai/README.md",
  ".ai/project.md",
  ".ai/business.md",
  ".ai/rules.md",
  ".ai/architecture.md",
  ".ai/decisions.md",
  ".ai/roadmap.md",
  ".ai/status.md",
  ".ai/lessons.md",
  ".ai/maintenance.md",
  ".ai/fresh-session-test.md",
  ".ai/state.yaml",
];

export const watchedFiles = [
  "AGENTS.md",
  "package.json",
  "next.config.ts",
  "src/app/layout.tsx",
  "src/lib/site.ts",
  "src/lib/contact.ts",
  "src/lib/home-content.ts",
  "src/lib/service-details.ts",
  "src/lib/project-details.ts",
  "src/lib/industry-details.ts",
  "src/lib/industry-landing.ts",
  ".ai/README.md",
  ".ai/project.md",
  ".ai/business.md",
  ".ai/rules.md",
  ".ai/architecture.md",
  ".ai/decisions.md",
  ".ai/roadmap.md",
  ".ai/status.md",
  ".ai/lessons.md",
  ".ai/maintenance.md",
  ".ai/fresh-session-test.md",
  ".ai/state.yaml",
  "scripts/ai-memory/core.mjs",
  "scripts/ai-memory/check.mjs",
  "scripts/ai-memory/status.mjs",
  "scripts/ai-memory/snapshot.mjs",
  "scripts/ai-memory/session.mjs",
  ".github/workflows/ai-memory.yml",
];

export function exists(rel) {
  return fs.existsSync(path.join(repoRoot, rel));
}

export function read(rel) {
  return fs.readFileSync(path.join(repoRoot, rel), "utf8");
}

export function write(rel, content) {
  const target = path.join(repoRoot, rel);
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.writeFileSync(target, content, "utf8");
}

export function gitBlobShaBuffer(buffer) {
  const header = Buffer.from(`blob ${buffer.length}\0`, "utf8");
  return crypto.createHash("sha1").update(header).update(buffer).digest("hex");
}

export function normalizeTextForFingerprint(buffer) {
  // All watched files are UTF-8 text. Normalize checkout-only CRLF differences
  // so Windows and Linux agree when Git itself is unavailable.
  return Buffer.from(buffer.toString("utf8").replace(/\r\n/g, "\n"), "utf8");
}

export function gitBlobShaFile(rel) {
  const absolute = path.join(repoRoot, rel);

  // Prefer Git's own clean-filter-aware object hashing. On Windows this makes a
  // CRLF working-tree checkout compare equal to the LF blob stored in Git.
  try {
    const hash = childProcess.execFileSync(
      "git",
      ["hash-object", `--path=${rel.replaceAll(path.sep, "/")}`, rel],
      { cwd: repoRoot, encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] },
    ).trim();
    if (/^[0-9a-f]{40}$/.test(hash)) return hash;
  } catch {
    // Fall through for packaged/non-Git contexts.
  }

  return gitBlobShaBuffer(normalizeTextForFingerprint(fs.readFileSync(absolute)));
}

export function todayUtc() {
  return new Date().toISOString().slice(0, 10);
}

export function parseScalar(raw) {
  const value = raw.trim();
  if (value === "") return "";
  if (value === "true") return true;
  if (value === "false") return false;
  if (value === "null" || value === "~") return null;
  if (/^-?\d+(?:\.\d+)?$/.test(value)) return Number(value);
  if ((value.startsWith('"') && value.endsWith('"')) || (value.startsWith("'") && value.endsWith("'"))) {
    if (value.startsWith('"')) {
      try { return JSON.parse(value); } catch { return value.slice(1, -1); }
    }
    return value.slice(1, -1).replace(/''/g, "'");
  }
  return value;
}

function countIndent(line) {
  const match = line.match(/^ */);
  return match ? match[0].length : 0;
}

function splitKeyValue(text) {
  const idx = text.indexOf(":");
  if (idx < 0) throw new Error(`Invalid YAML line: ${text}`);
  return [text.slice(0, idx).trim(), text.slice(idx + 1).trim()];
}

export function parseSimpleYaml(source) {
  const lines = source
    .split(/\r?\n/)
    .map((raw, lineNo) => ({ raw, lineNo: lineNo + 1 }))
    .filter(({ raw }) => raw.trim() && !raw.trimStart().startsWith("#"));

  for (const { raw, lineNo } of lines) {
    if (raw.includes("\t")) throw new Error(`Tabs are not allowed in state YAML (line ${lineNo}).`);
  }

  function parseBlock(index, indent) {
    if (index >= lines.length) return [null, index];
    const first = lines[index].raw;
    if (countIndent(first) < indent) return [null, index];
    const isArray = first.trimStart().startsWith("- ") || first.trim() === "-";
    const out = isArray ? [] : {};

    while (index < lines.length) {
      const { raw, lineNo } = lines[index];
      const currentIndent = countIndent(raw);
      if (currentIndent < indent) break;
      if (currentIndent > indent) throw new Error(`Unexpected indentation in state YAML (line ${lineNo}).`);
      const trimmed = raw.trim();

      if (isArray) {
        if (!trimmed.startsWith("-")) break;
        const rest = trimmed.slice(1).trim();
        if (!rest) {
          const [nested, next] = parseBlock(index + 1, indent + 2);
          out.push(nested);
          index = next;
          continue;
        }
        if (rest.includes(":")) {
          const item = {};
          const [key, rawValue] = splitKeyValue(rest);
          if (!key) throw new Error(`Missing YAML key (line ${lineNo}).`);
          if (rawValue) {
            item[key] = parseScalar(rawValue);
            index += 1;
          } else {
            const [nested, next] = parseBlock(index + 1, indent + 2);
            item[key] = nested;
            index = next;
          }
          while (index < lines.length && countIndent(lines[index].raw) === indent + 2 && !lines[index].raw.trimStart().startsWith("- ")) {
            const { raw: childRaw, lineNo: childLine } = lines[index];
            const [childKey, childValue] = splitKeyValue(childRaw.trim());
            if (!childKey) throw new Error(`Missing YAML key (line ${childLine}).`);
            if (childValue) {
              item[childKey] = parseScalar(childValue);
              index += 1;
            } else {
              const [nested, next] = parseBlock(index + 1, indent + 4);
              item[childKey] = nested;
              index = next;
            }
          }
          out.push(item);
          continue;
        }
        out.push(parseScalar(rest));
        index += 1;
        continue;
      }

      if (trimmed.startsWith("- ")) break;
      const [key, rawValue] = splitKeyValue(trimmed);
      if (!key) throw new Error(`Missing YAML key (line ${lineNo}).`);
      if (Object.prototype.hasOwnProperty.call(out, key)) throw new Error(`Duplicate YAML key '${key}' (line ${lineNo}).`);
      if (rawValue) {
        out[key] = parseScalar(rawValue);
        index += 1;
      } else {
        if (index + 1 >= lines.length || countIndent(lines[index + 1].raw) <= indent) {
          out[key] = null;
          index += 1;
        } else {
          const [nested, next] = parseBlock(index + 1, indent + 2);
          out[key] = nested;
          index = next;
        }
      }
    }
    return [out, index];
  }

  const [result, next] = parseBlock(0, 0);
  if (next !== lines.length) throw new Error(`Could not parse state YAML near line ${lines[next]?.lineNo ?? "unknown"}.`);
  return result;
}

export function loadState() {
  if (!exists(".ai/state.yaml")) throw new Error("Missing .ai/state.yaml");
  return parseSimpleYaml(read(".ai/state.yaml"));
}

export function getGitBranch() {
  try {
    return childProcess.execFileSync("git", ["branch", "--show-current"], { cwd: repoRoot, encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }).trim() || null;
  } catch {
    return null;
  }
}

export function getGitHead() {
  try {
    return childProcess.execFileSync("git", ["rev-parse", "HEAD"], { cwd: repoRoot, encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }).trim() || null;
  } catch {
    return null;
  }
}

export function gitIsDirty() {
  try {
    const output = childProcess.execFileSync("git", ["status", "--porcelain"], { cwd: repoRoot, encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] });
    return Boolean(output.trim());
  } catch {
    return null;
  }
}

function walk(dir) {
  if (!fs.existsSync(dir)) return [];
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walk(full));
    else out.push(full);
  }
  return out;
}

export function discoverAppRoutes() {
  const appDir = path.join(repoRoot, "src", "app");
  const pages = walk(appDir).filter((file) => path.basename(file) === "page.tsx" || path.basename(file) === "page.js" || path.basename(file) === "page.jsx");
  return pages.map((file) => {
    const relDir = path.relative(appDir, path.dirname(file)).replaceAll(path.sep, "/");
    const parts = relDir === "" ? [] : relDir.split("/").filter((part) => !(part.startsWith("(") && part.endsWith(")")));
    return "/" + parts.join("/");
  }).sort();
}

export function buildSnapshot() {
  const files = {};
  for (const rel of watchedFiles) {
    if (exists(rel)) files[rel] = gitBlobShaFile(rel);
  }
  const state = loadState();
  return {
    schema_version: 2,
    fingerprint: "git-clean-blob-sha1",
    generated_at: new Date().toISOString(),
    reviewed_state_last_updated: state.last_updated ?? null,
    git_head: getGitHead(),
    files,
    routes: discoverAppRoutes(),
  };
}

export function compareSnapshot(baseline, current) {
  const changes = [];
  const oldFiles = baseline?.files ?? {};
  const newFiles = current?.files ?? {};
  const all = new Set([...Object.keys(oldFiles), ...Object.keys(newFiles)]);
  for (const rel of [...all].sort()) {
    if (!(rel in oldFiles)) changes.push({ type: "added", path: rel });
    else if (!(rel in newFiles)) changes.push({ type: "removed", path: rel });
    else if (oldFiles[rel] !== newFiles[rel]) changes.push({ type: "changed", path: rel });
  }
  const oldRoutes = JSON.stringify(baseline?.routes ?? []);
  const newRoutes = JSON.stringify(current?.routes ?? []);
  if (oldRoutes !== newRoutes) changes.push({ type: "changed", path: "route inventory" });
  return changes;
}

export function safeJson(rel) {
  return JSON.parse(read(rel));
}
