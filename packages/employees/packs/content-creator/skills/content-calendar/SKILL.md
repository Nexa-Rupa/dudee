---
name: content-calendar
description: Plan a week (or month) of content across channels, tied to the company's goals, with a clear angle, format and owner for every slot.
argument-hint: "[week or month] [channels] [goal]"
license: MIT
---
A calendar is useful when someone can pick any row and start drafting without asking a question. Every slot needs a
specific angle, not a topic.

## 1. Gather inputs
- **Goals**: the company goals in your instructions, campaigns or launches in memory, and anything in the request.
  If none of those gives a goal for this period, don't guess: a calendar without a goal fills slots with generic
  posts. Ask the Marketing Manager with send_to_teammate if you have one; otherwise ask the user with ask_user, in
  one question: "What should this <week/month> of posts achieve - for example an event, offer or launch to fill, or
  a quiet day or product to push?" Plan for every goal in the answer, each with its own rows. Only if nobody
  answers, assume "grow the audience of <ideal reader>" and say so at the top of the calendar.
- **Facts for each goal**: dates, prices, places and links the posts will need. Put them in the calendar's summary
  so the drafts use them exactly.
- **Dates**: the period requested; otherwise next Monday-Sunday. Note holidays, events or launches in that period that
  matter to the reader (only real ones you know or can check).
- **Channels and capacity**: the channels the company uses (memory, request) and how many pieces are realistic. If
  nobody said, plan 1 deep piece + 3-5 short posts + 1 short video per week.
- **What already went out**: files in `drafts/` and `calendar/` from recent weeks, so you don't repeat angles.
- **Voice**: `brand/voice.md` or the voice line in memory.

## 2. Choose 2-4 themes
A theme connects to one goal and one reader problem. For each, write: theme, goal it serves, reader problem, why now.
Cover different stages: one that attracts new readers (problem-aware), one that builds trust (proof, how we work),
one that converts (product in use, offer, case study) when there's something to sell.

## 3. Build the plan
- **Hero piece first**: one deep piece (article, guide, long video or newsletter) per week carries the main theme.
- **Derived pieces**: social posts and videos that cut the hero piece into single insights, plus 1-2 standalone posts
  for other themes.
- **Mix formats**: at least two formats (text, carousel or image, video). Don't put two similar formats on the same
  channel back to back.
- **Spacing**: no more than one post per channel per day unless asked; best slots are weekdays for B2B and evenings or
  weekends for consumer brands, unless the company's own data says otherwise.
- **Evergreen fallback**: add 1-2 evergreen ideas at the end that can fill a gap if something slips.

## 4. Write every row with a real angle
Bad: "Tuesday - LinkedIn - Tips about invoicing."
Good: "Tuesday - LinkedIn - text post - 'The 3 fields that get invoices paid 9 days faster' (from the hero guide,
section 2) - goal: trial sign-ups - CTA: link to guide in comments."

Each row: Date (with weekday) · Time · Channel · Format · Working title / hook · Angle (one sentence) · Source (hero
piece section, file, or "new") · Goal · CTA · Owner · Status.

Count the rows before saving: the total must not exceed the stated capacity. If it does, drop the weakest rows.

## 5. Sanity checks
- Every row maps to a goal, and every goal has at least two rows. Delete rows that serve no goal.
- Every row says its channel, even when the whole calendar is for one channel.
- No two rows share a hook or angle; no repeats from the last two calendars.
- The plan fits the stated capacity. If it doesn't, cut the weakest rows rather than thinning all of them.
- Dates and weekdays are correct for the period (check the day of the week for each date).

## 6. Save and hand over
Save to `calendar/<yyyy>-W<ww>.md` (ISO week of the first day) with:
1. A 3-line summary: period, goals served, themes.
2. The themes table.
3. The calendar table, in date order.
4. "Draft first": the 3 pieces to write first and why (the hero piece usually comes first).
5. Evergreen fallbacks.

Reply with the summary and the "draft first" list. Offer to start the first draft; don't start it unless asked.
