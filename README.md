# Audiobook Sales Site

A static landing page for selling an audiobook. No build step — just open `index.html` in a browser, or host the folder on any static host (GitHub Pages, Netlify, Vercel, S3, etc.).

## Files

- `index.html` — page markup
- `styles.css` — styling
- `script.js` — sample audio player, smooth scroll, newsletter form
- `sample.mp3` — drop your audio sample here (not included)

## Customizing

The content is placeholder copy ("The Quiet Hours" by "Jordan Hale"). To make it your own:

1. **Title, author, synopsis** — edit `index.html`. Search for `Quiet Hours` and `Jordan Hale` and replace.
2. **Cover art** — the cover is rendered in CSS. To use a real image, replace the `.cover` block in `index.html` with `<img src="cover.jpg" alt="..." class="cover" />` and adjust styles.
3. **Audio sample** — save your sample as `sample.mp3` in this folder (or update the `<source>` path in `index.html`).
4. **Pricing & checkout** — the "Buy" buttons currently link to `#checkout`. Wire them to Stripe Checkout, Gumroad, Lemon Squeezy, or your payment provider of choice.
5. **Newsletter form** — `script.js` shows a thank-you message but doesn't store the email. Connect it to Mailchimp, ConvertKit, Buttondown, etc.
6. **Colors** — tweak the CSS variables at the top of `styles.css`.

## Deploying

- **GitHub Pages:** enable Pages on this branch, root directory.
- **Netlify:** drag this folder onto app.netlify.com.
- **Vercel:** run `vercel` from this directory.
