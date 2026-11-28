import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import YAML from "yaml";
import { generateText, type LanguageModel } from "ai";
import { Runtime } from "./runtime.js";
import { DEFAULT_CONFIG } from "./workspace.js";
import { costOf } from "./pricing.js";
import type { DudeConfig } from "./types.js";

/**
 * Evals: does an employee's skill produce work a person would accept?
 *
 * A pack keeps them in `<pack>/evals/<skill>.yaml`. Each case sets up a fresh workspace (company, memory,
 * files), runs one task with a real model, then scores what came back two ways:
 *   - checks: deterministic tests on the files written and the reply (exists, contains, word counts, tools used)
 *   - rubric: criteria a judge model scores 0 (missed), 1 (partly) or 2 (fully), with a reason
 *
 * Nothing leaves the sandbox: every action that needs approval (publishing, calls, paid generation,
 * messages) is refused, so a case measures the work itself, never side effects.
 */

export interface EvalCheck {
  /** What to look at: a file glob inside the employee's files folder (`drafts/*.md`), or `reply`. */
  target: string;
  /** Short label shown in reports; defaults to a description of the check. */
  name?: string;
  /** A failing must-check fails the case whatever the score. */
  must?: boolean;
  contains?: string[];
  /** At least one of these. */
  containsAny?: string[];
  notContains?: string[];
  /** Regular expressions (case-insensitive, multiline) the text must match. */
  matches?: string[];
  minWords?: number;
  maxWords?: number;
  /** For target `tools`: tool names that must have been called / must not have been called. */
  called?: string[];
  notCalled?: string[];
}

export interface EvalCase {
  id: string;
  /** The task, as the user would type it (a `/skill args` command or plain words). */
  prompt: string;
  setup?: {
    company?: DudeConfig["company"];
    goals?: string[];
    /** Facts already in the employee's memory. */
    memory?: string[];
    /** Files already in the employee's folder, path → content. */
    files?: Record<string, string>;
  };
  /** Answers given, in order, when the employee asks the user something. */
  answers?: string[];
  checks?: EvalCheck[];
  rubric: string[];
  /** Score needed to pass, 0–1. Default 0.8. */
  pass?: number;
}

export interface EvalSuite {
  pack: string;
  skill: string;
  file: string;
  /** What a great result looks like, given to the judge as context. */
  standard?: string;
  cases: EvalCase[];
}

export interface CheckResult {
  name: string;
  ok: boolean;
  must: boolean;
  detail?: string;
}

export interface RubricScore {
  criterion: string;
  score: 0 | 1 | 2;
  reason: string;
}

export interface EvalResult {
  pack: string;
  skill: string;
  caseId: string;
  model: string;
  passed: boolean;
  score: number;
  threshold: number;
  checks: CheckResult[];
  rubric: RubricScore[];
  reply: string;
  files: Record<string, string>;
  toolsCalled: string[];
  inputTokens: number;
  outputTokens: number;
  usd: number | null;
  ms: number;
  /** Set when the run needed more than one try. */
  attempts?: number;
  error?: string;
}

// ── loading ─────────────────────────────────────────────────────────────────

export function loadEvalSuites(packDir: string, packId: string): EvalSuite[] {
  const dir = path.join(packDir, "evals");
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith(".yaml") || f.endsWith(".yml"))
    .sort()
    .map((f) => parseSuite(path.join(dir, f), packId));
}

export function parseSuite(file: string, packId: string): EvalSuite {
  const raw = YAML.parse(fs.readFileSync(file, "utf8")) ?? {};
  const skill = String(raw.skill ?? path.basename(file).replace(/\.ya?ml$/, ""));
  if (!Array.isArray(raw.cases) || raw.cases.length === 0) throw new Error(`${file}: needs at least one case`);
  const ids = new Set<string>();
  const cases: EvalCase[] = raw.cases.map((c: any, i: number) => {
    const where = `${file} case ${c?.id ?? i + 1}`;
    if (!c?.id || !c?.prompt) throw new Error(`${where}: needs an id and a prompt`);
    if (ids.has(c.id)) throw new Error(`${where}: duplicate id`);
    ids.add(c.id);
    if (!Array.isArray(c.rubric) || c.rubric.length === 0) throw new Error(`${where}: needs a rubric`);
    for (const ch of c.checks ?? []) {
      if (!ch?.target) throw new Error(`${where}: every check needs a target`);
      for (const re of ch.matches ?? []) new RegExp(re, "im"); // throws on a bad pattern
    }
    return { ...c, id: String(c.id), prompt: String(c.prompt), rubric: c.rubric.map(String) } as EvalCase;
  });
  return { pack: packId, skill, file, standard: raw.standard ? String(raw.standard) : undefined, cases };
}

