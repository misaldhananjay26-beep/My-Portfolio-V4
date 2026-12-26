# Content update guide

How to update this portfolio's content safely, without breaking the
live site at https://arjunapro.site/ or the files search engines and
AI assistants read. This guide is documentation; following it still
needs the owner's go-ahead before anything is deployed.

## Files that must stay consistent

- `index.html` — the page itself.
- `sitemap.xml` — currently one URL with image and video entries.
  If a featured image or video is added or removed, update its entry
  here in the same change, with an accurate caption.
- `robots.txt` — allows crawling and points to the sitemap. Do not
  block pages here by accident while editing something else.
- `llms.txt` — a plain-text summary of who Dhananjay Misal is and
  what his projects are. When a flagship project changes status,
  update this summary too, or assistants will repeat stale facts.
- `manifest.json` — name and icons for installable-web-app prompts;
  keep the name matching the site title.
- `ads.txt` — leave untouched unless the advertising setup itself
  changes.

## Rules for every content change

1. **Honest status only.** Projects are described as they are:
   live, in testing, or planned. No invented users, revenue, awards
   or partnerships.
2. **Real media first.** Use real photos and official source images;
   stock imagery is a last resort, and AI-generated imagery is never
   presented as a real photo of a person or event.
3. **Alt text and captions** for every new image or video (see
   [ACCESSIBILITY-CHECKLIST.md](ACCESSIBILITY-CHECKLIST.md)).
4. **Verify every link opens** before publishing, including links
   inside captions and buttons. A link that 404s costs more trust
   than no link.
5. **One change, one check.** After publishing, open the live page
   from outside (not just the editor preview), at phone width, and
   confirm the change is really there and nothing else shifted.

## What not to do here

- Do not re-point the domain or DNS as part of a content edit.
- Do not delete old project sections to make room; archive or
  summarise them so existing links keep meaning something.
- Do not paste passwords, tokens or private contact details into any
  file in this repository; it is public-facing.
