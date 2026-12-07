# Product Hunt launch kit: dudee

Everything to paste into producthunt.com/posts/new, in the order the form asks for it. Images are in
[product-hunt/](product-hunt/).

## Before you submit

- [ ] `npm view dudee version` prints **2.2.3** (the README and site describe 2.2.3).
- [ ] The nexarupa.com dudee page is deployed (branch `launch/dudee-producthunt` in the nexarupa repo).
- [ ] Logged in to Product Hunt as the maker. Add co-makers on the "Makers" step.
- [ ] Have the maker comment open, ready to post the minute the launch is live.

Product Hunt's day runs 12:00 am to 11:59 pm Pacific. Post as early in that day as you can: every hour you wait is an
hour less on the leaderboard.

## 1. Main info

**Name**
```
dudee
```

**Tagline** (52 of 60 characters)
```
AI employees that cite their facts, with test scores
```

**Links**
- Website: `https://nexarupa.com/open-source/dudee?ref=producthunt`
- Add a second link for GitHub: `https://github.com/Nexa-Rupa/dudee`

**Open source**: Yes. **Pricing**: Free.

**Description** (244 of 260 characters)
```
Open-source AI employees for content, social and marketing. They run on your own model keys, ask before posting or spending, list a source for every fact in their drafts, and every playbook is graded on 20 test cases, with the scores published.
```

**Topics** (pick 3)
Open Source · Artificial Intelligence · Marketing

## 2. Images and media

**Thumbnail**: `product-hunt/thumbnail-240.png`

**Gallery** (1270×760, upload in this order):

| File | Caption |
|---|---|
| `1-demo-poster.jpg` | One real run: notes in, a sourced social pack out. |
| `2-team-board.jpg` | The team board: who's working, who needs your OK. |
| `3-employee-chat.jpg` | Every step, live. Anything that posts or spends waits for Allow. |
| `4-hire-employee.jpg` | Hire a role, name them, pick their model. |
| `5-connect-model.jpg` | Claude, GPT, Gemini, OpenRouter or a local model. Keys stay on your machine. |
| `6-scores.jpg` | Our eval scores, published: 17 of 20 cases passed, judged by a different model. |

**Video**: Product Hunt takes a YouTube link, not a file. Upload `site/demo.mp4` to YouTube (unlisted is fine) and
paste the link here. It shows first in the gallery.

## 3. Maker comment (post this first, the moment you go live)

```
Hi Product Hunt! I'm [your name], and I made dudee.

AI writing tools are fast, but small businesses kept hitting the same problem: drafts full of believable numbers nobody gave the model. "Saves an hour a day." "Only 40 seats left." One wrong number in a public post costs more trust than the time it saved.

dudee gives you AI employees (a Content Creator, a Social Media Manager and a Marketing Manager, plus a Calling Agent and a Researcher) that work from tested playbooks. Before they hand over a draft, they list every number, price and date in it with its source, and cut anything they can't source. Anything that posts, sends or spends waits for your OK.

We also publish how well it works. Every playbook is graded on test cases by a different AI model than the one doing the work. Latest run: 17 of 20 cases passed, mean score 88%. The scoreboard shows the three that failed and why.

It's open source (MIT), runs on your computer or server, and works with your own keys for Claude, GPT, Gemini, OpenRouter or a local model:

npm install -g dudee
dudee init
dudee ui

I'd love to hear which employee you'd hire first, and what you'd need before letting it post for you.
```

## 4. On launch day

1. When the post is live, copy its URL into `productHunt.url` in the nexarupa repo (`src/lib/site.ts`, the dudee entry)
   and deploy. That turns on the "We are live on Product Hunt today" banner on the dudee page.
2. Share the Product Hunt link (not a "please upvote" ask; Product Hunt penalises that) on X, LinkedIn, the Hacker News
   and r/selfhosted posts in this folder, and with people who already use dudee.
3. Reply to every comment, the same day. Questions people are likely to ask:
   - **"How is this different from AutoGPT / CrewAI?"** Those give you a framework to build agents. dudee gives you
     ready-made employees with tested playbooks, approvals, budgets and a web app, on day one.
   - **"What does it cost to run?"** The app is free. You pay your model provider. A short task on a small model costs
     well under a cent; budgets cap each employee per month and pause them at 100%.
   - **"Is my data sent anywhere?"** Only to the model provider you choose. Keys, memory and files stay in `.dude/` on
     your machine. With a local model (Ollama, LM Studio) nothing leaves it.
   - **"Can it post on its own?"** Only after you allow it. Posting, sending, scheduling, calling and spending ask
     first; you can choose "Always allow" per action and take it back any time.
4. Next day: turn the banner off (empty `productHunt.url`) or change its label to "Featured on Product Hunt".
