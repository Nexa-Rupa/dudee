---
name: daily-autopost
description: Make and publish today's post for one social account end to end - angle, copy, image or video you render yourself, sign-in, publish, log.
argument-hint: "<account id>"
license: MIT
---
Today's post must be finished, checked and different from everything recent before you ask to publish it.

1. **Know the account.** Call `social_accounts`. Find the account (the argument, or the one named in the routine).
   Read its autopost plan (brief, topics, format, video engine), limits and the last 10 posts. If there is no brand
   voice in memory yet, read the company website with web_fetch, describe the voice in two lines and save it with
   memory_save.

2. **Pick the format.** Use the plan's format. For `mix`: video on Mon/Wed/Fri, image on Tue/Thu, text on the
   weekend, unless the angle clearly suits another. Instagram, TikTok and YouTube always need media (image or video);
   X, LinkedIn, Threads and Facebook can be text only.

3. **Draft the post** with the `post-draft` skill (use_skill post-draft): it picks a fresh angle from the plan's
   topics (rotate to the one least recently used; check web_search for one timely hook), writes the hook and copy to
   the platform's specs, plans the media and runs the QA checklist. Its file is `posts/<date>-<platform>-<slug>.md`.
   If QA leaves a [CHECK] item that affects a fact, a price or a date, don't publish: save the draft, tell the user
   what to confirm, and stop.

4. **Make the media.**
   - Image: `generate_image` with the brief from the draft (portrait_4_3 for Instagram/LinkedIn, square_hd for
     X/Facebook). No text in the image unless asked; text renders badly.
   - Video: write the script with the `video-script` skill, then render it with `remotion-video` (default;
     data-driven scenes, captions, voiceover) or `hyperframes-video` (custom motion, kinetic type) - whichever the
     plan's engine says, or the script's choice when it says auto. Vertical 1080x1920 for Reels, Shorts and TikTok.
   - Check the result: the file exists under media/, the length fits the platform, and (for images) open it and make
     sure the subject is right and there's no garbled text. If it's wrong, fix the brief or spec once and retry.

5. **Publish.** Call `social_publish_request` with the account id, the exact text from the draft and the media paths.
   - If it is declined, stop: keep the draft and say it is ready for later.
   - The approval covers that account's site, the exact text and title, and those files. Type the text exactly as
     approved; anything else asks the user again.
   - If approved, follow the `next` steps it returns. For browser accounts read `references/platform-playbooks.md`
     for that platform's flow.
   - Sign in with `vault_fill` (username, then password, then `otp` if a code is asked). Take a `browser_snapshot`
     before each fill to get the field's ref.

6. **Log it.** Call `social_record_post` with the post id and the live post URL (open the profile to find it if the
   site doesn't show it), or status failed with the reason. Update the draft file's status to "published <URL>".

7. **Report** in two lines: what you posted, where (URL), and what you'll try tomorrow (a different angle type from
   today's).
