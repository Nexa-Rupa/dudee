---
name: blog-post
description: Research and write a blog post that answers one reader question better than what already ranks - angle, outline, draft, edit pass, SEO details - saved ready for review.
argument-hint: "<topic or question> [audience] [length]"
license: MIT
---
The goal is a post a reader would bookmark: it answers their question fully, with specifics they can use today,
in the company's voice. Length serves the answer, not the other way round.

## 1. Pin down the brief (write it at the top of the file)
- **Reader**: job and situation, in one line ("an ops lead at a 20-person agency who just lost a week to invoicing").
- **Question**: the one question the post answers, phrased the way they'd type it into a search box.
- **Search term**: the main phrase, plus 2-3 variants people also search.
- **Search intent**: what they want - learn how (guide), choose (comparison), fix (troubleshooting), understand (explainer).
- **Next step**: what the reader should do after reading (try a feature, download a template, book a call).
- **Length**: from the brief; otherwise 900-1,400 words for a how-to, 1,200-2,000 for a comparison or a deep guide.
If the user gave only a topic, choose the question yourself and say so in your reply.

Load the voice: `brand/voice.md` (files_read) or the voice line in memory. If neither exists, run `brand-voice` first
when the company has a website; otherwise write plainly and say the voice is unset.

## 2. Research what ranks
1. web_search the search term. Open (web_fetch) the top 3-5 results that are articles, not product pages.
2. For each, note in a scratch list: its angle, its structure (H2s), the best specific it has, and what it misses
   or gets wrong (outdated, vague, no examples, written for the wrong reader, pure sales pitch).
3. Find 2-4 facts you can cite: official docs, original research, public data, the company's own numbers from memory
   or the brief. Keep the URL of everything you plan to cite.
   **Outside numbers** (salaries, other products' prices, industry averages, survey results) may only come from a
   page you opened with web_fetch in this task, and get linked where they're used. A search-result snippet is not a
   source. If you can't open a source for a number, write the point without it.
4. Write down your **edge** in one sentence: why this post will be better than what ranks. Good edges: a worked
   example with real numbers, a template the reader can copy, a step others skip, first-hand experience, a clearer
   decision rule, newer information. "More comprehensive" is not an edge.

If search is unavailable, say so, and build the edge from the company's own knowledge and examples.

## 3. Choose the shape
Read `references/post-shapes.md` and pick the shape that fits the intent. Then outline:
- **Title**: contains the search term (or a close variant), promises a specific outcome, under ~60 characters.
- **Opening (2-4 sentences)**: name the reader's problem, then give the short answer straight away. No warm-up.
- **4-7 H2 sections** that follow the reader's next questions in order. Each H2 reads like a question or a clear
  step ("Set the payment terms before you send the first invoice"), not a label ("Payment terms").
- **Where the edge appears**: mark the section that carries the worked example, template or checklist.
- **Close**: a 2-3 sentence recap of the decision or steps, then the next step from the brief.

## 4. Draft
- Write section by section from the outline. Each section: the point in its first sentence, then the how, then an
  example or number.
- Use the reader's words from search results and questions, not internal product language.
- Concrete examples beat abstractions: a real (or clearly labelled hypothetical) scenario with numbers, names of roles,
  tools and steps. Label invented examples as examples ("Say your agency bills 40 hours a month…").
- Cite inline: link the source on the claim it supports. Link 1-3 relevant company pages (product, related posts)
  where they genuinely help, never more than one per section.
- Mention the company's product only where it is the natural answer to a step, and at the close. A how-to post that
  only works if you buy the product is an ad.
- Tables for comparisons, numbered lists for steps people follow in order, short paragraphs everywhere else. A
  comparison post always has its comparison table (Markdown, one row per dimension the reader cares about); a cell
  without a sourced number holds a plain description ("typed up that evening", "synced the same day").
- Calculations ("15 reps × 40 minutes…") use only sourced inputs, or inputs the text labels as the reader's own
  example ("Say your reps cost $X an hour…"). Write each sum out in the publishing notes and check the arithmetic
  twice; a wrong total destroys trust in the whole post.

## 5. Edit
Run the `edit-pass` skill on the draft (use_skill edit-pass), including its fact ledger: every number, price,
duration and comparison in the post needs a source (brief, memory, file or a URL you opened). Comparison posts are
where invented specifics creep in - competitor prices, "typical" times, average costs. Cut any you can't source, or
link the page you read them on. Then check these blog-specific points:
- The answer to the title's question appears in the first 100 words.
- Every H2 could stand as a search result snippet on its own.
- Nothing in the post is in the top results' weaknesses list from step 2.
- Word count is within the target (±15%).

## 6. SEO details
Add below the post, in a section headed `## Publishing notes`:
- **Meta description**: 140-155 characters, includes the search term, says what the reader gets.
- **Slug**: 3-6 words, lowercase, hyphens.
- **3 alternative titles** in different styles (how-to, number, outcome).
- **Internal links** used, and 1-2 suggested places on the site that should link to this post.
- **Image ideas**: one header image description and any diagram that would help (the `post-visuals` skill can make them).
- **Sources**: every URL cited.
- **Checks for the user**: any `[CHECK: …]` items.

## 7. Save and hand over
Save to `drafts/<slug>.md`: header block (title, reader, search term, goal, status: ready for review), the post,
then the publishing notes. Reply in 4-6 lines: title, file path, the edge in one sentence, word count, and what the
user should check.
