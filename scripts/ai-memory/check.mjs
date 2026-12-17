import {
  requiredMemoryFiles,
  exists,
  read,
  loadState,
  safeJson,
  discoverAppRoutes,
  buildSnapshot,
  compareSnapshot,
  getGitBranch,
  gitBlobShaBuffer,
  normalizeTextForFingerprint,
} from "./core.mjs";

const errors = [];
const warnings = [];
const passes = [];

function pass(message) { passes.push(message); }
function warn(message) { warnings.push(message); }
function fail(message) { errors.push(message); }
function expect(condition, ok, bad) {
  if (condition) pass(ok);
  else fail(bad);
}

function get(obj, path) {
  return path.split(".").reduce((value, key) => value?.[key], obj);
}


// The fallback fingerprint path must be invariant to checkout-only CRLF/LF changes.
const lfFingerprint = gitBlobShaBuffer(normalizeTextForFingerprint(Buffer.from("alpha\nbeta\n", "utf8")));
const crlfFingerprint = gitBlobShaBuffer(normalizeTextForFingerprint(Buffer.from("alpha\r\nbeta\r\n", "utf8")));
expect(lfFingerprint === crlfFingerprint, "Fingerprint fallback is CRLF/LF invariant", "Fingerprint fallback must normalize CRLF/LF line endings");

for (const rel of requiredMemoryFiles) {
  expect(exists(rel), `Required file exists: ${rel}`, `Missing required AI-memory file: ${rel}`);
}

let state = null;
try {
  state = loadState();
  pass(".ai/state.yaml parses with the supported YAML subset");
} catch (error) {
  fail(`Cannot parse .ai/state.yaml: ${error.message}`);
}

