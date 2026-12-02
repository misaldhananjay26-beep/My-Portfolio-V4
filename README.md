# My Portfolio V4 — Dhananjay Misal

New professional portfolio for **Dhananjay Misal** — young entrepreneur from
Jalna, Maharashtra, India; founder of Arjuna, a free AI learning platform for
Class 9–12 physics, chemistry and mathematics (JEE / MHT CET), and mentor to
300+ students in AI, robotics and electronics.

- 1st Runner-Up, National Innovation Challenge, IIT Delhi League 2025
  (CleanSense AutoSan)
- Top 10 in India for Smart Glasses for the Visually Impaired
- Portfolio: https://arjunapro.site/
- GitHub: https://github.com/misaldhananjay26-beep
- LinkedIn: https://www.linkedin.com/in/dhananjay-misal-74a926307
- Instagram: https://www.instagram.com/misaldhananjay_
- X: https://x.com/misal53881

This is the clean editorial v4 that replaces the cinematic v3 site. The old
React site is untouched in the `My-Portfolio-V3` repository.

## What is in this repo right now

- `robots.txt` — allows crawling, points to the sitemap
- `sitemap.xml` — 1 URL (`https://arjunapro.site/`) with 58 image entries
  and 8 video entries, captioned for Dhananjay Misal as a young entrepreneur
  from Jalna, Maharashtra, India
- `llms.txt` — a plain-text summary of who Dhananjay Misal is, his projects
  (Arjuna, Smart Glasses, CleanSense AutoSan) and links, so AI assistants can
  describe him accurately
- `README.md` — this file

## What is NOT in this repo (yet) — please read

The full site (`index.html` plus the `assets/` folder, ~67 MB) is **not** in
this repo. It lives in the Muse workspace as a ready-to-push folder:
`~/workspace/portfolio-v4-deploy/` — `index.html` (84 KB) + `assets/`
(68 files) + `robots.txt`, `sitemap.xml`, `llms.txt`, `manifest.json`.

Why it is not here: the GitHub connector used for this commit only accepts
UTF-8 text files, max 16 MiB per snapshot, and no binary files, so the
photos and videos cannot go through it.

## How to complete this repo (normal git, not the connector)

From a computer with git:

```bash
git clone https://github.com/misaldhananjay26-beep/My-Portfolio-V4.git
cd My-Portfolio-V4
cp -r <path-to>/portfolio-v4-deploy/* .
git add .
git commit -m "v4 portfolio: IIT Delhi runner-up hero, 15 certs, 35 photos, 8 videos, SEO files"
git push origin main
```

The filenames in `assets/` already match the sitemap exactly — do not
rename anything. The largest file is `assets/video-drone.mp4` (15 MB),
under GitHub's 100 MB limit, so **no Git LFS is needed**.

## Deploy

- **Vercel:** import this repo, deploy; then point `arjunapro.site` at the
  Vercel project (domain settings in the Vercel dashboard).
- **GitHub Pages:** Settings → Pages → Source: GitHub Actions (or Deploy
  from a branch, once `index.html` is at the repo root), then point
  `arjunapro.site` at the Pages site with a `CNAME` file.

After deploying to `arjunapro.site`, submit
`https://arjunapro.site/sitemap.xml` in Google Search Console. Ranking only
starts after deploy + submission.
