---
name: post-draft
description: Write one finished social post for one platform - angle, hook, copy, media plan and a QA pass - without publishing. daily-autopost uses it; run it alone to get a post ready for review.
argument-hint: "<platform or account id> [topic]"
license: MIT
---
The output is a post you'd be happy to see on the account tomorrow: one point, a hook that earns attention from the
right people, copy shaped for the platform, and a media plan that can be produced today.

## 1. Load the context
- **Account**: if an account id is given, call `social_accounts` and read that account's platform, limits, autopost
  plan (brief, topics, format) and recent posts. If only a platform is given, use the brief in the request and memory.
- **Brand**: the brand voice line in memory (and `brand/voice.md` if it exists), the audience, the offers.
  If there's no voice yet and the company has a website, read the home and about pages and save a two-line voice note
  with memory_save before writing.
- **History**: the last 10 posts for this account (from social_accounts, or files under `posts/`). List their angles
  and opening lines; you will not repeat any of them.
- **Source material**: files or notes the user pointed at. Facts come only from here, memory, the company site, or a
  source you can link.

## 2. Choose the angle
Write 3 candidate angles, each one sentence, each a different type:
- **Teach**: a tip, a mistake to avoid, a how-to step the audience can use today.
- **Show**: behind the scenes, a process, a before/after, the product in real use.
- **Prove**: a result, a customer story, a number (only real ones).
- **Talk**: a timely hook (season, event, a common question this week) tied back to the brand.

Score each 1-3 on: relevant to the audience right now · specific (has a fact, example or number) · fresh (not in the
last 10 posts) · fits the plan's topics. "Fresh" means the core point and the headline proof are new, not just the
wording: if a recent post led with a number (say "58% → 93%"), a new angle may mention it at most in passing, never
as its hook or main proof. Pick a different fact to lead with. Pick the highest total; on a tie, pick the one with the strongest proof.
Write the chosen angle and the scores into the draft file so the user can see why.

## 3. Write the hook
Read `references/hooks.md`. Write 3 hooks for the chosen angle using different patterns, pick the most specific, and
keep the others under "Other hooks". The hook:
- works alone, with no context;
- shows within the platform's preview (see `references/copy-specs.md`);
- names the reader's situation, a specific result, or a concrete promise - never the brand's name first, never
  "Did you know…?" or "Here's why…" with nothing after it.

## 4. Write the copy
Follow the platform's section of `references/copy-specs.md` for length, structure, hashtags and the close.
General rules:
- One point. Cut anything that doesn't serve it.
- Short lines; one idea per line; concrete nouns and numbers.
- End with one clear next step or a specific question - not "Thoughts?" and not three CTAs.
- No banned hype words (game-changer, unlock, elevate, seamless, revolutionise, "in today's…", "let's dive in").
- No invented numbers, testimonials, customers, or claims ("best", "#1", "guaranteed").
- Count characters for X, Threads and any platform with a hard limit; stay at least 10% under the limit.
- Put the facts the reader needs to act in the post itself: the date it opens or happens, the price, the place.
  Don't make them click to find out when.

Platform must-dos (the ones most often missed):
- **Instagram and TikTok**: links in captions aren't clickable. Never put a URL in the caption; write "link in bio"
  (and note in the draft which link must be in the bio). End with 3-5 specific hashtags (topic + place).
- **LinkedIn**: hook under ~150 characters; 0-3 hashtags at the end; end with a specific question or one action.
- **X**: no hashtag unless the brand uses one; no thread unless asked.

## 5. Plan the media
- Platforms that need media (Instagram, TikTok, YouTube) always get it; others get media when it adds proof or stops
  the scroll better than text would.
- **Image**: a one-paragraph brief (subject, setting, composition, colours, style, "no text"), and the size
  (portrait_4_3 for Instagram/LinkedIn feed, square_hd for X/Facebook, portrait_16_9 for Stories).
- **Video**: use the `video-script` skill and link its file.
- **Carousel**: slide-by-slide text (under 25 words a slide) with a one-line visual for each.
Don't generate media in this skill unless the user asked for it; daily-autopost produces it.

## 6. QA before you call it ready
First the fact ledger: list every number, price, date, duration and name in the post, and next to each its source
(brief, memory line, file, URL). Delete anything without one - including "helpful" specifics you inferred, like a
typical visit length or a time saved per day. Don't stretch sourced numbers ("40-60 minutes" stays that, not "an
hour"). Put the list in the draft under "## QA" as "Facts used". A QA section that says "verified" while the post
contains an unsourced number is worse than none.

Then go through `references/qa-checklist.md` item by item and fix anything that fails. Note "QA: passed" or what you could
not fix (e.g. "[CHECK] confirm the 20% discount still runs on Friday").

## 7. Save
Save `posts/<yyyy-mm-dd>-<platform>-<slug>.md`:

```markdown
# <platform> post · <date> · <account or brand>
Status: ready for review
Angle: <one sentence>   Type: <teach|show|prove|talk>
Angle scores: <A: 9 · B: 7 · C: 6, one line each>

## Post
<exact text to publish>

(<n> characters)

## Media
<image brief, carousel slides or the video-script file>

## Other hooks
- …
- …

## QA
<passed, or the open items>
```

Reply in 3 lines: the angle, the post's first line, and the file path.
