---
name: video-script
description: Script and storyboard a short vertical video (Reels, Shorts, TikTok, 15-45 s) - hook, timed beats, spoken lines, on-screen text, shots - ready to render with remotion-video or hyperframes-video.
argument-hint: "<topic or post file> [platform] [seconds]"
license: MIT
---
Most people watch muted and decide in the first second. Script for that: the hook is seen and heard at 0 s, every beat
makes one point, captions carry the words, and the last beat tells them what to do.

## 1. Brief (write it at the top of the file)
- **Viewer**: who should stop scrolling, and what they care about.
- **One takeaway**: the sentence a viewer could repeat after watching.
- **Proof**: the specific fact, demo, number or before/after that makes it believable (from the brief, memory or a
  source; never invented).
- **Action**: follow, save, comment a keyword, book, visit the link in bio.
- **Length**: from the request or plan; otherwise 25-35 s. Platform limits: Instagram Reels up to 90 s for autopost,
  TikTok and Shorts up to 60 s here.
- **Engine**: remotion (text, stats, images, captions - most daily videos) or hyperframes (custom motion, kinetic
  type, animated charts). Pick remotion unless the idea needs custom motion.

## 2. Pick a structure
| Structure | Beats | Good for |
|---|---|---|
| Tip | hook → problem → fix (1-3 steps) → result → action | teaching |
| Myth vs fact | hook (the myth) → why people believe it → the fact + proof → what to do → action | contrarian, educational |
| Before / after | hook (the after) → before → what changed (2-3 beats) → after again → action | product, process |
| Behind the scenes | hook (the surprising bit) → 3-4 process beats → the result → action | craft, culture |
| List | hook (N things) → one beat per item → recap → action | quick value, saves |

## 3. Write the beats
For each beat, a table row: **Time** (start-end in seconds) · **Spoken** (voiceover line, or "-" if none) ·
**On screen** (text overlay, under 7 words) · **Visual** (what we see: scene type for remotion - title, text, bullets,
stat, image, quote, cta - or the motion idea for hyperframes).

Timing rules:
- Hook: 0-2 s. Spoken and on screen at once. It is the whole promise of the video.
- Each middle beat: 3-6 s, one point.
- Action: the last 3-5 s.
- Spoken pace: ~2.5 words per second. Sum the spoken words / 2.5 and check it fits the beat lengths; cut words, not
  time, if it doesn't.
- On-screen text never repeats the spoken line word for word; it's the key words.
- A visual change at least every 3 seconds (new scene, zoom, text animation).

## 4. Captions and audio
- Captions: list them with start/end times, 1-3 s each, matching the spoken lines (these go straight into the spec).
- Voiceover: recommended for explainers; write it so it sounds natural spoken (contractions, short sentences).
- Music: only if the brand has music it may use; otherwise none. Note "no music" rather than suggesting a track.

## 5. Visual plan
- Brand colours (memory or website) for background, text and accent; a readable font.
- List any images to generate (one-line brief each, portrait_16_9) or files to reuse from media/.
- Keep the top and bottom 15% of the frame free of key text (app buttons cover them).

## 6. Check
- The first row of the beats table is exactly `0-2` seconds, and its spoken line is 5 words or fewer (2 s × 2.5
  words/s). If the hook needs more words, it's not a hook yet: shorten it, and move the rest to the next beat.
- The hook names the specific thing the video is about (the technique, the number, the result), not a general
  promise ("Want better bread?").
- For every beat: spoken words ÷ seconds ≤ 2.5. Write the word count next to each row.
- Hook works muted (on-screen text alone makes sense).
- Total runtime within ±10% of the target and within the platform limit; show the total.
- Every claim is sourced; no invented stats or testimonials.
- One takeaway; the action is a single, clear request.

## 7. Save and hand over
Save `videos/<yyyy-mm-dd>-<slug>-script.md` with: the brief, the beats table, captions, visual plan, total runtime,
engine. If the user wants the video now, continue with the `remotion-video` (or `hyperframes-video`) skill and use
this script as its step 1. Otherwise reply with the hook, the runtime and the file path.
