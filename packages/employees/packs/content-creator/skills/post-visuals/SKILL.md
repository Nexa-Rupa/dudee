---
name: post-visuals
description: Create on-brand images for posts (carousel covers, blog headers, thumbnails) with generate_image, or short video clips with fal_run - briefed like a designer, checked before handover.
argument-hint: "<what the visual is for>"
license: MIT
---
Generating costs money and asks the user first, so brief carefully and generate once.

## 1. Decide what the visual must do
One line: what the viewer should understand or feel in under a second. A visual that just decorates the post is
optional; one that shows the result, the before/after, the product in use or the key number earns its place.

## 2. Pick the format
| Use | image_size | Notes |
|---|---|---|
| Blog header, LinkedIn link image, YouTube thumbnail | landscape_16_9 | Keep the subject in the middle third; titles get overlaid |
| Feed post, carousel slide, X image | square_hd | Bold, simple shapes read on phones |
| Instagram/LinkedIn portrait post | portrait_4_3 | Most screen space in the feed |
| Story, Reel or Short cover | portrait_16_9 | Leave the top and bottom 15% clear for app buttons |

## 3. Write the prompt like a brief
Include, in this order: subject (what and who, doing what) · setting · composition (close-up, wide, flat lay, rule of
thirds, negative space for text) · lighting · colour palette (from the brand voice or website: name the colours) ·
style (photo, flat illustration, isometric 3D, hand-drawn) · mood. Add what to avoid: "no text, no logos, no
watermarks, no extra fingers".
- No words in the image unless the user asks; image models render text badly. When text is needed, use a model good at
  it (fal-ai/ideogram/v3 or fal-ai/recraft-v3) and keep it under 6 words.
- No real people's likeness, no competitor logos, nothing that looks like a stock-photo cliché (handshakes, people
  pointing at laptops) unless the brand wants that.

Example: "Overhead flat lay of a wooden desk with a laptop showing a simple bar chart going up, a coffee cup and a
paper invoice with a green paid stamp; soft morning window light from the left; muted teal and warm sand colours;
clean modern photo style; generous empty space on the right for a headline; no text, no logos."

## 4. Generate
generate_image with num_images: 2 and the format from step 2. For a short clip, use fal_run with a text-to-video model
(for example fal-ai/kling-video/v2.1/standard/text-to-video with { prompt, duration: "5" }); video takes a few minutes.
If the user declines the cost, save the prompt so they can run it later and stop there.

## 5. Check before handover
Open each result's file path and check: subject correct, no garbled text or extra limbs, nothing off-brand, works at
phone size, space left for any overlay text. If both fail, adjust the prompt once (say what you changed) and ask before
generating again.

## 6. Hand over
Say which file you recommend and why in one line, give its path under media/, and save the prompt next to the draft it
belongs to (a "Visual" line in the draft file) so it can be reused.