if (state) {
  const requiredState = [
    "schema_version",
    "last_updated",
    "project.name",
    "project.domain",
    "repository.production_branch",
    "repository.development_branch",
    "technology.framework",
    "technology.framework_version",
    "technology.react_version",
    "business.stage",
    "business.model_validated",
    "website.development_status",
    "website.completed_phases",
    "website.planned_phases",
    "website.indexing_enabled",
    "website.contact_backend",
    "website.current_contact_email",
    "ai_memory.phase",
    "ai_memory.total_phases",
    "current_priority.summary",
  ];
  for (const key of requiredState) {
    expect(get(state, key) !== undefined && get(state, key) !== null && get(state, key) !== "", `State key present: ${key}`, `Missing/empty state key: ${key}`);
  }

  expect(state.schema_version === 1, "State schema version is 1", `Unsupported state schema_version: ${state.schema_version}`);
  expect(/^\d{4}-\d{2}-\d{2}$/.test(String(state.last_updated)), "State last_updated uses YYYY-MM-DD", "state.last_updated must use YYYY-MM-DD");
  expect(Number.isInteger(state.website.completed_phases) && Number.isInteger(state.website.planned_phases) && state.website.completed_phases >= 0 && state.website.planned_phases > 0 && state.website.completed_phases <= state.website.planned_phases, "Website phase counts are internally valid", "website phase counts must be non-negative integers and completed_phases cannot exceed planned_phases");
  expect(typeof state.business.model_validated === "boolean", "Business validation flag is boolean", "business.model_validated must be boolean");
  expect(typeof state.website.indexing_enabled === "boolean", "Indexing flag is boolean", "website.indexing_enabled must be boolean");
  expect(typeof state.website.contact_backend === "boolean", "Contact-backend flag is boolean", "website.contact_backend must be boolean");
  expect(Number.isInteger(state.ai_memory.phase) && Number.isInteger(state.ai_memory.total_phases) && state.ai_memory.phase >= 1 && state.ai_memory.phase <= state.ai_memory.total_phases, "AI-memory phase counts are internally valid", "ai_memory phase/total_phases must be valid integers");
  expect(Array.isArray(state.business.public_services) && state.business.public_services.length > 0, "Public services are represented as a non-empty list", "business.public_services must be a non-empty list");
  expect(Array.isArray(state.portfolio) && state.portfolio.length > 0, "Portfolio state is represented as a non-empty list", "portfolio must be a non-empty list");
  expect(state.repository.production_branch !== state.repository.development_branch, "Production and development branches are distinct", "Production and development branches must be distinct");
  expect(state.guardrails?.store_secrets_in_ai_memory === false, "Secret-storage guardrail is disabled", "guardrails.store_secrets_in_ai_memory must be false");

  if (exists("package.json")) {
    try {
      const pkg = safeJson("package.json");
      expect(pkg.dependencies?.next === state.technology.framework_version, "Next.js version matches package.json", `State Next.js version ${state.technology.framework_version} does not match package.json ${pkg.dependencies?.next}`);
      expect(pkg.dependencies?.react === state.technology.react_version, "React version matches package.json", `State React version ${state.technology.react_version} does not match package.json ${pkg.dependencies?.react}`);
      for (const script of ["ai:check", "ai:status", "ai:snapshot", "ai:session"]) {
        expect(Boolean(pkg.scripts?.[script]), `package.json includes ${script}`, `package.json is missing script ${script}`);
      }
    } catch (error) {
      fail(`package.json is not valid JSON: ${error.message}`);
    }
  }

  if (exists("src/lib/contact.ts")) {
    const contact = read("src/lib/contact.ts");
    const fallback = contact.match(/configuredEmail\s*\|\|\s*["']([^"']+)["']/)?.[1];
    if (fallback) expect(fallback === state.website.current_contact_email, "Contact fallback email matches state", `Contact fallback '${fallback}' does not match state '${state.website.current_contact_email}'`);
    else warn("Could not mechanically detect the fallback contact email in src/lib/contact.ts");
  }

  if (exists("src/app/layout.tsx")) {
    const layout = read("src/app/layout.tsx");
    const noindex = /robots\s*:\s*\{[^}]*index\s*:\s*false[^}]*follow\s*:\s*false/s.test(layout);
    if (state.website.indexing_enabled === false) expect(noindex, "Noindex implementation matches state", "State says indexing is disabled, but root noindex/nofollow was not detected");
    if (state.website.indexing_enabled === true && noindex) fail("State says indexing is enabled, but root metadata still contains noindex/nofollow");
  }

  if (exists("src/lib/home-content.ts")) {
    const home = read("src/lib/home-content.ts");
    const concepts = state.portfolio ?? [];
    for (const item of concepts) {
      if (item?.id && item?.status === "independent concept") {
        expect(home.includes(`id: \"${item.id}\"`) && home.includes('kind: "Independent concept"'), `Concept status is represented in source: ${item.id}`, `Could not confirm independent-concept status for ${item.id} in src/lib/home-content.ts`);
      }
    }
  }

  const branch = getGitBranch();
  if (branch) {
    if (branch === state.repository.production_branch) warn(`You are on production branch '${branch}'. AI memory writes should normally happen on '${state.repository.development_branch}'.`);
    else if (branch === state.repository.development_branch) pass(`Current Git branch is expected development branch: ${branch}`);
    else warn(`Current Git branch is '${branch}', while documented development branch is '${state.repository.development_branch}'.`);
  } else {
    warn("Git branch could not be detected (this is okay in some packaged/CI contexts).");
  }
}

for (const rel of [
  "scripts/ai-memory/core.mjs",
  "scripts/ai-memory/check.mjs",
  "scripts/ai-memory/status.mjs",
  "scripts/ai-memory/snapshot.mjs",
  "scripts/ai-memory/session.mjs",
  ".github/workflows/ai-memory.yml",
]) {
  expect(exists(rel), `Maintenance tool exists: ${rel}`, `Missing maintenance tool: ${rel}`);
}

// Fail only on high-confidence secret/token signatures; ordinary words like "password" are not enough.
for (const rel of requiredMemoryFiles.filter((file) => file.startsWith(".ai/") && exists(file))) {
  const body = read(rel);
  const secretPatterns = [
    /-----BEGIN [A-Z ]*PRIVATE KEY-----/,
    /\bghp_[A-Za-z0-9]{30,}\b/,
    /\bgithub_pat_[A-Za-z0-9_]{30,}\b/,
    /\bAKIA[0-9A-Z]{16}\b/,
    /\bxox[baprs]-[A-Za-z0-9-]{20,}\b/,
  ];
  expect(!secretPatterns.some((pattern) => pattern.test(body)), `No high-confidence secret signature detected: ${rel}`, `Possible secret/token material detected in ${rel}`);
}

