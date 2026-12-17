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

The two forms (home-page booking form and contact form) send quietly to
`estella.guidingstar@gmail.com` through Web3Forms, a free form-mailbox
service for static sites: the JavaScript submit handler in [js/main.js](js/main.js)
POSTs the fields as a plain form-encoded body (no JSON pre-flight, which
some networks' bot walls reject) to `https://api.web3forms.com/submit` with
Estella's `access_key` and shows an inline confirmation. The reply is opaque
to the page, so the key is verified with a direct test call before publishing
(see below) rather than trusted blindly. The visitor's own email app is
never opened; if sending fails, the note shows Estella's email and phone as a
fallback and leaves the visitor's typed details in place. A hidden `botcheck`
checkbox in each form is a spam trap for bots. (FormSubmit was tried first and
abandoned on 2026-12-16: its bot wall hung browser submissions from this
network even after activation, so real visitors would have seen failures.)

Getting Estella's key (one-time): she enters `estella.guidingstar@gmail.com`
at <https://web3forms.com> and Web3Forms emails her a free access key — no
account password to manage. Paste that key into `WEB3FORMS_KEY` at the top of
the form handler in `js/main.js`, replacing the placeholder, then submit a
test message and confirm it arrives. The key is public by design (it only
delivers form mail to Estella's inbox; it cannot read it) and can be rotated
from Web3Forms if ever abused. To point the forms at a different inbox, sign
up with that address at Web3Forms and swap in the new key.

"Book a Call" buttons link to Estella's existing Google Calendar booking page,
unchanged from the Wix site.

## Making changes

- **Text** — edit the HTML files directly. Prices are in
  [services.html](services.html); phone/email appear in each
  page's footer (search for `653` or `estella.guidingstar`).
- **Payment page** — [pay.html](pay.html) is not in the main nav and is
  `noindex`. Zelle/Venmo destinations live in that file; update
  them there if the accounts change.
- **Photos** — replace files in `img/` keeping the same filenames, or point
  the `<img src>` at a new file.
- **Gallery** — drop new photos into `img/gallery/` and add an entry to the
  `slides` list at the top of the gallery section in [js/main.js](js/main.js).
- **Colors/fonts** — CSS variables at the top of [css/style.css](css/style.css)
  (`--teal`, `--orange`, `--pale`). Fonts are Poppins, DM Sans and Work Sans,
  bundled locally in `fonts/`.

## Self-hosted server (Lenovo Y510P at home)

The live domain **guidingstaracademy.org** (and `www`) is served from the
Lenovo Y510P laptop running Ubuntu, through a Cloudflare Tunnel (a private,
always-on connection from the laptop to Cloudflare — visitors reach the site
at the domain, but no doors are opened on the home router).

How it fits together, in plain terms:

- The laptop holds a copy of this website folder at
  `/home/alan/guiding-star-website`, kept as a *clone* (a synced copy) of the
  GitHub repository.
- A small program called Docker (software that runs isolated apps, like
  separate sealed boxes on the same computer) runs a container named
  `guiding-star` that serves those files on the laptop only
  (`http://localhost:8081`). The site files are mounted live, so edits pulled
  in appear on the website immediately — no restart needed.
- The tunnel program (`cloudflared`, running as a system service named
  `cloudflared`) forwards `guidingstaracademy.org` and
  `www.guidingstaracademy.org` to that container. Its settings live in
  `/etc/cloudflared/config.yml`.
- Everything starts by itself after a reboot or power cut: Docker, the site
  container (restart policy `unless-stopped`), the tunnel service, and
  Tailscale. Sleep/hibernate are disabled on the laptop (`systemctl mask`
  on the sleep targets).
- The laptop's older Docker stack (Nextcloud on ports 80/8080/8443) is
  separate and untouched.

**Updating the live site:** download the newest saved copy of the website
into the server folder — on the Y510P that command is
`cd ~/guiding-star-website && git pull`. Changes appear on the live domain
within seconds because the container reads the folder directly.

**Checking the server:** `sudo systemctl status cloudflared` (the tunnel),
`sudo docker ps` (the site container). Useful addresses if it ever goes
down: the same site stays available at GitHub Pages
(https://kirbysama.github.io/guiding-star-website/) as a backup, and on the
home network at https://alan-y510p.tail2dab01.ts.net/ (tailnet devices only).

Note: a temporary passwordless-admin file was used during setup and has been
removed; admin commands on the Y510P again ask for its password.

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
