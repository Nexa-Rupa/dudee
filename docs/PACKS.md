# Writing an employee pack

A pack is a folder. Copy one from `packages/employees/packs/` and change it.

```text
my-packs/
  podcast-producer/
    employee.yaml
    instructions.md
    skills/
      episode-outline/
        SKILL.md
      show-notes/
        SKILL.md
        references/
          chapter-format.md
```

Point your workspace at it in `.dude/config.yaml`:

```yaml
packDirs: [../my-packs]
```

## employee.yaml

```yaml
id: podcast-producer          # used in `dude hire podcast-producer`
title: Podcast Producer
defaultName: Nia
description: Plans episodes, researches guests, writes show notes and clips.
model: anthropic:claude-opus-5-5   # optional; otherwise the workspace model
tools: [web, files, routines]      # groups: web, web_search, web_fetch, browser, files, routines, media, phone, shell
approvals:                         # optional overrides: auto | ask | deny
  routine_add: ask
requires:
  env: [SOME_API_KEY]              # warned about at hire time
routines:
  - id: weekly-guest-research
    cron: "0 9 * * 2"
    enabled: false                 # the user switches it on
    prompt: Research three possible guests for next month and save a brief.
```

`memory`, `skills`, `ask_user`, `team` and `files` are always available.

## instructions.md

The role in plain language: what the employee owns, what good work looks like, and the rules it must not break. Keep it short; put procedures in skills.

## skills/<name>/SKILL.md

Skills use the open Agent Skills format, the same one Claude Code and Codex read, so a skill written for those works here and the other way round. Only the name and description sit in the prompt; the employee loads the body with `use_skill` when the task needs it, and the user can run it with `/show-notes`.

```markdown
---
name: show-notes
description: Turn an episode transcript into show notes with chapters and links.
argument-hint: "<transcript file>"   # optional, shown in the / menu
license: MIT                         # optional
---
1. Read the transcript from the files folder.
2. Follow references/chapter-format.md for the chapter list.
3. ...
```

Put long reference material in `references/` and helper scripts in `scripts/`; the employee reads them with `read_skill_file`, and runs scripts with `run_command` if the `shell` tool is on. Write steps a capable new hire could follow: what to check, what to produce, where to save it. A single `skills/name.md` file also works for short skills.

## evals/<skill>.yaml

Evals show whether a skill produces work a person would accept. They sit in the pack's `evals/` folder, beside the
skills rather than inside them, so an employee never reads its own rubric.

```yaml
skill: show-notes
standard: >            # what great work looks like; the judge reads this
  Show notes a listener would use: chapters with times, every link real, no filler.
cases:
  - id: interview-episode
    prompt: /show-notes transcripts/ep-42.md
    setup:             # a fresh workspace for each case
      company: { name: Acme Podcasts, about: A weekly show for indie founders. }
      memory: ["Voice: dry, plain, no hype."]
      files: { transcripts/ep-42.md: "…" }
    answers: ["Use the guest's company name, not theirs."]   # replies to ask_user, in order
    checks:            # deterministic; a failing `must` fails the case
      - target: drafts/*.md          # a file glob, `reply`, or `tools`
        must: true
        contains: ["## Chapters"]
        notContains: ["game-changer"]
        matches: ["\d\d:\d\d"]   # case-insensitive regular expressions
        minWords: 200
        maxWords: 900
      - target: tools
        called: [files_read]
        notCalled: [social_publish_request]
    rubric:            # a judge model scores each 0, 1 or 2
      - Chapters match the topics in the transcript, in order, with times.
      - Every link is one mentioned in the episode; none are invented.
    pass: 0.8          # optional, default 0.8
```

Run them with a real model:

```bash
dudee eval content-creator                       # every skill of a role
dudee eval content-creator social-pack -m openrouter:anthropic/claude-sonnet-4.5 -j anthropic:claude-opus-5-5
dudee eval marketing-manager seo-audit --case saved-pages --keep
```

Each case runs in a throwaway workspace. Anything that needs approval (publishing, calls, paid image or video
generation, messages) is refused, so a case measures the work itself and nothing leaves your machine except model and
web requests. The score is 30% checks and 70% rubric. Results are saved to `.dude/evals/` (or `./dudee-evals/`
outside a workspace), and the command exits with an error when a case fails, so it can run in CI.

Good cases use a fictional company with real-looking facts, seed every fact the skill needs (so the judge can spot
invented ones), and ask for snapshots instead of live pages when the result must not depend on today's web.