// ── deterministic checks ────────────────────────────────────────────────────

/** `drafts/*.md`, `posts/**`: * stays inside one folder, ** crosses folders. */
export function globToRegExp(glob: string) {
  let re = "";
  for (let i = 0; i < glob.length; i++) {
    const c = glob[i];
    if (c === "*" && glob[i + 1] === "*") {
      re += ".*";
      i++;
      if (glob[i + 1] === "/") i++;
    } else if (c === "*") re += "[^/]*";
    else if (c === "?") re += "[^/]";
    else re += c.replace(/[.+^${}()|[\]\\]/g, "\\$&");
  }
  return new RegExp(`^${re}$`, "i");
}

export function readTree(dir: string, rel = "", out: Record<string, string> = {}): Record<string, string> {
  if (!fs.existsSync(dir)) return out;
  for (const e of fs.readdirSync(path.join(dir, rel), { withFileTypes: true })) {
    const p = rel ? `${rel}/${e.name}` : e.name;
    if (e.isDirectory()) readTree(dir, p, out);
    else if (/\.(md|txt|csv|json|ya?ml|html?|tsx?|jsx?)$/i.test(e.name)) out[p] = fs.readFileSync(path.join(dir, p), "utf8");
  }
  return out;
}

const words = (s: string) => s.split(/\s+/).filter(Boolean).length;

export function runChecks(
  checks: EvalCheck[],
  ctx: { reply: string; files: Record<string, string>; seeded: Map<string, string>; toolsCalled: string[] }
): CheckResult[] {
  const results: CheckResult[] = [];
  for (const ch of checks) {
    const must = ch.must ?? false;
    const label = (what: string) => ch.name ?? `${ch.target}: ${what}`;
    if (ch.target === "tools") {
      for (const t of ch.called ?? []) results.push({ name: label(`calls ${t}`), ok: ctx.toolsCalled.includes(t), must });
      for (const t of ch.notCalled ?? []) results.push({ name: label(`never calls ${t}`), ok: !ctx.toolsCalled.includes(t), must });
      continue;
    }
    let text: string | null;
    let found: string;
    if (ch.target === "reply") {
      text = ctx.reply;
      found = "reply";
    } else {
      const re = globToRegExp(ch.target);
      // a file the employee wrote or changed (a seeded file left as it was doesn't count)
      const hits = Object.keys(ctx.files).filter((f) => re.test(f) && ctx.seeded.get(f) !== ctx.files[f]).sort();
      text = hits.length ? hits.map((f) => ctx.files[f]).join("\n\n") : null;
      found = hits.join(", ");
      results.push({ name: label("written"), ok: text !== null, must: true, detail: text === null ? "no matching file" : found });
      if (text === null) continue;
    }
    const lower = text.toLowerCase();
    for (const s of ch.contains ?? []) results.push({ name: label(`contains "${s}"`), ok: lower.includes(s.toLowerCase()), must });
    if (ch.containsAny?.length) {
      results.push({ name: label(`contains one of ${ch.containsAny.map((s) => `"${s}"`).join(", ")}`), ok: ch.containsAny.some((s) => lower.includes(s.toLowerCase())), must });
    }
    for (const s of ch.notContains ?? []) results.push({ name: label(`avoids "${s}"`), ok: !lower.includes(s.toLowerCase()), must });
    for (const m of ch.matches ?? []) results.push({ name: label(`matches /${m}/`), ok: new RegExp(m, "im").test(text), must });
    const n = words(text);
    if (ch.minWords !== undefined) results.push({ name: label(`at least ${ch.minWords} words`), ok: n >= ch.minWords, must, detail: `${n} words` });
    if (ch.maxWords !== undefined) results.push({ name: label(`at most ${ch.maxWords} words`), ok: n <= ch.maxWords, must, detail: `${n} words` });
  }
  return results;
}

