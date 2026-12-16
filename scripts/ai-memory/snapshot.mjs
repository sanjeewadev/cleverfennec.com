import { buildSnapshot, write, getGitBranch, loadState } from "./core.mjs";

const state = loadState();
const branch = getGitBranch();
const production = state.repository?.production_branch;
const development = state.repository?.development_branch;

if (branch === production && process.env.AI_MEMORY_ALLOW_MAIN !== "1") {
  console.error(`Refusing to refresh AI-memory baseline on production branch '${production}'. Switch to '${development}' or explicitly set AI_MEMORY_ALLOW_MAIN=1 if this is intentional.`);
  process.exit(1);
}

const snapshot = buildSnapshot();
write(".ai/baseline.json", JSON.stringify(snapshot, null, 2) + "\n");
console.log(`AI-memory review baseline written to .ai/baseline.json (${Object.keys(snapshot.files).length} watched files, ${snapshot.routes.length} routes).`);
console.log("This command does not decide whether semantic memory is correct. Run it only after reviewing the project changes and updating relevant .ai files.");
