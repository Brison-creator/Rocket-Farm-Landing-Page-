# Rocket Farm — landing page

The website for **Rocket Farm LLC**, which is building **Launch Pods** at
10729 Farmer Road, Kaplan, Louisiana (Vermilion Parish). Static HTML, no
framework: GitHub Pages serves the files as they are.

**Naming.** The units are called Launch Pods. On first mention on each page the
copy says what they are ("Launch Pods are small private cabins"), so nobody
reads it as a trailer, RV or prefab. After that it is "Launch Pod(s)" or
"pod(s)". Do not use "cabin" anywhere else.

**The facts the copy is written from.** 12 Launch Pods in the first two phases:
Phase 1 is pods 01-06 (north row), Phase 2 is pods 07-12 (south row, on the
pond). Space is held for six more; the general store is a later phase. Each pod
is 16 x 24 ft (384 sq ft) plus an 8 x 16 ft screened porch, raised about 8 ft
on wood posts, fully furnished, and sleeps up to four. Rocket Farm opens as
long-term rentals only: Launch Pods rent by the month and the minimum stay is
30 nights. The only rate is $2,700 per month (works out to $90 a night), with
electricity, water, sewer and trash included. There are no nightly or weekly
rates, and the copy is not aimed at short-stay visitors.

## Site structure

Seven pages (plus the 404) share one stylesheet and one script:

| URL             | File                    | What's on it                                         |
|-----------------|-------------------------|------------------------------------------------------|
| `/`             | `index.html`            | Hero, at-a-glance stats, what a Launch Pod is, the monthly rate, who it's for, location with the town sign, the phases and planned extras, crew and corporate block booking, reservation form |
| `/spaces/`      | `spaces/index.html`     | Launch Pods: grouped feature list, floor plan, concept renderings, the monthly rate, cards for pods 01-12 |
| `/plan/`        | `plan/index.html`       | Site plan in words with the aerial rendering, Phase 1, Phase 2, later phases and the view deck |
| `/directions/`  | `directions/index.html` | Louisiana map, distances, live-drive-time links, the gate |
| `/faq/`         | `faq/index.html`        | The FAQ with matching FAQPage schema, and the park rules behind a lowercase "policy" toggle at the bottom |
| `/kaplan/`      | `kaplan/index.html`     | Where to eat in Kaplan: local restaurants with map links |
| `/starbase-louisiana/` | `starbase-louisiana/index.html` | Staying near Starbase Louisiana: distances, Launch Pods, who stays, questions with FAQPage schema |

`assets/site.css` holds all styling and `assets/site.js` all behaviour (scroll
reveal, form, mobile menu, rules index, day/night sky, crew button). Each script block checks for the elements it needs, so it is safe on
every page. The header and footer live once each in `partials/header.html` and
`partials/footer.html`; `python3 build.py` stamps them into every page between
the `<!-- header -->` and `<!-- footer -->` markers, setting the current-page
highlight and the reserve link for each page. Edit a partial, run the build,
commit all of it. All internal links and asset paths are root-absolute (`/spaces/`,
`/img/...`), so pages must be served from the domain root, which GitHub Pages
does.

## Day and night sky

The site picks a theme from the clock in Central time: daylight (sun over the
fields, clouds, birds) from 6:00 am to 4:59 pm, the night sky otherwise. An
inline script in each page's `<head>` sets `data-theme="day"` or `"night"` on
`<html>` before first paint, and `assets/site.js` re-checks every minute so an
open tab flips at the boundary. `?sky=day` or `?sky=night` on any URL previews
a theme; the sun/moon button in the header (or "Switch to … sky" in the phone
menu) stores a choice in that browser, and the footer offers "Back to
automatic". Theme colours are CSS tokens (`--ink-rgb`, `--bg-rgb`, and the
named ones) under `:root[data-theme="day"]` at the end of `site.css`.

## Editing the Launch Pods page

The Launch Pods page (`spaces/index.html`, still served at `/spaces/` so old
links keep working) is plain HTML, with no script behind it. Each pod is one
card in the `.pod-grid` block:

```html
<article class="pod">
  <div class="card-icon" aria-hidden="true"><svg ...></svg></div>
  <h3>Launch Pod 01</h3>
  <p>North row &middot; 384 sq ft &middot; south-facing screened porch</p>
  <span class="pod-tag">Phase 1</span>
</article>
```

The grid is two columns on a phone and three from 760px up, so add cards in
sixes to keep the rows even. The pod count also appears as plain text on the
home page, the plan page, the Starbase Louisiana page and the FAQ. Search for
"12", "twelve" and "six" when the count changes.

**The rate** is in a `.rate-block` on the home page and on `/spaces/`, and
repeated in the hero, the "who it's for" cards, the plan page, the Starbase
Louisiana page and the FAQ (keep each FAQ answer's visible text and JSON-LD text
identical). The `priceRange` in the home page JSON-LD is `$2,700 per month`.
Under each rate block is the line "Rates do not include any applicable taxes.
Rental terms are being finalized." Lease terms, deposits and cancellation rules
stay off the site until the attorney has reviewed them.

