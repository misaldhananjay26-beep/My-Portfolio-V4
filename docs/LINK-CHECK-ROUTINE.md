# Link Check Routine

A portfolio is only as good as its links. One dead project link costs
more trust than a missing section, so links get checked on a routine,
not when someone complains.

## What to check

- Every project card: live demo, repository, and video links.
- Social profiles in the header and footer.
- Download links (resume, APK, deck) — confirm the file that opens is
  the current version, not an old upload with the same name.
- Contact actions: email opens a compose window, phone number dials the
  right number, map links open the right place.

## How to check

1. Open the site in a private/incognito window, signed out, the way a
   stranger sees it. Links that only work while signed in are broken
   for visitors.
2. Click, do not hover. A link can look right and still land on a
   login wall, a 404, or the wrong project.
3. Check on a phone-width screen too; tap targets that overlap on
   mobile send people to the wrong place.
4. After any deploy, re-check the links on the changed pages first,
   then the header and footer.

## Fixing

- Prefer the canonical URL (the final address after redirects) so the
  link does not depend on a redirect staying alive.
- If a project is paused, say so on the card instead of linking to a
  dead demo.
- Record the check date in the commit message so the next check knows
  when links were last verified.
