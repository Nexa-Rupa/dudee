# r/selfhosted post

r/selfhosted cares about: runs fully on your hardware, Docker, no phoning home, data in plain files, a real licence.
Lead with that, not marketing. Check the subreddit rules the day you post (self-promotion rules change; some weeks
have a dedicated "new project" thread). Post as yourself, say you're the developer, and reply to comments for the
first few hours.

Before posting, replace the scores with the ones from the latest clean run (site/evals.json).

## Title

I built an open-source, self-hosted "AI employee" app: runs on your own keys or local models, asks before posting anything, and every fact in its drafts has to cite a source

## Body

I'm the developer. dudee is MIT-licensed and runs entirely on your machine or server. It gives you a few AI
"employees" (Content Creator, Social Media Manager, Marketing Manager, plus a beta Research Analyst and Calling
Agent) that you brief in a local web app.

The self-hosting bits:
- `docker compose up -d`, or `npx dudee init && npx dudee ui` (Node 22.13+).
- Bring any model: Ollama and LM Studio work with no key; or Claude, OpenAI, Gemini, OpenRouter, Groq, DeepSeek and
  others with your own key. Keys stay in `.dude/secrets.env`.
- Everything is plain files you can back up: each employee's memory is a `MEMORY.md`, their work is in a files folder,
  skills are Markdown.
- The web app listens on 127.0.0.1 by default with a private token. `DUDE_ALLOWED_HOSTS` and a reverse proxy if you
  want it on your network; put HTTPS in front before exposing it.
- No telemetry.
- Approvals: reading runs at once; posting, sending, scheduling, calling and spending wait for you. Monthly budgets
  per employee pause work when they're hit.

The part I care most about: AI-written posts tend to contain plausible numbers nobody gave the model. The playbooks make
each employee list every number, date and price in a draft with its source, and cut anything without one. I test that
with an eval runner that ships with it (`dudee eval`): 20 graded cases, scored by a different model than the one doing
the work. Latest full run: 17/20 passed, mean 88%, using Claude Sonnet 4.5 (judged by GPT-5). It isn't perfect, and
the landing page lists a case where an invented detail slipped through.

Limits: no Slack/WhatsApp yet (Telegram works), routines only run while dudee is running, and I haven't run the
evals against local models yet, so I can't tell you how well a small Ollama model follows the playbooks. If someone
runs `dudee eval` against one, I'd love the numbers.

Repo: https://github.com/Nexa-Rupa/dudee
Page with the demo video and eval scores: https://nexa-rupa.github.io/dudee/

Happy to answer anything about the setup.