**Concept renderings.** The `launch-pod*-concept*.webp` images in `img/` are 3D
renderings, not photos. Every one carries a caption saying it is a concept
rendering and not built yet. Keep that caption until there is a real photo to
replace it. The floor plan is captioned "drawn to scale, sizes are approximate".

**Planned, not built.** Free Starlink Wi-Fi, the gated entrance, the general
store, the fire pit and the mini observatory are labelled "planned, not built
yet" wherever they appear. Drop the label as each one is finished.

## Contact address

The site uses a single address, **stay@therocketfarm.com**, in three places:
the footer link, the `TO` variable in the form script (assembled from two parts
at runtime), and the `email` field of
the JSON-LD block. Change all three together if it ever moves.

It must be a live mailbox or a forwarder, or waitlist enquiries bounce.
Namecheap's free email forwarding (Domain tab → Redirect Email) covers it; the
MX and SPF records are already in place. Setting a **catch-all** forwarder as
well is worth the extra minute, so mail to `hello@`, `info@` or a typo still
reaches you instead of bouncing.

## Reservations

The form asks for five things only — name, company, reason for the stay, phone
and email — and opens a pre-filled email (see below). Nothing is collected or
charged; the reply carries rates and terms once they are set. The destination
is the `TO` variable in the form-handling block of `assets/site.js`, which is
stay@therocketfarm.com, the only address visitors ever see. Confirm that
forwarder exists at Namecheap before publishing, or form enquiries bounce.

**If a deposit is ever taken online:** create a Stripe Payment Link (or Square /
PayPal) and set `PAY_LINK` in `assets/site.js`; a "Pay your deposit" button
appears under the form. Whatever the terms, keep the promise that a deposit is
refunded in full if Rocket Farm does not open or cannot deliver the Launch Pod. A
deposit kept when the business fails to deliver is not enforceable and is the
textbook chargeback case.

## The reservation form

As written, submitting opens a pre-filled email in the visitor's mail app. That
works, but it loses anyone without mail set up. To collect submissions properly,
pick one:

**Formspree** (free tier, works on any host)
```html
<form id="waitlist-form" action="https://formspree.io/f/YOUR_ID" method="POST">
```

**Netlify Forms** (if you host on Netlify)
```html
<form id="waitlist-form" name="waitlist" method="POST" data-netlify="true">
```

With either one, delete the form-handling block at the end of the `<script>` —
it calls `preventDefault()` and would stop the real submission.

## Park rules

The park rules sit at the bottom of the FAQ page (`/faq/#rules`) behind a
single lowercase "policy" toggle, as small lowercase fine print. They cover the
general rules every guest follows: who may stay, launches and access, quiet
hours and conduct, keeping the Launch Pod clean, power and water, pets, fire,
weather and evacuation, marsh-country safety, and damage and enforcement.

Payment and rental terms (rent, deposits, late charges, notice) are not on the
site. Set them with the rates, keep the signable copy outside this public repo,
and have a Louisiana attorney read it before the first guest signs. When
someone submits the reservation form, reply with the rules attached and the
invitation below.

Subject: Your Rocket Farm reservation — next steps

> Hi [name],
>
> Thanks for reaching out about a Launch Pod at Rocket Farm. We'd be glad to have
> you. I've attached our park rules so you can read exactly how Rocket Farm
> runs before you commit to anything: quiet hours 10 PM to 7 AM, keep your
> Launch Pod clean, and look out for each other. It's plain English and it's the
> same for everyone.
>
> Here are our rates and how to hold a Launch Pod: [current rates and
> reservation terms]. If we can't deliver the Launch Pod, any deposit comes back
> in full.
>
> If anything in the rules raises a question, reply here or call me at
> [phone]. Looking forward to seeing you on Farmer Road.
>
> [Your name]
> Rocket Farm LLC · 10729 Farmer Road, Kaplan, LA 70548

## Deploying to therocketfarm.com

The repo already contains everything the deploy needs:

| File          | Purpose                                                        |
|---------------|----------------------------------------------------------------|
| `index.html`  | the page                                                       |
| `og.png`      | 1200×630 link preview image (referenced by absolute URL)        |
| `CNAME`       | tells GitHub Pages to serve the site at `therocketfarm.com`      |
| `robots.txt`  | allows crawling, points at the sitemap                          |
| `sitemap.xml` | one entry, the homepage                                         |

### 1. Turn on Pages

Settings → Pages → Source: *Deploy from a branch* → folder `/ (root)`, and pick
the branch this code is on. Because the `CNAME` file is committed, GitHub sets
the custom domain automatically; tick **Enforce HTTPS** once the certificate is
issued (usually a few minutes, sometimes up to an hour).

### 2. Point the DNS

For the apex domain `therocketfarm.com`, create four `A` records and four
`AAAA` records at your registrar, all on the root (`@`):

