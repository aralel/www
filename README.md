# Aralel GmbH Website

This repository contains the bilingual Aralel company website built with Jekyll.

The site includes:

- German and English homepages
- Dedicated listing pages for apps and games
- Dedicated product pages for each published app and game
- Shared header, footer, SEO metadata, and styling through Jekyll layouts and includes
- Direct links to Google Play, the App Store, and product websites where applicable

## Stack

- Jekyll 4
- Liquid templates
- Shared product and locale data in JSON
- Static assets served directly from the repo

## Local Development

1. Install Ruby and Bundler.
2. Install dependencies:

```bash
bundle install
```

3. Start the local Jekyll server:

```bash
bundle exec jekyll serve
```

4. Build the site:

```bash
bundle exec jekyll build
```

The generated output is written to `_site/`.

5. Run the consistency checks (Node 18+, no dependencies):

```bash
node scripts/check-site.mjs          # data, locales, page stubs, job metadata, icons
node scripts/check-site.mjs _site    # + built output: JSON-LD, hreflang, internal links, sitemap
```

CI runs both on every push and pull request (see [Deployment](#deployment)).

## Content Structure

- [`_config.yml`](_config.yml): Jekyll configuration
- [`Gemfile`](Gemfile): Ruby dependencies
- [`_data/products.json`](_data/products.json): central catalog data for apps and games
- [`_data/locales/`](_data/locales): shared German and English locale content for navigation, page copy, metadata, and product text. Both files must have the same key structure (`check-site.mjs` enforces it).
- [`_data/company.yml`](_data/company.yml): company facts (legal name, managing director, address, VAT, register, emails, social profiles). Rendered by the Impressum, footer, homepage contact block, contact forms and the Organization / JobPosting structured data — change them here only.
- [`_data/jobs.yml`](_data/jobs.yml): per-role `date_posted` (and optional `valid_through`) for JobPosting structured data. Add an entry for every new role.
- [`_data/icons.json`](_data/icons.json): SVG path data for the Font Awesome icons the site uses, rendered inline by `_includes/icon.html`. Generated — see [Icons](#icons).
- [`_plugins/`](_plugins): `git_last_modified.rb` sets each page's sitemap `<lastmod>` from git history.
- [`_layouts/`](_layouts): shared page layouts
- [`_includes/`](_includes): reusable partials such as head, header, footer, cards, and store links. URL helpers: `localized_path.html` (`/apps` → `/apps.html` / `/apps_en.html`, `/` → `/` / `/en.html`) and `product_path.html`; use them instead of building `_en` URLs by hand.
- [`styles.css`](styles.css): shared site styling
- [`script.js`](script.js): shared interactive behavior

## Main Pages

- [`index.html`](index.html): German homepage
- [`en.html`](en.html): English homepage
- [`apps.html`](apps.html): German apps listing
- [`apps_en.html`](apps_en.html): English apps listing
- [`games.html`](games.html): German games listing
- [`games_en.html`](games_en.html): English games listing
- [`services.html`](services.html) / [`services_en.html`](services_en.html): software services page (DE / EN)
- [`company.html`](company.html) / [`company_en.html`](company_en.html): company / about page (DE / EN)
- [`frontpage.html`](frontpage.html) / [`frontpage_en.html`](frontpage_en.html): featured-products portfolio page (products with `front_page: true`), the target of the homepage hero button

Product detail pages live under:

- [`apps/`](apps)
- [`games/`](games)

## Updating Products

The product catalog is driven by [`_data/products.json`](_data/products.json).

Each product entry contains:

- `slug`
- `type`
- `hidden`
- `iconUrl`
- `stores`
- optional `websiteUrl` (one URL, or `{ "de": …, "en": … }` when the product site has per-language pages)
- optional `privacyUrl`

Shared translated copy lives in [`_data/locales/de.json`](_data/locales/de.json) and [`_data/locales/en.json`](_data/locales/en.json).

Optional product fields:

- `schemaCategory`: schema.org `applicationCategory` for apps (e.g. `TravelApplication`); defaults to `UtilitiesApplication`. Games are always `GameApplication`.
- `price`: price in EUR for structured data; defaults to `"0"`.
- `front_page`: `true` to feature the product on the homepage and the portfolio page.
- `collections`: themed collection pages the product appears on, e.g. `["travel"]`.
- `comingSoon`: `true` for a product that is not released yet. It shows a "Coming soon" pill and leaves the `Offer` out of the structured data.

`products.json` references [`scripts/schemas/products.schema.json`](scripts/schemas/products.schema.json) via `$schema`, so editors validate and autocomplete entries.

Themed collections are listed in [`_data/collections.yml`](_data/collections.yml) (order = order on the hub page [`collections.html`](collections.html), linked from the footer). Each collection page (e.g. [`travel-apps.html`](travel-apps.html) / `travel-apps_en.html`, layout `collection_list`) lists every visible product whose `collections` array contains the page's `collection_key`, and ends with links to the other collections. To add a product to a collection, add its key to the product's `collections`. To create a new collection:

1. Add `{ key, page, page_key }` to `_data/collections.yml`.
2. Add `collections.<key>` (kicker, heroTitle, heroText) and `pages.<pageKey>` (title, description) to both locale files.
3. Create the two stub pages (copy `learn-with-words.html` and `_en`) with `page_key`, `collection_key` and `switch_url`.
4. Tag the products and run `node scripts/build-og-images.mjs` for the share images.

`check-site.mjs` fails when a collection lacks copy or stubs or a product uses an unlisted key.

To add a new product, scaffold it so no file is forgotten:

```bash
node scripts/new-product.mjs <slug> <app|game>
```

This creates both page stubs, a hidden skeleton entry in `products.json` and TODO copy in both locale files, then prints the remaining steps (fill in copy and store links, `node scripts/refresh-product-icons.mjs <slug>`, set `hidden: false`, run `node scripts/check-site.mjs`).

To update a product:

1. Edit the product entry in [`_data/products.json`](_data/products.json).
2. Update the matching translated product copy under `products.<slug>` in both locale files.
3. Run `bundle exec jekyll build` and `node scripts/check-site.mjs _site`.

`availabilityText` in the locale copy is optional. Without it, the detail page builds the sentence from the product's store links and `websiteUrl` (`_includes/availability_text.html`), so adding a store only needs the `products.json` change. `primaryCta` is not rendered anywhere.

Set `hidden` to `true` when a product should be removed from homepage cards, catalog pages, platform pages, and the sitemap without deleting its catalog entry. Hidden product detail pages are also marked `noindex`.

## SEO, Google & AI Discoverability

The site is optimized for search engines, Google rich results, and AI assistants:

- **Canonical host is `https://www.aralel.com`** (`url` in `_config.yml`). It must match `CNAME`: GitHub Pages 301-redirects the apex `aralel.com` to `www`, and canonical URLs must not point at a redirect.
- **Per-page metadata** is resolved centrally in [`_includes/head.html`](_includes/head.html): title, description, canonical, `hreflang` (`de` / `en` / `x-default`, each page also listing itself), Open Graph, Twitter cards, and robots directives (`max-image-preview:large`). Set `noindex: true` in a page's front matter to keep it out of search results and the sitemap.
- **Social sharing (Facebook / LinkedIn / X).** A dedicated 1200×630 share image ([`images/og-image.png`](images/og-image.png)) is the default `og:image`; pages may override it via the `og_image` (+ optional `og_image_width` / `og_image_height`) front-matter keys. `og:image:width/height/type/secure_url`, `og:image:alt`, and `twitter:image:alt` are emitted so cards render correctly on first scrape. Optional `facebook_page`, `facebook_app_id`, and `twitter_handle` keys in [`_config.yml`](_config.yml) add `article:publisher`, `fb:app_id`, and `twitter:site` when set.
- **Structured data (JSON-LD).** A sitewide `@graph` in the head defines a rich `Organization` (`#organization`) and `WebSite` (`#website`) entity; page layouts reference these via `@id` and add page-specific types: `WebPage`, `CollectionPage` + `ItemList` (listings), `SoftwareApplication` / `VideoGame` + `offers` + `BreadcrumbList` (products), `JobPosting` (careers, Google-rich-result compliant), `Service` + `OfferCatalog` (services), and `AboutPage` (company).
- **[`sitemap.xml`](sitemap.xml)** lists all indexable pages with `xhtml:link` hreflang alternates for each bilingual pair. `lastmod` is the date of the last commit touching the page (or `_data/` for data-driven pages), set by `_plugins/git_last_modified.rb`; where plugins don't run, `lastmod` is omitted. Hidden products, `noindex` pages and internal pages are excluded.
- **Job postings** take `datePosted` from `_data/jobs.yml`, so it stays stable across builds.
- **[`robots.txt`](robots.txt)** explicitly welcomes search-engine and AI crawlers (Googlebot, Bingbot, GPTBot, ClaudeBot, PerplexityBot, Google-Extended, Applebot, CCBot, …) and points to the sitemap.
- **[`llms.txt`](llms.txt)** provides AI assistants a concise, build-time-generated markdown map of the company, apps, games, platform pages, and legal pages.
- **No third-party requests before consent.** Fonts are self-hosted in `fonts/` (Manrope and Space Grotesk, SIL OFL, latin + latin-ext variable WOFF2), icons are inline SVG and product icons are cached in the repo, so pages load only same-origin assets. AdSense (marketing) and the optional analytics script load only after consent in `cookie-consent.js`. The page-view pixel on our own server relay.codehospital.com runs without consent (legitimate interest, privacy policy §3.2); it sets no cookies and is skipped when the browser sends Global Privacy Control or Do Not Track.

These are driven by data — adding a product, role, or service automatically updates the sitemap, structured data, and `llms.txt` on the next build.

## Marketing & Sales

- [`_data/marketing.yml`](_data/marketing.yml): `service_proof` maps each services group to our own products shown as "Shipped by us" proof on the services page (only list products whose description backs the claim); `google_play_referrer` adds UTM attribution to Google Play links (Play Console → Acquisition); `app_store_provider_token` enables App Store campaign links (`pt` + `ct`) when set.
- Homepage stats band counts published products and app stores from `products.json` at build time.
- Product pages: iOS Smart App Banner for iPhone apps, store badge order matched to the visitor's device, a services cross-sell panel, and "More from Aralel" related products (same collection, then featured, then same type).
- Services page: proof chips, "How we work" process, FAQ (`services.process`, `services.faq` in the locale files, with `FAQPage` structured data), and an enquiry-topic select on the forms.

## Store Data, Screenshots & Images

- `node scripts/store-sync.mjs` audits the App Store and Google Play against the catalog (missing apps, dead links, renamed listings, paid apps, privacy links found on listings) and writes `_data/store_listings.json` (ratings, store names, screenshots). `--screenshots` also caches up to 4 screenshots per product in `images/screenshots/<slug>/` (macOS, uses `sips`); `--check` only reports and exits 1 when an app is missing or a link is dead. CI runs `--check` weekly (`.github/workflows/store-audit.yml`).
- Product pages show the cached screenshots and, once a product has ≥ 5 ratings across stores, emit `aggregateRating`.
- `node scripts/build-webp.mjs` (needs `cwebp`) writes `.webp` copies of icons and screenshots; `_includes/picture.html` serves them with the original as fallback. Run it after `refresh-product-icons.mjs` or `store-sync.mjs --screenshots`; `check-site.mjs` fails if one is missing.

## News, Press Kit & Analytics

- **News:** add items (newest first) to [`_data/news.yml`](_data/news.yml) with `date`, optional `product`, and `de`/`en` title and text. They appear on `news.html` / `news_en.html` and in the RSS feeds `feed_de.xml` / `feed.xml`.
- **Press kit:** `press.html` / `press_en.html`, built from `_data/company.yml` (including `brand_colors`) and the catalog.
- **Analytics:** set `analytics_script_src` and `analytics_domain` in `_config.yml` to load a Plausible-compatible script after analytics consent (the basic page-view pixel is separate and needs no consent). Store-badge clicks are sent as "Store click" events. Name the provider in the privacy policies when enabling it.

## Theming

Colors are CSS custom properties on `:root` in `styles.css`, with a dark set applied by `prefers-color-scheme: dark` or `data-theme="dark"` on `<html>` (`data-theme="light"` forces light). Use the tokens (`--surface`, `--surface-glass`, `--text`, `--brand-deep`, …) rather than literal colors so both themes keep working. Button gradients end in `--brand-strong`, which stays dark under white text.

## Mobile Layout & Language Choice

Phone styles live in the "Mobile redesign" block at the end of `styles.css` (`max-width: 640px`, header pieces at `820px`); desktop rules above it are unchanged. On phones every section uses one 16px gutter, cards use borders instead of shadows, and content is not scroll-revealed (`animations.js` skips the reveal at 820px and below).

- **Language:** the header shows a DE / EN switch on phones (`_includes/header.html`, needs `switch_url` in the page front matter). On the first visit on a phone, `script.js` opens the bottom sheet from `_includes/language_prompt.html` (a native `<dialog>`). The browser's language is suggested first, and the choice is stored in `localStorage` as `aralel_language` (listed in both privacy policies). Esc, the back gesture or a tap outside keep the page's language.
- **Overlay order:** the language sheet comes first, then the cookie banner (`cookie-consent.js` waits for the `aralel:language-chosen` event), then the PWA install prompt (shown only once cookies are answered). They never stack.
- **Cookie banner on phones:** Reject all and Accept all side by side; the category switches open with "Customize", or straight away when the visitor opens Cookie settings from the footer.

## Services Wizard, QR Codes, Share Images & Accessibility

- **Project scoping wizard** ([`_layouts/services.html`](_layouts/services.html) `#scope`, logic in `script.js`): four steps (need, platforms, timeline, budget) that write a summary into the contact form's message field and select the topic. Copy and options live in `services.wizard` in the locale files; the first step's options come from `services.groups`. It needs JavaScript and stays hidden without it. Nothing is sent until the visitor sends the form.
- **QR codes on product pages** (desktop visitors only, `.qr-panel`): `node scripts/build-qr.mjs` writes `images/qr/<slug>[_en].svg` for every visible, released product with an iPhone, iPad or Android platform. The code opens the product page (`?utm_source=qr`), where `script.js` puts the visitor's own store first. The encoder is dependency-free (`scripts/lib/qr.mjs`). Re-run when a product is added or its platforms change.
- **Share images**: `node scripts/build-og-images.mjs` renders a 1200×630 JPEG per visible product and per page key in both languages into `images/og/` and writes `_data/og_images.json`, which `_includes/head.html` uses for `og:image` and `twitter:image` (a page's own `og_image` front matter still wins). It needs `playwright-core` with Chromium so the cards use the site fonts (`npm i playwright-core && npx playwright install chromium`; Node also finds it in a parent folder's `node_modules`). Re-run after changing a product's name, summary, colors or icon, or a page title or description.
- **Accessibility statement**: [`barrierefreiheit.html`](barrierefreiheit.html) / `barrierefreiheit_en.html`, linked from the footer. It states what was checked (axe-core on 15 pages, 28 October 2026) and the known limitations. Re-run the audit and update the date and the claims after larger UI changes. Owner to-dos are marked `TODO (Inhaber/owner)` in the page sources.

## Contact Forms

The homepage and services forms (the "Discuss a project" form) share [`_includes/contact_form.html`](_includes/contact_form.html). **Enquiries go to our own relay service:** `contact_relay_url` in `_config.yml` (currently `https://relay.codehospital.com/callback/<site token>/contact`) makes `script.js` POST each enquiry there as JSON — `text` (a readable summary: subject, name, email, topic, page, message) plus the single fields `name`, `email`, `subject`, `topic`, `message`, `page`, `locale`, `form`, `source`. The relay must answer the CORS preflight for `https://www.aralel.com` (`Content-Type: application/json`). If the relay is down, offline, or rejects the request (15 s timeout), the visitor's email app opens with the same message instead, so no enquiry is lost. Without `contact_relay_url`, they open the visitor's email app with a pre-filled message to `emails.contact` from `_data/company.yml` (works without JavaScript too). To deliver submissions directly, set `contact_form_endpoint` in `_config.yml` to a form backend that accepts POSTed form data (e.g. Formspree); `script.js` then submits with `fetch` and shows success/error messages. When you switch, update section 2.2 of both privacy policies to name the provider. Spam protection: a hidden honeypot field (`_gotcha`) and a minimum fill time.

## Icons

Icons are inline SVG from Font Awesome Free (CC BY 4.0), not the Font Awesome CDN. After using a new icon in a template (`{% include icon.html name="envelope" %}`, brands: `style="fab"`), a locale file (`"icon": "fa-users"`), or `_data/company.yml`, regenerate the data file:

```bash
npm pack @fortawesome/fontawesome-free@6.7.2 && tar -xzf fortawesome-fontawesome-free-6.7.2.tgz
node scripts/build-icons.mjs package
```

## Deployment

The site is published on GitHub Pages from `aralel/www` with the custom domain `www.aralel.com` (`CNAME`).

[`.github/workflows/site.yml`](.github/workflows/site.yml) runs on every push and pull request: source checks → `jekyll build` with the pinned Jekyll from `Gemfile.lock` (Ruby from `.ruby-version`) → built-site checks → Lighthouse CI (budgets in [`lighthouserc.json`](lighthouserc.json): accessibility and SEO ≥ 0.95 and CLS ≤ 0.05 fail the run; performance is a warning).

Deploying from the workflow is opt-in. Until it is enabled, GitHub's classic Pages build keeps publishing the site; that build uses GitHub's own Jekyll 3.x and ignores `_plugins/`, so sitemap `lastmod` is omitted there. To deploy through the workflow instead:

1. Repo Settings → Pages → Build and deployment → Source: **GitHub Actions**.
2. Repo Settings → Secrets and variables → Actions → Variables: `PAGES_DEPLOY_VIA_ACTIONS` = `true`.

The deploy job then runs after the checks pass on `main`, so a broken build or failing check blocks the deploy.

## Notes

- Standalone utility pages [`market.html`](market.html) and [`map.html`](map.html) are published but marked `noindex`.
- `available/` and `.well-known/` are included explicitly through Jekyll config. `.well-known/assetlinks.json` lists only the release-signed Availabell app.
- Repo-only files (`README.md`, `PLAN.md`, `plan2.md`, `CHANGELOG.md`, `lighthouserc.json`, `scripts/`, …) are in `exclude:` in `_config.yml`. Jekyll publishes any file not excluded, so add new repo-only files there.
- [`scripts/`](scripts): `check-site.mjs` (consistency checks), `new-product.mjs` (product scaffolder), `store-sync.mjs` (store audit, ratings, screenshots), `build-webp.mjs` (WebP copies), `build-icons.mjs` (icon data), `refresh-product-icons.mjs` (cached store icons).
- `_plugins/asset_version.rb` versions CSS/JS (`?v=`) and the service-worker cache by content hash; `_plugins/git_last_modified.rb` sets sitemap `lastmod`. Both are skipped where plugins don't run.
- A `<meta>` Content-Security-Policy (`_includes/head.html`) blocks plugins and `<base>` hijacking and limits form targets to this site, `mailto:` and `contact_form_endpoint`. The relay enquiry is a `fetch`, which this CSP does not restrict (no `connect-src`); add relay.codehospital.com if you ever introduce one. Add a new form target there if you introduce one. The site reads catalog data from [`_data/products.json`](_data/products.json) only.
- **Product icons are cached locally** in [`images/products/`](images/products) rather than hotlinked from the App Store / Play Store / Amazon / Shopify CDNs, so the site does not depend on those hosts staying reachable or on their URLs staying stable. In [`_data/products.json`](_data/products.json) each product carries `iconUrl` (the local, site-root-relative path that templates render) alongside `iconSourceUrl` (the store URL it was fetched from). Run `node scripts/refresh-product-icons.mjs [slug ...]` to re-pull them when a store listing ships a new icon; icons are normalised to 512×512, PNGs are compressed with `pngquant` and JPEGs kept as delivered.
