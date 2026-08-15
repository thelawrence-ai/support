# The Lawrence AI — Contact Support Page

A modern, dark-themed contact support page for **The Lawrence AI**. Visitors fill out the form and their message is delivered **directly to your email inbox** via [Formspree](https://formspree.io) — no backend server required.

## How to Activate Email Delivery (1 minute)

1. Go to [formspree.io](https://formspree.io) and sign up with **your email address** (the one where you want to receive submissions). Free plan supports up to 50 submissions/month.
2. Create a **New Form** in the Formspree dashboard.
3. Copy the form **endpoint ID** (it looks like `xpwdqazr`).
4. Open `index.html` and replace `YOUR_FORMSPREE_ID` in this line:

   ```html
   <form class="contact-form" id="contactForm" action="https://formspree.io/f/YOUR_FORMSPREE_ID" method="POST">
   ```

   with your actual endpoint, e.g.:

   ```html
   action="https://formspree.io/f/xpwdqazr"
   ```

5. First submission may need email confirmation — click the confirmation link Formspree sends you, and you're done.

## Features

| Feature | Details |
| --- | --- |
| Fields | Full name, email, phone (optional), subject dropdown, message |
| Email delivery | Instant via Formspree (AJAX, no page redirect, silent submission) |
| Spam protection | Hidden honeypot field + Formspree spam filtering |
| Thank-you page | `thank-you.html`, shown automatically after successful submission |
| Validation | Client-side validation with inline error/success feedback |
| Design | Dark AI-themed, gradient accents, fully responsive (mobile-friendly) |

## Files

| File | Purpose |
| --- | --- |
| `index.html` | Main contact support page (edit the Formspree ID here) |
| `thank-you.html` | Confirmation page after form submission |
| `styles.css` | All styling |
| `script.js` | Form validation and AJAX submission |

## Deployment

This is a **pure static site** — no build step needed. Upload/deploy the folder to any static host (GitHub Pages, Netlify, Vercel, Cloudflare Pages) and it works immediately.
