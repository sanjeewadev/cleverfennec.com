import path from "node:path";
import fs from "node:fs";
import { repoRoot, todayUtc, getGitBranch, loadState } from "./core.mjs";

const state = loadState();
const branch = getGitBranch();
if (branch === state.repository?.production_branch && process.env.AI_MEMORY_ALLOW_MAIN !== "1") {
  console.error(`Refusing to create an AI session note on production branch '${branch}'. Switch to '${state.repository?.development_branch}' or explicitly set AI_MEMORY_ALLOW_MAIN=1 if intentional.`);
  process.exit(1);
}

const title = process.argv.slice(2).join(" ").trim();
if (!title) {
  console.error('Usage: npm run ai:session -- "Short session title"');
  process.exit(1);
}

const slug = title
  .toLowerCase()
  .normalize("NFKD")
  .replace(/[^a-z0-9]+/g, "-")
  .replace(/^-+|-+$/g, "")
  .slice(0, 60) || "session";

const date = todayUtc();
const dir = path.join(repoRoot, ".ai", "sessions");
fs.mkdirSync(dir, { recursive: true });
let file = path.join(dir, `${date}-${slug}.md`);
let counter = 2;
while (fs.existsSync(file)) file = path.join(dir, `${date}-${slug}-${counter++}.md`);

const content = `# Session — ${title}\n\n**Date:** ${date}  \n**Type:** substantial project session\n\n## Goal\n\nDescribe the goal only if this session is worth preserving.\n\n## Durable changes\n\n- None recorded yet.\n\n## Decisions\n\n- None recorded yet. Durable decisions belong in \`.ai/decisions.md\` too.\n\n## Follow-up\n\n- None recorded yet.\n\n> Session notes are supporting history, not the primary source of truth. Update status/state/decisions/architecture as appropriate.\n`;
fs.writeFileSync(file, content, "utf8");
console.log(`Created ${path.relative(repoRoot, file).replaceAll(path.sep, "/")}`);
