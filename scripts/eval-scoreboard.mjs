// Turns a `dudee eval` results file into site/evals.json, the scoreboard the landing page shows.
// usage: node scripts/eval-scoreboard.mjs <results.json> [--out site/evals.json]
// The page only ever shows numbers from a real run: this file is generated, never hand-edited.
import fs from "node:fs";
import path from "node:path";

const args = process.argv.slice(2);
const file = args.find((a) => !a.startsWith("--"));
const outIdx = args.indexOf("--out");
const out = outIdx >= 0 ? args[outIdx + 1] : "site/evals.json";
if (!file) {
  console.error("usage: node scripts/eval-scoreboard.mjs <results.json> [--out site/evals.json]");
  process.exit(1);
}

const results = JSON.parse(fs.readFileSync(file, "utf8"));
if (!Array.isArray(results) || !results.length) throw new Error(`${file} holds no results`);

const titles = { "content-creator": "Content Creator", "social-media-manager": "Social Media Manager", "marketing-manager": "Marketing Manager" };
const roles = new Map();
for (const r of results) {
  if (!roles.has(r.pack)) roles.set(r.pack, new Map());
  const skills = roles.get(r.pack);
  if (!skills.has(r.skill)) skills.set(r.skill, []);
  skills.get(r.skill).push({
    id: r.caseId,
    passed: r.passed,
    score: Math.round(r.score * 100),
    error: r.error ?? null,
    // the judge's reasons for anything short of full marks, so a reader can see why
    notes: (r.rubric ?? []).filter((s) => s.score < 2).map((s) => s.reason),
    failedChecks: (r.checks ?? []).filter((c) => !c.ok).map((c) => c.name),
  });
}

const passed = results.filter((r) => r.passed).length;
const mean = Math.round((results.reduce((a, r) => a + r.score, 0) / results.length) * 100);
const usd = results.reduce((a, r) => a + (r.usd ?? 0), 0);
const stamp = path.basename(file).match(/^(\d{4}-\d{2}-\d{2})/)?.[1] ?? new Date().toISOString().slice(0, 10);

const board = {
  generatedFrom: path.basename(file),
  date: stamp,
  model: results[0].model,
  judge: process.env.EVAL_JUDGE ?? null,
  cases: results.length,
  passed,
  meanScore: mean,
  costUsd: Math.round(usd * 100) / 100,
  roles: [...roles].map(([pack, skills]) => ({
    pack,
    title: titles[pack] ?? pack,
    skills: [...skills].map(([skill, cases]) => ({ skill, cases })),
  })),
};

fs.mkdirSync(path.dirname(out), { recursive: true });
fs.writeFileSync(out, JSON.stringify(board, null, 2) + "\n");
console.log(`${out}: ${passed}/${results.length} passed, mean ${mean}%, from ${board.generatedFrom}`);