if (exists("AGENTS.md")) {
  const agents = read("AGENTS.md");
  expect(agents.includes("Clever Fennec Studio — AI Working Agreement"), "AGENTS.md includes Clever Fennec memory protocol", "AGENTS.md is missing the Clever Fennec memory protocol");
  expect(agents.includes("<!-- BEGIN:nextjs-agent-rules -->") && agents.includes("<!-- END:nextjs-agent-feedback -->"), "AGENTS.md preserves Next.js-generated agent blocks", "AGENTS.md is missing one or more expected Next.js agent blocks");
  expect(agents.includes(".ai/maintenance.md"), "AGENTS.md references maintenance protocol", "AGENTS.md should reference .ai/maintenance.md");
}

if (exists(".ai/rules.md")) {
  const rules = read(".ai/rules.md");
  expect(rules.includes("`main`") && rules.includes("`dev`"), "Branch policy is documented in rules", "rules.md should document main/dev branch policy");
}

if (exists(".ai/architecture.md")) {
  const architecture = read(".ai/architecture.md");
  const routes = discoverAppRoutes();
  if (routes.length) {
    for (const route of routes) {
      expect(architecture.includes(`\`${route}\``), `Route documented: ${route}`, `Route '${route}' exists in src/app but is not documented in .ai/architecture.md`);
    }
  } else {
    warn("No src/app page routes were found; route-memory checks were skipped.");
  }
}

if (state && state.ai_memory?.phase === state.ai_memory?.total_phases) {
  const status = exists(".ai/status.md") ? read(".ai/status.md") : "";
  const roadmap = exists(".ai/roadmap.md") ? read(".ai/roadmap.md") : "";
  const memoryReadme = exists(".ai/README.md") ? read(".ai/README.md") : "";
  expect(/3 of 3/i.test(status) && /complete/i.test(status), "Status records completed AI-memory phase", "Completed AI-memory state must be reflected in .ai/status.md");
  expect(/Chat 1.*completed/i.test(roadmap) && /Chat 2.*completed/i.test(roadmap) && /Chat 3.*completed/i.test(roadmap), "Roadmap marks all three memory phases complete", "Roadmap must mark Chat 1, Chat 2 and Chat 3 complete");
  expect(state.current_priority?.type !== "ai_memory", "Current priority moved beyond AI-memory implementation", "AI-memory is complete but current_priority.type is still ai_memory");
  expect(memoryReadme.includes("fresh-session-test.md") && memoryReadme.includes("maintenance.md"), "Memory README documents maintenance and fresh-session audit files", "Memory README should document maintenance.md and fresh-session-test.md");
}

if (exists(".ai/baseline.json")) {
  try {
    const baseline = safeJson(".ai/baseline.json");
    expect(baseline.schema_version === 2 && baseline.fingerprint === "git-clean-blob-sha1", "Baseline uses cross-platform fingerprint format", `Unexpected baseline format: schema=${baseline.schema_version}, fingerprint=${baseline.fingerprint}`);
    const current = buildSnapshot();
    const drift = compareSnapshot(baseline, current);
    if (drift.length) {
      fail("AI-memory review baseline is stale. Review the listed changes, update semantic memory if needed, then run `npm run ai:snapshot`:\n  - " + drift.map((item) => `${item.type}: ${item.path}`).join("\n  - "));
    } else {
      pass("AI-memory baseline matches watched files and route inventory");
    }
  } catch (error) {
    fail(`Could not validate .ai/baseline.json: ${error.message}`);
  }
} else {
  fail("Missing .ai/baseline.json. After reviewing the installed memory, initialize it with `npm run ai:snapshot`.");
}

console.log("\nClever Fennec AI memory check\n");
for (const message of passes) console.log(`✓ ${message}`);
for (const message of warnings) console.log(`⚠ ${message}`);
for (const message of errors) console.error(`✗ ${message}`);
console.log(`\n${passes.length} passed, ${warnings.length} warning(s), ${errors.length} error(s).`);

if (errors.length) process.exitCode = 1;
