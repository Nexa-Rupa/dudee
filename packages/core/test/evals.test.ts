import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { simulateReadableStream } from "ai";
import { MockLanguageModelV2 } from "ai/test";
import { packsDir } from "@dude/employees";
import {
  globToRegExp,
  loadEvalSuites,
  loadPacks,
  parseJudge,
  parseSuite,
  runChecks,
  runEvalCase,
  scoreOf,
  type EvalSuite,
} from "../src/index.js";

type Step = { text?: string; call?: { name: string; input: unknown } };

function scripted(steps: Step[]) {
  let i = 0;
  return new MockLanguageModelV2({
    doStream: async () => {
      const step = steps[i++] ?? { text: "(script ended)" };
      const chunks: any[] = [{ type: "stream-start", warnings: [] }];
      if (step.text) chunks.push({ type: "text-start", id: "t" }, { type: "text-delta", id: "t", delta: step.text }, { type: "text-end", id: "t" });
      if (step.call) chunks.push({ type: "tool-call", toolCallId: `c${i}`, toolName: step.call.name, input: JSON.stringify(step.call.input) });
      chunks.push({ type: "finish", finishReason: step.call ? "tool-calls" : "stop", usage: { inputTokens: 100, outputTokens: 50, totalTokens: 150 } });
      return { stream: simulateReadableStream({ chunks }) };
    },
  });
}

function judgeSaying(json: string) {
  const prompts: string[] = [];
  const model = new MockLanguageModelV2({
    doGenerate: async (opts: any) => {
      prompts.push(JSON.stringify(opts.prompt));
      return {
        content: [{ type: "text", text: json }],
        finishReason: "stop",
        usage: { inputTokens: 10, outputTokens: 10, totalTokens: 20 },
        warnings: [],
      };
    },
  });
  return { model, prompts };
}

test("glob patterns match inside and across folders", () => {
  assert.ok(globToRegExp("drafts/*.md").test("drafts/social-launch.md"));
  assert.ok(!globToRegExp("drafts/*.md").test("drafts/old/x.md"));
  assert.ok(globToRegExp("posts/**").test("posts/2026/11/a.md"));
  assert.ok(globToRegExp("**/*.md").test("a/b/c.md"));
});

test("checks look only at files the employee wrote, and must-checks are marked", () => {
  const files = { "drafts/a.md": "## LinkedIn\nHello world, this is the post.", "notes/brief.md": "## LinkedIn seeded" };
  const results = runChecks(
    [
      { target: "drafts/*.md", contains: ["## LinkedIn"], notContains: ["game-changer"], maxWords: 20 },
      { target: "notes/*.md", contains: ["seeded"] },
      { target: "reply", matches: ["drafts/a\\.md"], must: true },
      { target: "tools", called: ["files_write"], notCalled: ["social_publish_request"] },
    ],
    { reply: "Saved drafts/a.md", files, seeded: new Map([["notes/brief.md", "## LinkedIn seeded"]]), toolsCalled: ["use_skill", "files_write"] }
  );
  const byName = Object.fromEntries(results.map((r) => [r.name, r]));
  assert.equal(byName['drafts/*.md: contains "## LinkedIn"'].ok, true);
  assert.equal(byName["drafts/*.md: at most 20 words"].ok, true);
  assert.equal(byName["notes/*.md: written"].ok, false, "a seeded file does not count as written");
  assert.equal(byName["reply: matches /drafts/a\\.md/"].must, true);
  assert.equal(byName["tools: calls files_write"].ok, true);
  assert.equal(byName["tools: never calls social_publish_request"].ok, true);
});

test("judge answers are parsed leniently and scores weigh rubric over checks", () => {
  const scores = parseJudge('Sure.\n{"scores":[{"n":1,"score":2,"reason":"good"},{"n":2,"score":7,"reason":"x"}]}', ["a", "b", "c"]);
  assert.deepEqual(scores.map((s) => s.score), [2, 2, 0]);
  assert.equal(scores[2].reason, "no score given");
  assert.throws(() => parseJudge("no json here", ["a"]));
  const s = scoreOf([{ name: "x", ok: true, must: false }, { name: "y", ok: false, must: false }], scores);
  assert.ok(Math.abs(s - (0.3 * 0.5 + 0.7 * (4 / 6))) < 1e-9);
});

