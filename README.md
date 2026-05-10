# Biglex Busters Industrial Solutions — Website

5-page static website. No build step required.

## Pages
| File | Page |
|---|---|
| `index.html` | Home |
| `about.html` | About Us |
| `services.html` | Services (6 detailed service sections) |
| `projects.html` | Project Portfolio (9 projects) |
| `contact.html` | Contact (form + FAQ + map) |
| `css/style.css` | Shared styles |
| `js/main.js` | Shared JS (nav, reveals, counters, form, FAQ) |

---

## Run Locally

```bash
# Option A — open index.html directly in browser (double-click)

# Option B — local dev server
npx serve "C:\Users\marco\OneDrive\Desktop\Biglex"
# then visit http://localhost:3000
```

---

## Deploy to Vercel

```bash
cd "C:\Users\marco\OneDrive\Desktop\Biglex"
npx vercel --prod
```

To add a custom domain after deploying:
Vercel Dashboard → Project → Settings → Domains → Add `biglexbusters.co.za`

---

## Placeholders — Complete Before Launch

| Where | What | Replace With |
|---|---|---|
| All pages | `+27 (0) XX XXX XXXX` | Real phone number |
| All pages | `info@biglexbusters.co.za` | Real email address |
| All pages | `[Street Address], [City]` | Real office address |
| `contact.html` | Emergency number in red strip | Real 24/7 emergency number |
| `contact.html` | Map placeholder `<div>` | Google Maps `<iframe>` embed |
| `js/main.js` | `handleSubmit` timeout | Formspree / EmailJS / API endpoint |
| `about.html` | Team names `[Name Surname]` | Actual team member names |
| All pages | Stats (15+, 500+, 200+, 98%) | Confirmed real figures from client |
| All pages | Footer `WealthWise Media` link | Real agency URL |
| `about.html` | Team photos | Real team headshots |

### Add form backend (Formspree — free tier)
1. Sign up at formspree.io and create a form
2. Copy your form ID (e.g. `xpzgdkrb`)
3. In `js/main.js`, replace the `setTimeout` block with:
```js
fetch('https://formspree.io/f/YOUR_FORM_ID', {
  method: 'POST', body: new FormData(e.target), headers: { Accept: 'application/json' }
}).then(r => {
  if (r.ok) {
    status.style.color = '#5cb85c';
    status.textContent = "Thank you — we'll be in touch within 24 hours.";
    e.target.reset();
  } else {
    status.style.color = '#e74c3c';
    status.textContent = 'Something went wrong. Please email us directly.';
  }
}).finally(() => { btn.textContent = 'Send Enquiry →'; btn.disabled = false; });
```

### Add Google Maps embed
In `contact.html`, replace the map placeholder `<div>` with:
```html
<iframe
  src="https://www.google.com/maps/embed?pb=YOUR_EMBED_URL"
  width="100%" height="380" style="border:0;border-radius:6px;display:block"
  allowfullscreen loading="lazy" referrerpolicy="no-referrer-when-downgrade">
</iframe>
```

### Replace logo
1. Open `BIGLEX.PDF` → export logo as `logo.png` or `logo.svg` (transparent bg)
2. Place in this folder
3. In all 5 HTML files, replace the `.logo-mark` div with:
```html
<img src="logo.svg" alt="Biglex Busters" style="height:44px;width:auto">
```
