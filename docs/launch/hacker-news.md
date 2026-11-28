# Show HN post

Post from the founder's own account, on a weekday morning US Eastern time (Tue-Thu 8-10 am ET). Link to the GitHub
repo, not the landing page: HN readers prefer the code. Put the text below in the first comment straight after
posting. Stay in the thread for the first 3-4 hours and answer every question plainly, including the critical ones.

Before posting, replace the scores with the ones from the latest clean run (site/evals.json).

## Title (max 80 characters)

Show HN: Dudee – open-source AI employees that cite their facts, with eval scores

## URL

https://github.com/Nexa-Rupa/dudee

## First comment

Hi HN, I'm [your name]. dudee is an open-source (MIT) runtime for "AI employees": a Content Creator, a Social Media Manager
and a Marketing Manager that you run on your own machine with your own model keys (Claude, GPT, Gemini, OpenRouter,
Ollama and about 15 others).

The problem I kept hitting with AI writing for small businesses wasn't style, it was plausible invented specifics:
"an average 7-minute visit", "only 40 seats left", "saves an hour a day". Nobody gave the model those numbers, they
read well, and they end up in a published post. So the playbooks now make the employee keep a "fact ledger": before
a draft is handed over, every number, price, date and name has to point to a source (your brief, its memory, a file,
or a page it actually fetched), or it's cut. Plans can make assumptions but have to label them.

To check whether that works, I wrote an eval runner (`dudee eval`). Each case sets up a fictional company in a
throwaway workspace, runs one skill with a real model, refuses every action that needs approval (so nothing is
posted or sent), then scores the output: 30% fixed checks (the file exists, the real price is in it, no banned hype
words) and 70% a rubric scored by a different model. With Claude Sonnet 4.5 doing the work and GPT-5 judging, the
latest full run passed 17 of 20 cases with a mean score of 88%, and cost $3.73 in tokens. The cases, rubrics and the
judge prompt are all in the repo.

Things I'm not claiming:
- It doesn't eliminate invented facts. In one passing run, a LinkedIn post said "three places already gone", which
  wasn't in the notes, and the judge missed it. That's why anything that posts or sends waits for your approval.
- An LLM judge is noisy. I've watched it call a sourced fact invented. Trends across runs mean more than one score.
- The test companies are fictional with tidy inputs. Real briefs are messier.

Other bits that might interest people here: approvals live inside the tool calls (reading runs at once; posting,
sending, scheduling, calling and spending wait), monthly budgets per employee pause work mid-task, skills are in the
open Agent Skills format (the same SKILL.md folders Claude Code and Codex read), apps connect over MCP, and memory is a
plain MEMORY.md you can edit.

Install: `npx dudee init` then `npx dudee ui`, or Docker. I'd really like to hear where the playbooks or the eval
method are wrong.

## Answers to have ready

- Why not just a prompt? The playbooks are the product: steps, templates, checklists, and evals that keep them honest.
  You can read and edit every one.
- Why a different judge model? Self-grading was too lenient: the same model gave its own work 100% on a post that
  stretched "40-60 minutes" into "an hour every night".
- How is this different from OpenClaw/Paperclip? OpenClaw is a general personal agent; Paperclip orchestrates agents
  into an org. dudee ships specific business roles with tested playbooks and approvals on by default.
- Business model? The open-source version stays free. A hosted version may come later for people who don't want to
  run a server.
