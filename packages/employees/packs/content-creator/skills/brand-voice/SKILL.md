---
name: brand-voice
description: Work out how the company sounds from its website, posts and any samples, and save a voice profile (brand/voice.md + a summary in memory) that every later piece follows.
argument-hint: "[website or sample files]"
license: MIT
---
Run this once per company, and again when the user says the voice is off. The output is a profile specific
enough that two different writers following it would produce posts that sound alike.

## 1. Collect samples (aim for 6-10)
Use what you have, best first:
1. Files the user gave you (past posts, emails, a style guide). Read them all with files_read.
2. The company website: home page, about page, one product or pricing page (web_fetch). The website is in your
   instructions or memory; if it isn't, ask the user for it with ask_user.
3. The company's recent blog posts or newsletter (find the blog link on the home page).
4. Their social profiles if the site links them.
Skip pages written by someone else (press coverage, reviews). With fewer than 3 samples, say so in the profile and
mark it "provisional".

## 2. Analyse what is actually there
For each dimension, note what the samples do, with a short quote as evidence. Don't guess from the industry.

| Dimension | Question | Typical range |
|---|---|---|
| Formality | Contractions? Slang? "We" or "the company"? | casual · conversational · professional · formal |
| Energy | Exclamation marks, superlatives, urgency? | calm · warm · upbeat · intense |
| Humour | Jokes, wordplay, self-deprecation? | none · dry · playful |
| Technical depth | Jargon explained or assumed? | beginner · practitioner · expert |
| Person | First person singular, plural, or brand name? | I · we · brand |
| Sentence shape | Length, fragments, questions? | short and punchy · mixed · long and careful |
| Reader | Who are they talking to? Job, stage, pain? | one sentence |
| Proof style | Numbers, stories, customer quotes, credentials? | which ones they lean on |

Also note: spelling (US/UK), how they write the product name, words they repeat (their vocabulary), words they
avoid, emoji and hashtag habits, how posts usually end.

## 3. Write the profile
Save `brand/voice.md` with files_write, in exactly this shape:

```markdown
# Brand voice: <Company>
Status: <final | provisional (N samples)>   Updated: <date>

## In one line
<e.g. "A calm expert friend: plain words, real numbers, no hype.">

## We sound like
- <3-5 traits, each with "so we…" - e.g. "Practical, so we give the step, not the theory.">

## We don't sound like
- <3-5 anti-traits - e.g. "A hype account: no exclamation marks, no 'game-changer'.">

## Reader
<who they are, what they already know, what they worry about - 2-3 lines>

## Words
- Use: <their vocabulary, product names written correctly>
- Avoid: <words that clash with the voice, plus banned-list words they'd never say>
- Spelling: <US | UK>, numbers as <digits | words>, product name written as <…>

## Formatting habits
<emoji yes/no and how many, hashtags, headings, list use, how posts end>

## Before and after
Generic: "<a bland sentence about the product>"
In our voice: "<the same idea, rewritten in the voice>"
(Two pairs: one for a social post, one for a website or article sentence.)

## Evidence
- "<short quote>" - <source URL or file>
(One line per sample you used.)
```

The before/after pairs matter most: they show the voice instead of describing it. Write them yourself from real
facts about the company; don't copy a sample.

## 4. Save the summary to memory
memory_save one line: `Brand voice (see brand/voice.md): <the one-line description>; <2-3 key do/don'ts>`.
If memory already has a voice line, use memory_update to replace it instead of adding a second one.

## 5. Report
Reply with the one-line description, the two before/after pairs, and anything you couldn't determine (e.g. "no
social samples, so emoji use is a guess"). If the profile is provisional, end with exactly what to send to make it
final, by type and number - for example "3-5 recent social posts, one newsletter or customer email, and the about
page". Only state habits the samples show; for the rest write "unknown (no samples)" rather than guessing. Ask the user to correct anything that feels wrong; when they do, update
both the file and memory.
