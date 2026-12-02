# Deploy My-Portfolio-V4 — Dhananjay Misal

Prepared 2026-12-02 (evening IST). This folder is the complete v4 portfolio,
ready to push with normal git. Hero is the IIT Delhi 1st Runner-Up photo
(`assets/iit-delhi-runnerup.jpg`).

## What is in this folder

- `index.html` (84 KB) — the v4 portfolio page
- `assets/` — 68 files, 67 MB total (photos, certificates, posters, 8 videos,
  2 PDFs). Every file the page references and every file the sitemap lists
  is here — verified, zero missing.
- `robots.txt`, `sitemap.xml` (58 images + 8 videos), `llms.txt`
- `manifest.json`

Largest single file is `assets/video-drone.mp4` (15 MB) — under GitHub's
100 MB limit, so **no Git LFS is needed**. Filenames already match the
sitemap exactly; do not rename anything.

## Step 1 — create the repo (only you can do this, ~30 seconds)

On github.com: **New repository → name `My-Portfolio-V4` → Public →
do NOT add a README**. The Muse GitHub connection cannot create repos
(it gets `403 Resource not accessible by integration`).

## Step 2 — push this folder from a computer (normal git)

```bash
git clone https://github.com/misaldhananjay26-beep/My-Portfolio-V4.git
cd My-Portfolio-V4
cp -r ~/workspace/portfolio-v4-deploy/* .
git add .
git commit -m "v4 portfolio: IIT Delhi runner-up hero, 15 certs, 35 photos, 8 videos, SEO files"
git push origin main
```

(If this folder lives on a different computer, copy it there first — e.g.
USB drive, Google Drive, or `scp`. The Muse connector cannot push binary
files, which is why this step needs normal git.)

## Step 3 — point arjunapro.site at it

- **Vercel (recommended):** Import Project → `My-Portfolio-V4` → deploy →
  add custom domain `arjunapro.site`. If Vercel still shows the 403 team
  error for `misaldhananjay26-beeps-projects`, grant access in the Vercel
  dashboard first.
- **Or GitHub Pages:** repo Settings → Pages → Source: GitHub Actions
  (or Deploy from a branch, since `index.html` is at the root), then add a
  `CNAME` file containing `arjunapro.site`.

## Step 4 — after it is live on arjunapro.site

1. Submit `https://arjunapro.site/sitemap.xml` in Google Search Console.
2. Enable Auto Ads in the AdSense dashboard (script
   `ca-pub-5070885459873158` is already in the page head).

Google ranking only starts after deploy + sitemap submission.

## One small fix still open

The page hero is the runner-up photo, but the share-preview image
(`og:image` / `twitter:image` / JSON-LD `image`) still points to
`assets/iit-delhi-cert.jpg` (900×1600, League 2025 alt text). When someone
shares arjunapro.site, the preview will show the certificate photo, not
the hero. Fix before deploying: point those three tags at
`assets/iit-delhi-runnerup.jpg` (1600×1066) with matching alt text.
