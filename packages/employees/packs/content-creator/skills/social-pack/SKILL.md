---
name: social-pack
description: Turn one idea, article or update into ready-to-post copy for LinkedIn, X, Instagram and a short-video script - each written for its platform, not copy-pasted.
argument-hint: "<idea, link or file to repurpose> [channels]"
license: MIT
---
One source, several native posts. A reader who follows the company on two platforms should get something different
on each, built around the same core insight.

## 1. Read the source and the voice
- The source: the file (files_read), the link (web_fetch) or the idea in the message. Read all of it.
- The voice: `brand/voice.md` or the voice line in memory. If neither exists, write plainly and say so.
- Channels: from the request; otherwise LinkedIn, X, Instagram and one short video.

## 2. Find the insight
Write these down before any copy (they go at the top of the output file):
- **Core insight** - one sentence a reader could repeat to a colleague. Not a topic ("our new feature") but a point
  ("You can reconcile 300 invoices in 10 minutes if the bank feed is matched first").
- **Proof** - the 2-3 strongest specifics in the source: numbers, a customer example, a before/after, a step.
- **Audience** - who on these channels cares, and why now.
- **Action** - what the reader should do next (read the article, try it, reply, save the post).

If the source has no real insight (a pure announcement), find the reader benefit inside it and lead with that.

## 3. Pick hooks
Read `references/hooks.md`. For each channel, write 3 hook options using different patterns, then pick the one that
is most specific and most true. Keep the two runners-up in the file under "Other hooks" so the user can swap.

## 4. Write each channel
Read `references/platform-limits.md` and stay inside the sweet spots.

**LinkedIn** (120-220 words)
- Line 1: the hook, alone, under ~150 characters so it shows before "see more".
- Body: a short story or the proof, in lines of 1-2 sentences with blank lines between. One idea.
- Takeaway: the lesson or steps, as plain text or a short list (max 5 items).
- Close: a specific question to invite real replies, or the action. 0-2 hashtags at the very end, or none.
- No links in the body unless the user wants them (LinkedIn shows fewer posts with links); put "link in comments"
  only if the brand does that.

**X**
- Single post: 180-260 characters, the insight plus one proof. Must stand alone.
- Thread (5-7 posts): post 1 is the hook and promise ("How we cut X from 6 days to 2. 🧵" only if the brand uses
  emoji); each post makes one point and makes sense if read alone; the last post gives the action. Number them 1/…
- No hashtags, or one at most.

**Instagram carousel** (6-8 slides)
- Slide 1: the hook in under 8 words, big. Slide 2: why it matters. Slides 3 to N-1: one step or point each, under
  25 words per slide. Last slide: the action ("Save this for month-end").
- For each slide write: the on-slide text, and a one-line visual direction.
- The carousel must be worth saving on its own: if the source has a tip, a method or a checklist, the middle slides
  teach it completely (the actual steps, not "we'll show you"). The offer, event or product goes on the last 1-2
  slides as the next step. A carousel that only lists event details is an advert; people swipe past those.
- Caption: 80-150 words, first line restates the hook, then context, then the action. Up to 5 relevant hashtags at
  the end (specific ones like #smallbusinessaccounting, not #business).

**Short video** (Reels/Shorts/TikTok, 25-45 seconds)
- A table: Time · Spoken line · On-screen text · Shot/visual.
- 0-2 s: the hook, spoken and on screen. Then 3-5 beats, one point each. Last 3-5 s: the action.
- Spoken lines are short enough to say in one breath; on-screen text under 7 words; captions on (most watch muted).
- Estimate the runtime at ~2.5 spoken words per second and show the total.

Only write the channels requested. If a channel would be a weak fit for this insight, say so instead of forcing it.

## 5. Visuals (only if asked)
If the user wants images, use the `post-visuals` skill for the carousel cover or the LinkedIn image. Generating costs
money and asks first. Otherwise describe the visual in one line per post.

## 6. Edit
Run `edit-pass` on every piece. Then check across the pack:
- Each channel's hook is different, and each is specific to the insight.
- No post repeats another word for word.
- Every number and claim is in the source (or marked `[CHECK: …]`).
- Character and word counts are inside the limits; note the count after each piece, e.g. `(212 words)`.

## 7. Save and hand over
Save one file, `drafts/social-<slug>.md`:

```markdown
# Social pack: <title>
Source: <file or link> · Audience: <…> · Action: <…> · Status: ready for review

Core insight: <…>
Proof: <…>

## LinkedIn
<post>
(<n> words)
Other hooks: <…> / <…>

## X
### Single post
<post> (<n> chars)
### Thread
1/ …

## Instagram
### Carousel
Slide 1 - Text: … · Visual: …
### Caption
…

## Short video
| Time | Spoken | On screen | Visual |
…
Estimated runtime: <n> s

## Checks for the user
- <[CHECK] items, or "none">
```

Reply with the core insight, the file path, and the one post you'd publish first and why.