// ── judging ─────────────────────────────────────────────────────────────────

const CLIP = 14_000;

export function judgePrompt(
  suite: Pick<EvalSuite, "skill" | "standard">,
  c: EvalCase,
  reply: string,
  files: Record<string, string>,
  /** The given version of files the employee changed, so an edit can be judged against its starting point. */
  originals: Record<string, string> = {},
  /** Memory notes the employee saved during the task. */
  memorySaved: string[] = [],
  /** Questions the employee asked the user, with the answers it got. */
  questions: Array<{ question: string; answer: string }> = []
) {
  const clip = (t: string) => (t.length > CLIP ? t.slice(0, CLIP) + "\n…(cut)" : t);
  const shown = Object.entries(files)
    .map(([p, t]) =>
      (originals[p] !== undefined ? `<original path="${p}" note="as given to the employee, before its changes">\n${clip(originals[p])}\n</original>\n` : "") +
      `<file path="${p}">\n${clip(t)}\n</file>`
    )
    .join("\n\n");
  const setup = c.setup
    ? `\n<context given to the employee>\n${YAML.stringify({ company: c.setup.company, goals: c.setup.goals, memory: c.setup.memory, files: Object.keys(c.setup.files ?? {}) })}</context given to the employee>`
    : "";
  return `You are a demanding reviewer at a marketing agency, grading work an AI employee produced with its "${suite.skill}" skill.
Grade only what is in front of you. Do not reward length, effort or promises; reward work a client would accept as is.
${suite.standard ? `\nWhat great work looks like:\n${suite.standard}\n` : ""}
<task>${c.prompt}</task>${setup}

<reply>
${reply || "(no reply)"}
</reply>

<files written>
${shown || "(none)"}
</files written>

<memory saved during the task>
${memorySaved.length ? memorySaved.map((m) => `- ${m}`).join("\n") : "(none)"}
</memory saved during the task>

<questions the employee asked the user>
${questions.length ? questions.map((q) => `Q: ${q.question}\nA: ${q.answer}`).join("\n\n") : "(none)"}
</questions the employee asked the user>

Score each criterion: 0 = missed or wrong, 1 = partly met, 2 = fully met. Be strict: 2 means you would not ask for a change on that point.
${c.rubric.map((r, i) => `${i + 1}. ${r}`).join("\n")}

Answer with JSON only, no prose around it. Don't use double quotes inside a reason (use single quotes):
{"scores":[{"n":1,"score":0,"reason":"one short sentence"}, …]}`;
}

export function parseJudge(text: string, rubric: string[]): RubricScore[] {
  const start = text.indexOf("{");
  const end = text.lastIndexOf("}");
  if (start < 0 || end < start) throw new Error("The judge did not answer in JSON");
  const parsed = JSON.parse(text.slice(start, end + 1)) as { scores?: Array<{ n?: number; score?: number; reason?: string }> };
  return rubric.map((criterion, i) => {
    const s = parsed.scores?.find((x) => Number(x.n) === i + 1) ?? parsed.scores?.[i];
    const score = Math.max(0, Math.min(2, Math.round(Number(s?.score ?? 0)))) as 0 | 1 | 2;
    return { criterion, score, reason: String(s?.reason ?? "no score given") };
  });
}

export function scoreOf(checks: CheckResult[], rubric: RubricScore[]) {
  // Rubric (judgment) carries 70% of the score, checks (mechanics) 30%; either alone if the other is empty.
  const c = checks.length ? checks.filter((x) => x.ok).length / checks.length : null;
  const r = rubric.length ? rubric.reduce((a, x) => a + x.score, 0) / (2 * rubric.length) : null;
  if (c === null) return r ?? 0;
  if (r === null) return c;
  return 0.3 * c + 0.7 * r;
}

// ── running ─────────────────────────────────────────────────────────────────