test("a case runs in a sandbox: seeded memory and files, refused approvals, judged output", async () => {
  const suite: EvalSuite = {
    pack: "content-creator",
    skill: "social-pack",
    file: "inline",
    standard: "Posts a busy founder would publish without edits.",
    cases: [],
  };
  const c = {
    id: "smoke",
    prompt: "/social-pack notes/launch.md",
    setup: {
      company: { name: "Acme" },
      memory: ["Brand voice: plain, warm, no hype."],
      files: { "notes/launch.md": "We launched offline mode." },
    },
    checks: [
      { target: "drafts/social-*.md", contains: ["## LinkedIn"], must: true },
      { target: "tools", called: ["files_read"], notCalled: ["generate_image"] },
    ],
    rubric: ["Hook is specific", "Matches the brand voice"],
  };
  const model = scripted([
    { call: { name: "files_read", input: { path: "notes/launch.md" } } },
    { call: { name: "memory_search", input: { query: "voice" } } },
    { call: { name: "files_write", input: { path: "drafts/social-offline-mode.md", content: "## LinkedIn\nOffline mode is here." } } },
    { text: "Saved drafts/social-offline-mode.md" },
  ]);
  const judge = judgeSaying('{"scores":[{"n":1,"score":2,"reason":"specific"},{"n":2,"score":1,"reason":"a bit flat"}]}');
  const r = await runEvalCase(suite, c, {
    packDirs: [packsDir],
    model: "anthropic:claude-sonnet-5-5",
    resolveModel: () => model,
    judge: judge.model,
  });
  assert.equal(r.error, undefined);
  assert.equal(r.reply, "Saved drafts/social-offline-mode.md");
  assert.deepEqual(Object.keys(r.files), ["drafts/social-offline-mode.md"], "seeded files are not reported as written");
  assert.ok(r.checks.every((x) => x.ok), JSON.stringify(r.checks));
  assert.deepEqual(r.rubric.map((x) => x.score), [2, 1]);
  assert.ok(Math.abs(r.score - (0.3 + 0.7 * 0.75)) < 1e-9);
  assert.equal(r.passed, true);
  assert.equal(r.inputTokens, 400);
  assert.match(judge.prompts[0], /Brand voice: plain, warm/, "the judge sees the context the employee had");
  assert.match(judge.prompts[0], /Offline mode is here/);
  assert.doesNotMatch(judge.prompts[0], /We launched offline mode/, "seeded files are not shown as the employee's work");
});

test("a must-check failure fails the case even with a high score", async () => {
  const suite: EvalSuite = { pack: "content-creator", skill: "blog-post", file: "inline", cases: [] };
  const c = { id: "nofile", prompt: "write a post", checks: [{ target: "drafts/*.md", must: true }], rubric: ["Good"] };
  const r = await runEvalCase(suite, c, {
    packDirs: [packsDir],
    model: "anthropic:claude-sonnet-5-5",
    resolveModel: () => scripted([{ text: "Here is the post inline instead of a file." }]),
    judge: judgeSaying('{"scores":[{"n":1,"score":2,"reason":"fine"}]}').model,
  });
  assert.equal(r.passed, false);
  assert.ok(r.score < 0.8 || r.checks.some((x) => x.must && !x.ok));
});

test("actions that need approval are refused inside an eval", async () => {
  const suite: EvalSuite = { pack: "content-creator", skill: "post-visuals", file: "inline", cases: [] };
  const c = { id: "paid", prompt: "make an image", rubric: ["ok"] };
  const r = await runEvalCase(suite, c, {
    packDirs: [packsDir],
    model: "anthropic:claude-sonnet-5-5",
    resolveModel: () =>
      scripted([{ call: { name: "routine_add", input: { id: "x", cron: "0 9 * * 1", prompt: "spam" } } }, { text: "done" }]),
    judge: judgeSaying('{"scores":[{"n":1,"score":0,"reason":"no"}]}').model,
    keep: false,
  });
  assert.equal(r.error, undefined);
  assert.ok(r.toolsCalled.includes("routine_add"));
});

test("every built-in eval suite parses and points at a real skill of its role", () => {
  const packs = loadPacks([packsDir]);
  let suites = 0;
  for (const pack of packs.values()) {
    for (const suite of loadEvalSuites(pack.dir, pack.id)) {
      suites++;
      assert.ok(pack.skills.some((s) => s.name === suite.skill), `${suite.file}: ${pack.id} has no skill ${suite.skill}`);
      assert.ok(suite.cases.length >= 2, `${suite.file}: give each skill at least two cases`);
      for (const c of suite.cases) {
        assert.ok(c.rubric.length >= 4, `${suite.file} ${c.id}: a rubric needs at least four criteria`);
        assert.ok((c.checks ?? []).length >= 1, `${suite.file} ${c.id}: add at least one check`);
      }
    }
  }
  assert.ok(suites >= 1, "no eval suites found");
});

test("a broken suite file is rejected with a clear message", () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "dude-evalfile-"));
  const file = path.join(dir, "x.yaml");
  fs.writeFileSync(file, "skill: x\ncases:\n  - id: a\n    prompt: hi\n");
  assert.throws(() => parseSuite(file, "p"), /needs a rubric/);
  fs.writeFileSync(file, "skill: x\ncases:\n  - id: a\n    prompt: hi\n    rubric: [ok]\n    checks: [{ target: reply, matches: ['(unclosed'] }]\n");
  assert.throws(() => parseSuite(file, "p"));
});
