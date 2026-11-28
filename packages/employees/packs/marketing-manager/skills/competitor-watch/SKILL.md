---
name: competitor-watch
description: Check what competitors changed (pricing, plans, positioning, launches, content) since last time, what it means for us, and the three things to do about it.
argument-hint: "[competitor names or URLs]"
license: MIT
---
The value is in the diff and the "so what". A list of competitor features is not a report; "they cut their entry price
by 40% and now undercut us for teams under 10 - here's what we do" is.

## 1. Know who and what we compare against
- **Us**: product, buyer, price and positioning from memory. If memory lacks our price or headline, fetch our own
  home and pricing pages first and save them.
- **Competitors**: the names in the request, else those in memory. If there are none, web_search
  "<our category> alternatives", "<our product> vs" and "best <category> for <our buyer>"; pick the 3-5 that the same
  buyer would consider (not the biggest names in general). Save them with memory_save, one line each with the URL.
- **Last time**: search memory for each competitor's last-seen pricing, headline and plans, with dates. If there is
  nothing, this run sets the baseline - say so in the report.

## 2. Collect, per competitor
Fetch (web_fetch), or read snapshots if the user gave you files instead:
1. **Home page** - the headline and subheadline word for word, the main call to action, who they say it's for.
2. **Pricing page** - every plan: name, price, billing period, the limit that matters (seats, usage), free trial or
   free plan. Note the currency.
3. **Changelog, blog or news** - items from the last 30 days (or since last run): launches, big features, integrations,
   funding, acquisitions.
4. Optional, when relevant: their reviews page (G2/Capterra) for repeated complaints, their job ads for direction.
Record the URL and the date for every fact. If a page fails to load, say so; don't fill the gap from memory of the
internet.

## 3. Find the real changes
Compare with last time. A change counts if it is one of:
- **Pricing**: a price, plan, limit, trial or free tier changed.
- **Positioning**: the headline, the named buyer or the main promise changed.
- **Product**: a launch or feature that overlaps something we sell or plan to.
- **Go-to-market**: a new channel, partnership, big content or ad push, a new market or language.
- **Company**: funding, acquisition, leadership change, layoffs.
Ignore cosmetic changes (redesigns, new photos) unless the message changed.

For each change, rate the **threat or opportunity** for us: High (affects our buyer's choice this quarter), Medium,
Low - and say in one line why.

## 4. Decide what it means and what to do
- **What it means for us**: 2-4 bullets. Where are we now weaker or stronger? Which of our buyers might switch, and why?
- **Recommended actions**: at most 3, ranked. Each: the action, the owner (us, Content Creator, the user), effort
  (S/M/L), the expected effect, and how we'll know. Prefer actions we can start this week: a comparison page, a
  pricing-page change, a sales one-liner, a content angle. If nothing important changed, say so and recommend nothing
  rather than inventing work.

## 5. Write the report
Read `references/report-template.md` and follow it exactly. Save to `reports/competitors-<yyyy-mm-dd>.md`.

## 6. Update memory
For each competitor, save one line with memory_update (replace the previous line for that competitor, or memory_save
if none): `Competitor <name> (<url>) as of <date>: headline "<…>"; plans <name $price/period, …>; notable: <…>`.
Next week's run diffs against these lines.

## 7. Report back
Reply with the three-bullet summary from the report and the file path. If a change is High and time-sensitive (for
example a price war on our core plan), say so in the first line.