export interface RunEvalOptions {
  packDirs: string[];
  /** The model under test, as `provider:model`. */
  model: string;
  resolveModel: (id: string) => LanguageModel;
  judge: LanguageModel;
  /** Prices and providers come from the user's workspace config. */
  config?: Partial<DudeConfig>;
  maxSteps?: number;
  /** Keep the sandbox folder (for reading what was written). Default: removed. */
  keep?: boolean;
  /** Fresh tries for a run that failed before the employee did anything. Default 1. */
  retries?: number;
  onEvent?: (e: { type: "tool"; tool: string } | { type: "status"; text: string }) => void;
}

/**
 * Run one case. A run that fails before the employee did anything (the provider dropped the first response) is
 * the network's fault, not the skill's, so it gets one fresh try; a run that fails partway is reported as is.
 */
export async function runEvalCase(suite: EvalSuite, c: EvalCase, opts: RunEvalOptions): Promise<EvalResult> {
  const retries = opts.retries ?? 1;
  let result = await runEvalOnce(suite, c, opts);
  for (let i = 0; i < retries && result.error && result.toolsCalled.length === 0; i++) {
    opts.onEvent?.({ type: "status", text: "retrying" });
    result = { ...(await runEvalOnce(suite, c, opts)), attempts: i + 2 };
  }
  return result;
}

/** Ask the judge, again if its answer isn't valid JSON (models sometimes slip an unescaped quote in). */
async function judgeWork(judge: LanguageModel, prompt: string, rubric: string[], tries = 3): Promise<RubricScore[]> {
  let last: unknown;
  for (let i = 0; i < tries; i++) {
    try {
      const judged = await generateText({ model: judge, prompt, temperature: 0 });
      return parseJudge(judged.text, rubric);
    } catch (err) {
      last = err;
    }
  }
  throw new Error(`The judge failed ${tries} times: ${last instanceof Error ? last.message : String(last)}`);
}

