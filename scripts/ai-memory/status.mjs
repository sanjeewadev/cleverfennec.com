import { loadState, getGitBranch, getGitHead, gitIsDirty, exists, safeJson, buildSnapshot, compareSnapshot } from "./core.mjs";

const state = loadState();
const branch = getGitBranch();
const head = getGitHead();
const dirty = gitIsDirty();

function value(v, fallback = "unknown") { return v === undefined || v === null || v === "" ? fallback : v; }

console.log("\nClever Fennec — AI project status\n");
console.log(`Project:        ${value(state.project?.name)}`);
console.log(`Business:       ${value(state.business?.stage)} (${state.business?.model_validated ? "validated" : "not yet validated"})`);
console.log(`Website:        ${value(state.website?.development_status)} — phase ${value(state.website?.completed_phases)}/${value(state.website?.planned_phases)}`);
console.log(`AI memory:      phase ${value(state.ai_memory?.phase)}/${value(state.ai_memory?.total_phases)} — ${value(state.ai_memory?.status)}`);
console.log(`Priority:       ${value(state.current_priority?.summary)}`);
console.log(`Contact:        ${value(state.website?.current_contact_email)}`);
console.log(`Indexing:       ${state.website?.indexing_enabled ? "enabled" : "disabled"}`);
console.log(`Git branch:     ${value(branch, "not detected")}`);
console.log(`Git HEAD:       ${head ? head.slice(0, 12) : "not detected"}`);
console.log(`Working tree:   ${dirty === null ? "not detected" : dirty ? "has changes" : "clean"}`);
console.log(`State updated:  ${value(state.last_updated)}`);

if (exists(".ai/baseline.json")) {
  try {
    const baseline = safeJson(".ai/baseline.json");
    const drift = compareSnapshot(baseline, buildSnapshot());
    console.log(`Memory review:  ${drift.length ? `${drift.length} watched change(s) need review` : "baseline current"}`);
  } catch {
    console.log("Memory review:  baseline unreadable — run npm run ai:check");
  }
} else {
  console.log("Memory review:  baseline not initialized — run npm run ai:snapshot");
}
console.log("");