```
A     @   185.199.108.153
A     @   185.199.109.153
A     @   185.199.110.153
A     @   185.199.111.153
AAAA  @   2606:50c0:8000::153
AAAA  @   2606:50c0:8001::153
AAAA  @   2606:50c0:8002::153
AAAA  @   2606:50c0:8003::153
```

And so `www` works too:

```
CNAME www brison-creator.github.io.
```

Verify those addresses against GitHub's current documentation before you commit
to them — GitHub has changed its Pages IPs before:
<https://docs.github.com/pages/configuring-a-custom-domain-for-your-github-pages-site>

DNS can take anywhere from a few minutes to a couple of hours to propagate.

### 3. Make sure the mailbox exists

The page sends waitlist enquiries to **stay@therocketfarm.com**, in the footer
link and in the form script. If that mailbox does not receive mail yet, create
it (or a forwarder) before you share the link, or enquiries will bounce.

## Directions

The Location section links out to the visitor's own maps app rather than
embedding a map, using the documented Google Maps `api=1` URL scheme and an
Apple Maps `daddr` link. That returns a **live** drive time from wherever the
visitor actually is, needs no API key, and adds no third-party tracking to the
page. The "Driving from" chips pre-fill an origin so the route opens ready.

The distances and times printed beside them are approximate planning figures,
labelled as such on the page.

**Two things to check before you promote the directions:**

1. `10729 Farmer Road` is not in OpenStreetMap, and a new rural parcel is often
   missing or mis-pinned in Google Maps too. Open the Directions link yourself
   and confirm it lands at the right gate. If it does not, create a Google
   Business Profile for Rocket Farm — that gives you a verified pin you control.
2. Once the entrance is surveyed and staked, send the coordinates and they can
   be dropped straight into the links, which removes the geocoding guesswork
   entirely.

## SEO

The page is built mobile-first for search, since that is how Google indexes.

**Head:** title is 56 characters so it survives a mobile SERP; description is
155, down from 208 where it was being truncated. `robots` carries
`max-image-preview:large` so the share image can appear full-width on phones.
Canonical, Open Graph and Twitter titles/descriptions are all set, plus an
apple-touch-icon.

**Fonts do not block first paint.** The Google Fonts stylesheet is fetched as a
`preload` and promoted with `media="print" onload="this.media='all'"`, with a
plain `<link>` in `<noscript>`. That takes a render-blocking request off the
critical path, which is the single biggest lever on mobile LCP here.

**Mobile usability:** form fields are 16px, below which iOS Safari zooms the
viewport on focus. Every touch target is at least 44px high at 320-430px. No
horizontal overflow at any width from 320px up.

**Structured data:** two JSON-LD blocks — a `LodgingBusiness` with address,
`areaServed`, the Launch Pod features and `priceRange`, and a `FAQPage` mirroring the visible FAQ. The schema questions
and the on-page questions are generated from one list so they cannot drift;
mismatched FAQ markup is what earns a manual action.

Worth being honest about `FAQPage`: since Google's 2023 change, FAQ rich
results are largely limited to authoritative government and health sites, so
do not expect the accordion to show as stars in the SERP. It earns its place as
real content answering real long-tail queries — "how much does a Launch Pod
cost", "how far is X from the Starbase Louisiana launch site" — and that
copy is also what AI answer engines quote.

**Not set: `geo` coordinates.** `10729 Farmer Road` is absent from
OpenStreetMap, and a latitude/longitude guessed from the town centre would pin
the business in the wrong field. The postal address is enough for Google.
Create a Google Business Profile for the authoritative pin, or send surveyed
coordinates and `geo` can be added properly.

**After launch, do these three things:** verify the domain in Google Search
Console and submit `sitemap.xml`; create the Google Business Profile (for a
local business this outranks anything on-page for map results); and run the
Rich Results Test on the live URL to confirm both JSON-LD blocks parse.

## Search and social

- `<link rel="canonical">`, `og:url`, `og:image` and `twitter:image` all use
  absolute `https://therocketfarm.com/` URLs — Open Graph requires absolute
  paths, so these must be updated if the domain ever changes.
- `og.png` is generated, not hand-drawn. To regenerate it after a copy change,
  re-render a 1200×630 card and overwrite the file; nothing else references it.
- A JSON-LD `LodgingBusiness` block in `<head>` of the home page carries the
  address and Launch Pod features for local search results; the other pages point
  to it. Keep its `email` and address in step with the page if you change
  them, and update `priceRange` if the rate changes.

## Accessibility and robustness

- The Launch Pods page is plain HTML with no script, so it works with JavaScript
  disabled and is fully visible to search engines.
- Scroll-reveal animations only arm when JavaScript runs, so content is never
  stuck invisible, and they are disabled under `prefers-reduced-motion`.
- Verified in Chromium from 320px to 1440px: no horizontal overflow and no
  console errors.

## A note on content

This page is deliberately guest-facing. None of the figures from the
financing binders — project cost, sources and uses, NOI, DSCR, loan
amounts, pro forma — appear anywhere in it, and they shouldn't. The published rates are the guest rates only (no revenue projections), and the footer carries a development disclaimer
plus a non-affiliation notice regarding SpaceX.
