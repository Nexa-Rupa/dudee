---
name: campaign-plan
description: Turn a goal ("more sign-ups for X") into a concrete campaign - target number and date, audience, message, at most three channels with assets, budget and metrics, a two-week timeline, and briefs for the team.
argument-hint: "<goal> [budget] [dates]"
license: MIT
---
A plan is good if the team could start tomorrow and everyone would know what success looks like on day 14.

## 1. Make the goal measurable
- Restate it as **a number, a metric and a date**: "150 trial sign-ups from new visitors between 1 and 31 December".
- If the user gave none, propose one from what you know (traffic, past results in memory, the price point) and say
  it's a proposal. Ask (ask_user) only if the goal is so unclear that any plan would be a guess.
- Work back to a **funnel**: what has to happen for the number to be hit. Example: 150 sign-ups at a 3% visitor →
  sign-up rate needs ~5,000 targeted visitors. Use real rates from memory; otherwise say they're assumptions and use
  conservative benchmarks (label them).
- Note the **budget** (money and people's time) and the **constraints** (dates, brand rules, channels we can't use).
- Write down the **key facts** the campaign depends on, exactly as given: start dates, prices, offer terms, places,
  proof numbers. Put them in the plan's Goal section so everyone (and every brief) uses the same ones.

**Facts vs assumptions.** A plan needs some assumptions (conversion rates, cost per click). Label every one in the
plan as `Assumption:` with why it's reasonable. Never present an assumption as a fact, and never put a guess into
anything customers will see: no invented seat limits, salary figures, discounts, payment plans, deadlines or
testimonials. If an offer would help ("early-bird price"), propose it as a decision for the user, not as fact.

## 2. Pick the audience and the message
- **Segment**: one specific group (job, company type, situation, trigger) - not "small businesses".
- **Their problem** in their words, and **the moment** they feel it (that's when the campaign should reach them).
- **The promise**: one sentence of what we do for them, with the proof (a number, a customer, a demo).
- **Why now**: the reason to act this month (a launch, a season, a deadline, an offer - only real ones).
- **Objections**: the top 2-3 reasons they won't act, and how the campaign answers each.
Pull from memory and the website; research (web_search) where we know little - forums, reviews, competitor pages.

## 3. Choose at most three channels
Read `references/channel-guide.md`. Start with every owned channel listed in memory (email list, each social
account, YouTube, the website) and say for each whether it's in the plan and why; they're the cheapest reach you
have. For each candidate channel, judge: is this audience there with the right intent,
can we produce for it with our capacity, can we measure it, what does it cost. Pick the best 1-3 and write one line on
why each wins and one line on a channel you rejected and why.

## 4. Plan each channel
For each channel, a block with:
- **Angle**: the specific message on this channel.
- **Assets**: each piece with format and length ("LinkedIn carousel, 7 slides", "landing page section with 3 FAQs").
- **Call to action** and where it leads (the URL or page; flag if a page needs building).
- **Budget / effort**: money and hours.
- **Target**: the channel's share of the goal (e.g. 2,000 visitors → 60 sign-ups).
- **Metric and tracking**: what we measure, where (UTM tags `utm_source/medium/campaign`, the analytics report), and
  the number by day 7 that says it's working (a leading indicator).

## 5. Timeline
A two-week table: Day · Task · Owner · Asset · Done when. Start with what unblocks others (landing page, tracking),
put launches early enough to learn by day 7, and schedule a day-7 check: what we look at and what we'd change.

## 6. Risks
2-4 lines: what could make this fail (low traffic, weak offer, an approval or launch slipping) and the fallback.

## 7. Brief the team
For the first assets, send_to_teammate the Content Creator (and the Research Analyst if research is needed) with:
audience, the one point, format and length, channel, call to action, facts they may use, and the deadline. Note in the
plan who was briefed and when.

## 8. Save and report
Save to `plans/<campaign-slug>.md` using `references/plan-template.md`. Reply with the goal, the three channels, the
first three tasks and the file path.
