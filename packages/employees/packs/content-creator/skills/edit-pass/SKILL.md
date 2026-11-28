---
name: edit-pass
description: The editing pass every draft gets before handover - cut filler, fix the hook, check facts and voice, remove AI-sounding phrases. Run it on your own drafts or on a file the user gives you.
argument-hint: "<draft file>"
license: MIT
---
Run this on every draft before you call it finished. It usually cuts 15-30% of the words. Work on the file
itself: read it, fix it, save it back with files_write.

## 1. Read it as the reader
Read the draft once, top to bottom, as the person it is for. Answer in one line each (in your head, not in the file):
- What is the one point? If you can't say it in one sentence, the draft makes two points: cut one.
- Would this reader stop scrolling at the first line? If not, rewrite the first line (step 2).
- What does the reader do after reading? If nothing, add a clear next step.

## 2. Fix the opening
The first line (posts) or first two sentences (articles) carry the piece. A good opening is one of:
- **A specific, surprising fact** - "Our support queue dropped 41% the week we deleted the FAQ page."
- **The reader's problem, in their words** - "You've rewritten the onboarding email four times and sign-ups haven't moved."
- **A clear promise** - "Here's the 3-step checklist we use to close the books in two days."
- **A short story beat** - "Tuesday, 9:40 pm, the payment provider went down."

Never open with: the company's name, a definition, "In today's…", "Have you ever wondered", "Let's talk about",
"I'm excited to announce" (say what it is instead), or a rhetorical question the reader can answer "no" to.

## 3. Cut
Delete, don't soften:
- Throat-clearing first paragraphs. The real start is often paragraph two.
- Sentences that repeat the one before in other words.
- Hedges: "really", "very", "just", "actually", "basically", "in order to" (→ "to"), "it's important to note that".
- Summaries of what you're about to say, and conclusions that repeat what you said.
- Adjective stacks ("powerful, intuitive, seamless platform") - keep the one that is true and provable, or none.

## 4. Make it specific
Every claim gets one of: a number, a named example, a source link, or a concrete step. Replace:
- "save time" → how much, on what task
- "many companies" → who, or how many, with a source
- "best practices" → the actual practice
If you can't make a claim specific with what you know, cut it or say it as an opinion ("I think…", "In our experience…").

## 5. Check facts and claims (the fact ledger)
Invented specifics are the most common reason a draft gets rejected: a plausible price range, an "average 7-minute
visit", "only 40 seats", a salary band. They read well and they are wrong. So do this mechanically, every time:
1. Go through the draft and list every specific: each number, percentage, price, duration, date, count, name, quote
   and comparison ("faster", "cheaper than").
2. Next to each, write where it came from: the brief, a memory line, a seeded/attached file, or a URL you opened.
3. Anything without a source: delete it, or rewrite the sentence without the specific ("a few minutes" is still
   vague - prefer cutting the claim). Never round, extend or combine sourced numbers into new ones ("40-60 minutes"
   does not become "an hour", "58% to 93%" does not become "nearly doubled" unless that is arithmetically true).
4. If a specific is important and you can't source it, keep it out of the copy and add `[CHECK: …]` to the notes.
5. "Representative", "typical" or "estimated" figures are still invented. The only allowed made-up numbers are in a
   worked example the text itself labels as hypothetical ("Say your team has 15 reps…"), and arithmetic on sourced
   numbers (show the sum in the notes). Tables and comparisons never hold estimates: write a sourced number, a
   linked one, or a plain description instead ("typed up that evening", "synced the same day").
Put the ledger in the draft's notes section (a short "Facts used" list) so the user can verify it in seconds.
- No superlatives you can't prove (best, #1, fastest, only), no guarantees, no health, money or legal promises.
- Links: real URLs you actually opened. Never a made-up URL.

## 6. Voice
Compare with `brand/voice.md` (or the voice note in memory). Check the do/don't lists line by line. Common misses:
too formal for a casual brand, exclamation marks the brand doesn't use, "we" vs "I", British vs American spelling.

## 7. Remove AI-sounding writing
Read `references/banned-phrases.md` and search the draft for every entry, as text: other forms of a word count too
("unlock" also catches "unlocks", "unlocking"; "elevate" catches "elevated"). Also fix these patterns:
- Three-item lists everywhere ("fast, simple, and powerful"). Vary the rhythm; use two, or one.
- "It's not X, it's Y" and "X isn't just Y - it's Z" constructions.
- Every paragraph the same length; every sentence the same shape.
- Em dashes used as decoration; colons that set up a "reveal".
- Emoji as bullet points; more than one emoji per short post unless the brand voice asks for them.
- Ending on a vague question ("What do you think?"). Ask something specific or give a next step.

## 8. Format for the channel
- Articles: H2s that read like the reader's next question, paragraphs of 1-4 sentences, one idea per paragraph.
- Social: line breaks for skimming, the hook alone on line one, limits from the `social-pack` skill's
  `references/platform-limits.md`.
- Scripts: lines a person can say in one breath; on-screen text under 7 words.

## 9. Final read
Read it aloud (mentally). Anything you stumble on, rewrite. Then update the header's status to "ready for review"
and save. In your reply, list any `[CHECK: …]` items for the user.
