# Guiding Star Math Academy — self-hosted website

A static rebuild of Estella Li's tutoring website, recreated from the original
Wix site at <https://estellaguidingstar.wixsite.com/math> so it can be hosted
anywhere, on her own domain, with no Wix subscription.

Plain HTML/CSS/JS. No build step, no dependencies to install.

## Pages

| Page | File |
| --- | --- |
| Home | [index.html](index.html) |
| Services & rates | [services.html](services.html) |
| Contact | [contact.html](contact.html) |
| Client payment (unlisted, `noindex`) | [pay.html](pay.html) |
| Not found | [404.html](404.html) |

Styles live in [css/style.css](css/style.css) (fonts in [css/fonts.css](css/fonts.css),
font files in `fonts/`). Scripts in [js/main.js](js/main.js). Images in `img/`,
gallery photos in `img/gallery/`.

## Putting it on her domain

Upload the whole folder (everything except `_work/`) to any static host —
Netlify, Cloudflare Pages, GitHub Pages, or a regular web host — then point
the domain's DNS at that host (each host shows the exact records to add,
usually an `A` record for the root and a `CNAME` for `www`).

All pages live in the root folder (`index.html`, `services.html`,
`contact.html`) with plain relative asset paths, so the site works from any
static host and from a local preview. `404.html` is picked up by Netlify,
Cloudflare Pages and GitHub Pages automatically.

To preview locally:

```powershell
python -m http.server 8000
# then open http://localhost:8000
```

## Forms

The two forms (home-page booking form and contact form) submit by opening the
visitor's email app with a pre-filled message to
`estella.guidingstar@gmail.com` — that works on any static host with nothing
to configure. The logic is at the bottom of [js/main.js](js/main.js).

If a silent inbox is preferred later (visitor never sees their email app),
swap the `mailto:` hand-off for a free form endpoint such as FormSubmit or
Formspree: change each `<form>` tag to post to that URL and remove the
JavaScript submit handler.

"Book a Call" buttons link to Estella's existing Google Calendar booking page,
unchanged from the Wix site.

## Making changes

- **Text** — edit the HTML files directly. Prices are in
  [services.html](services.html); phone/email appear in each
  page's footer (search for `653` or `estella.guidingstar`).
- **Payment page** — [pay.html](pay.html) is not in the main nav and is
  `noindex`. Zelle/Venmo/PayPal destinations live in that file; update
  them there if the accounts change.
- **Photos** — replace files in `img/` keeping the same filenames, or point
  the `<img src>` at a new file.
- **Gallery** — drop new photos into `img/gallery/` and add an entry to the
  `slides` list at the top of the gallery section in [js/main.js](js/main.js).
- **Colors/fonts** — CSS variables at the top of [css/style.css](css/style.css)
  (`--teal`, `--orange`, `--pale`). Fonts are Poppins, DM Sans and Work Sans,
  bundled locally in `fonts/`.

## Reconstruction notes

Recreated page-by-page from the Wix site (desktop 1440px and mobile 320/390px
screenshots compared side by side; final page heights within ~15px of the
originals on desktop). Intentional differences from the Wix version:

- No Wix top banner and no "Powered and secured by Wix" line in the footer.
- The floating chat button opens an email to Estella instead of Wix chat.
- Forms hand off via the visitor's email app (see above) instead of Wix.
- The testimonial carousel arrows cycle through all four testimonials; the
  original carousel showed only the first one.

Working files from the rebuild (scrape scripts, original-size photo downloads,
comparison screenshots) are kept out of the deployable site in `_work/`.
