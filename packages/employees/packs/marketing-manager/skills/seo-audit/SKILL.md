---
name: seo-audit
description: Audit a site's key pages for search basics and search intent, compare with who ranks, and list the fixes worth doing first - each with the exact change, impact and effort.
argument-hint: "[site URL or page list] [target terms]"
license: MIT
---
The output is a prioritised fix list someone can work through this week: each row says which page, what's wrong,
the exact fix (the new title, the missing section), and why it matters. No generic advice ("improve content quality").

## 1. Scope
- **Pages**: the home page plus up to 5 key pages - pricing, the main product or service pages, the top blog post,
  and any page the user names. Find them from the home page's navigation. If the user gave saved HTML or text files
  instead of URLs, audit those.
- **Target terms**: 3-5 search terms the business should rank for, from the request or memory. If none, derive them
  from the product and buyer (what would the buyer type when they have the problem?) and say they're proposed.
  Map each term to the page that should rank for it; a term with no matching page is itself a finding.

## 2. Check each page
Fetch it (web_fetch) and check, recording what you actually see:
- **Title**: present, unique, under ~60 characters, includes the page's target term near the start, says what the page
  offers. Write the exact current title.
- **Meta description**: present, 140-160 characters, includes the term, gives a reason to click.
- **H1**: exactly one, matches the searcher's intent and the term (not a slogan like "Welcome").
- **Headings**: H2s cover the questions a searcher has, in a sensible order.
- **Intent match**: does the page give what the searcher wants (a guide, a comparison, a price, a sign-up)? Compare
  with what ranks (step 3).
- **Content depth**: thin pages (under ~300 words of real content on a page meant to rank), duplicate or near-duplicate
  text across pages, missing basics (price, who it's for, how it works, FAQs).
- **Internal links**: links from strong pages (home, blog) to money pages with descriptive anchor text; orphan pages.
- **Images**: missing alt text on meaningful images (check `<img` tags without `alt` or with empty alt).
- **Technical basics you can see in the HTML**: `<meta name="robots" content="noindex">` on a page that should rank,
  a canonical pointing elsewhere, missing `lang`, no structured data where it would help (Product, FAQ, LocalBusiness,
  Article). Don't claim speed or Core Web Vitals results unless you measured them.
Read `references/checks.md` for thresholds and examples of good fixes.

## 3. Compare with who ranks
For each target term, web_search it and look at the top 5 results:
- Who ranks (competitors, directories, publishers)? Is our site there?
- What format wins (guide, list, tool, product page, comparison)? What do those pages have that ours doesn't
  (depth, a table, pricing, FAQs, reviews, freshness)?
- One line per term: "To compete for <term>, <page> needs <specific change>", or "Not winnable soon: <why>, target
  <longer, more specific term> instead".
If search is unavailable, say so and skip this step rather than guessing rankings.

## 4. Prioritise
Make one table of fixes. **Impact**: High if it affects a money page or a target term, or blocks indexing; Medium if it
improves click-through or a supporting page; Low for polish. **Effort**: S (minutes, e.g. a title), M (hours, e.g. a
new section), L (days, e.g. a new page). Sort by impact, then effort. Merge duplicates (one row for "add meta
descriptions to 4 pages", listing them).

Every fix must be concrete: write the proposed new title and meta description in full, the H1 wording, the section
headings to add, the internal link (from page → to page, anchor text).

## 5. Write the report
Save `reports/seo-audit-<yyyy-mm-dd>.md`:
1. **Summary**: 3 bullets - the biggest problem, the quickest win, the term we can realistically win.
2. **Fixes**: table - # · Page · Issue (what you saw) · Fix (exact) · Impact · Effort.
3. **This week**: the top 3 fixes, in order.
4. **Target terms**: term → page → who ranks → what it would take.
5. **Page notes**: per page, the raw findings (current title, meta, H1, word count, issues).
6. **Not checked**: anything you couldn't verify (speed, backlinks, Search Console data) and how to get it.

## 6. Report back
Reply with the summary and "this week" list and the file path. Offer to brief the Content Creator for any new page or
section in the list.