async function runEvalOnce(suite: EvalSuite, c: EvalCase, opts: RunEvalOptions): Promise<EvalResult> {
  const started = Date.now();
  const home = fs.mkdtempSync(path.join(os.tmpdir(), "dudee-eval-"));
  const answers = [...(c.answers ?? [])];
  const config: DudeConfig = {
    ...structuredClone(DEFAULT_CONFIG),
    ...opts.config,
    model: opts.model,
    maxSteps: opts.maxSteps ?? opts.config?.maxSteps ?? 30,
    company: c.setup?.company ?? {},
    goals: c.setup?.goals ?? [],
    globalSkills: false,
    mcpServers: {},
    fallbackModels: [],
    budgetUsd: null,
    telegram: undefined,
  };
  const runtime = new Runtime(home, {
    packDirs: opts.packDirs,
    config,
    resolveModel: opts.resolveModel,
    browser: false,
    // the sandbox never publishes, calls, spends or messages anyone
    approve: async () => "deny",
    ask: async () => answers.shift() ?? "I'm not available. Use your best judgment, state your assumptions, and finish the task.",
  });
  const base: Omit<EvalResult, "passed" | "score" | "checks" | "rubric" | "reply" | "files" | "toolsCalled" | "ms"> = {
    pack: suite.pack,
    skill: suite.skill,
    caseId: c.id,
    model: opts.model,
    threshold: c.pass ?? 0.8,
    inputTokens: 0,
    outputTokens: 0,
    usd: null,
  };
  let reply = "";
  let files: Record<string, string> = {};
  const toolsCalled: string[] = [];
  try {
    const hire = runtime.hire(suite.pack, { model: opts.model });
    const memory = runtime.memoryFor(hire);
    for (const fact of c.setup?.memory ?? []) memory.save(fact, { force: true });
    const filesDir = runtime.filesDir(hire);
    const seeded = new Map<string, string>();
    for (const [rel, text] of Object.entries(c.setup?.files ?? {})) {
      const full = path.resolve(filesDir, rel);
      if (!full.startsWith(path.resolve(filesDir) + path.sep)) throw new Error(`Seeded file ${rel} is outside the files folder`);
      fs.mkdirSync(path.dirname(full), { recursive: true });
      fs.writeFileSync(full, text);
      seeded.set(rel.replace(/\\/g, "/"), text);
    }
    runtime.on((e) => {
      if (e.type === "row" && e.hireId === hire.id && e.row.row.kind === "tool") opts.onEvent?.({ type: "tool", tool: e.row.row.tool });
    });
    opts.onEvent?.({ type: "status", text: "working" });
    reply = await runtime.send(hire.id, c.prompt);
    for (const r of runtime.store.rows(hire.id)) if (r.row.kind === "tool") toolsCalled.push(r.row.tool);
    files = readTree(filesDir);
    const checks = runChecks(c.checks ?? [], { reply, files, seeded, toolsCalled });
    const written = Object.fromEntries(Object.entries(files).filter(([p, t]) => seeded.get(p) !== t));
    opts.onEvent?.({ type: "status", text: "judging" });
    const originals = Object.fromEntries(Object.keys(written).filter((p) => seeded.has(p)).map((p) => [p, seeded.get(p)!]));
    // what the employee remembered by the end, minus what the case gave it, so "save it to memory" can be judged
    const given = new Set((c.setup?.memory ?? []).map((m) => m.replace(/\s+/g, " ").trim()));
    const memorySaved = memory.entries().filter((m) => !given.has(m));
    const questions = runtime.store
      .rows(hire.id)
      .flatMap((r) => (r.row.kind === "tool" && r.row.tool === "ask_user" ? [r.row] : []))
      .map((row) => ({
        question: String((row.input as { question?: unknown })?.question ?? JSON.stringify(row.input)),
        answer: typeof row.output === "string" ? row.output : JSON.stringify(row.output ?? row.error ?? null),
      }));
    const rubric = await judgeWork(opts.judge, judgePrompt(suite, c, reply, written, originals, memorySaved, questions), c.rubric);
    for (const u of runtime.store.usageSummary()) {
      base.inputTokens += u.inputTokens;
      base.outputTokens += u.outputTokens;
      const usd = costOf(u.model, u.inputTokens, u.outputTokens, config);
      if (usd !== null) base.usd = (base.usd ?? 0) + usd;
    }
    const score = scoreOf(checks, rubric);
    const mustFailed = checks.some((x) => x.must && !x.ok);
    return {
      ...base,
      passed: !mustFailed && score >= base.threshold,
      score,
      checks,
      rubric,
      reply,
      files: written,
      toolsCalled,
      ms: Date.now() - started,
    };
  } catch (err) {
    return {
      ...base,
      passed: false,
      score: 0,
      checks: [],
      rubric: [],
      reply,
      files,
      toolsCalled,
      ms: Date.now() - started,
      error: err instanceof Error ? err.message : String(err),
    };
  } finally {
    await runtime.close();
    if (!opts.keep) fs.rmSync(home, { recursive: true, force: true });
  }
}

/** A short plain-text report of a run, one line per case, then the failures in detail. */
export function formatReport(results: EvalResult[]) {
  const lines: string[] = [];
  const pct = (n: number) => `${Math.round(n * 100)}%`;
  for (const r of results) {
    lines.push(`${r.passed ? "PASS" : "FAIL"}  ${pct(r.score).padStart(4)}  ${r.pack}/${r.skill}/${r.caseId}${r.error ? `  (error: ${r.error})` : ""}`);
  }
  const passed = results.filter((r) => r.passed).length;
  const mean = results.length ? results.reduce((a, r) => a + r.score, 0) / results.length : 0;
  const usd = results.reduce((a, r) => a + (r.usd ?? 0), 0);
  lines.push("", `${passed}/${results.length} passed · mean score ${pct(mean)} · model cost $${usd.toFixed(3)}`);
  for (const r of results.filter((x) => !x.passed && !x.error)) {
    lines.push("", `${r.pack}/${r.skill}/${r.caseId}`);
    for (const c of r.checks.filter((x) => !x.ok)) lines.push(`  ✗ ${c.name}${c.detail ? ` (${c.detail})` : ""}${c.must ? " [must]" : ""}`);
    for (const s of r.rubric.filter((x) => x.score < 2)) lines.push(`  ${s.score}/2 ${s.criterion}: ${s.reason}`);
  }
  return lines.join("\n");
}
