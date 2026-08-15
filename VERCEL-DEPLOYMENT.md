# Vercel Deployment Guide — The Lawrence Support Page

Your contact support page is a **pure static site** (HTML/CSS/JS, no build step). This guide gives you the exact settings to deploy it on Vercel in under 2 minutes.

## 1. Deploy via GitHub Import (Recommended)

1. Go to [vercel.com](https://vercel.com) and sign in with your **GitHub** account.
2. Click **Add New → Project**.
3. Find and select the repository **`thelawrence-ai/support`**, then click **Import**.
4. Vercel will auto-detect the `vercel.json` file already committed to the repo — leave the Framework Preset as **"Other"**.
5. Click **Deploy**. You'll get a live URL like `thelawrence-ai-support.vercel.app` instantly.

## 2. Settings in the Vercel Dashboard

If you want to configure these manually (or verify after import), use:

| Setting | Value | Where |
| --- | --- | --- |
| Framework Preset | Other | Project Settings → General |
| Build Command | *(leave empty / override = off)* | Project Settings → General |
| Output Directory | `.` (dot — the project root) | Project Settings → General |
| Install Command | *(leave empty / override = off)* | Project Settings → General |
| Root Directory | `/` | Project Settings → General |
| Node.js Version | N/A (no Node used) | — |

## 3. What the Committed `vercel.json` Configures

A `vercel.json` file is already pushed to the repository with these settings:

```json
{
  "buildCommand": null,        // No build step — files served as-is
  "outputDirectory": ".",      // Serve the project root itself
  "framework": null,           // No framework detection needed
  "installCommand": null,      // No dependencies to install
  "rewrites": [{ "source": "/", "destination": "/index.html" }],
  "headers": [ ...security headers... ]
}
```

- **No build/output steps** — Vercel serves your `index.html`, `styles.css`, `script.js`, and `thank-you.html` directly.
- **Root rewrite** — ensures `/` always serves the contact page.
- **Security headers** — `X-Content-Type-Options` and `Referrer-Policy` applied to all requests.

## 4. Optional: Custom Domain

- Project Settings → Domains → add something like `support.thelawrenceai.com`.
- Add a **CNAME record** at your DNS provider pointing to `cname.vercel-dns.com`, then verify.

## 5. After Deploying

Remember the email activation step:
1. Sign up at [formspree.io](https://formspree.io) and create a form.
2. Replace `YOUR_FORMSPREE_ID` in `index.html` with your endpoint ID.
3. Commit and push — Vercel will **automatically redeploy** within a minute, and submissions will start arriving in your inbox.
