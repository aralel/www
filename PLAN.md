# Plan / Prompt Log

Running log of prompts given to Claude in this repo and what was done in response. Newest entries first.

## 2026-12-25

**Prompt:** "add an animated funny 404 page"

**Done:** New `404.html` (default layout, `noindex`, page-scoped CSS and JS inline; CSP allows that). One file for both languages because GitHub Pages serves a single 404: German if the missing path is a `.html` without `_en`, English for `_en`/`/en` paths, otherwise the stored `aralel_language` or the browser language. All links are root-absolute. Checked with a local server that returns 404.html for missing paths: status 404, correct language and title for `/apps/does-not-exist_en.html` (desktop) and `/apps/gibt-es-nicht.html` (375px, no overflow), no console errors. Build and both `check-site.mjs` runs pass (119 pages). Known limit: the header and footer stay English on the German version (they are rendered once at build time). Logged under `[0.29.0]`.

**Prompt:** "adenal is published on https://apps.apple.com/us/app/adenal/id6828829006"

**Done:** `adenal` swaps its TestFlight link for the App Store link (answers 200; the listing is iPhone + Apple Watch, so platforms stay `iphone`, `android`, `website`), DE/EN availability text and meta description updated, news item added. Share images unchanged (platforms did not change). Build and both `check-site.mjs` runs pass; the App Store badge renders on the product pages and Adenal is on the iPhone page. Logged under `[0.28.2]`.

## 2026-12-24

**Prompt:** "teleprompter website is not linked https://teleprompter.aralel.com"

**Done:** `_layouts/product.html` hid the website badge when a product had 3+ stores (the teleprompter has 5). The product page now always shows it; catalog cards keep the 3-store limit. Both teleprompter pages link https://teleprompter.aralel.com (answers 200). Build and `check-site.mjs` pass. Logged under `[0.28.1]`.

**Prompt:** "teleprompter is now also available in huawei appgallery https://appgallery.huawei.com/#/app/C120422343"

**Done:** Huawei AppGallery added as a new store, the same way the Galaxy Store was: `huaweiAppGallery` store key / `huawei` platform in schema and `check-site.mjs`, badge `images/badge-huawei-appgallery.svg` (drawn like the Galaxy Store badge; swap in Huawei's official badge kit artwork if wanted), platform pages `huawei(_en).html` with DE/EN copy, availability sentence, HarmonyOS in structured data, `llms.txt` (Samsung was missing there too, added). `voice-following-teleprompter` gets the link (stored as `https://appgallery.huawei.com/app/C120422343`, the non-hash form, answers 200), DE/EN availability text and meta description, a news item and regenerated share images. Build and both `check-site.mjs` runs pass (118 pages); badge row and Huawei page checked in a browser, no overflow at 375px. Logged under `[0.28.0]`.

## 2026-12-23

**Prompt:** "do it" (switch the slug to hyphens: `bon-chore-no`)

**Done:** Slug `bon-chore-no` everywhere (products.json, locale keys, news item, page stubs `apps/bon-chore-no(_en).html`, icon, share images, QR codes; `bon_chore_no` files removed). Schema slug pattern reverted to hyphens only. Build and both `check-site.mjs` runs pass. Logged under `[0.27.3]`.

**Prompt:** "call the app Bon-Chore-No and slug would be bon_chore_no"

**Done:** Display name "Bon-Chore-No" in DE/EN copy and the news item; slug `bon_chore_no` in `_data/products.json`, page stubs `apps/bon_chore_no(_en).html`, icon `images/products/bon_chore_no.png/.webp`; share images and QR codes regenerated under the new slug (old `bonchoreno` files removed). Schema slug pattern widened to allow `_`. Store and website URLs keep `bonchoreno` (they are the real addresses). Build and both `check-site.mjs` runs pass. Logged under `[0.27.2]`. The page URL moved from `/apps/bonchoreno.html` to `/apps/bon_chore_no.html` before it was ever deployed.

**Prompt:** "use bonchoreno.aralel.com/de for germans"

**Done:** `websiteUrl` accepts a per-locale `{ "de", "en" }` object (schema, `check-site.mjs` requires both locales, `_layouts/product.html` and `_includes/catalog_card.html` pick the page's locale, a plain string still works). BonChoreNo's German pages (product page, apps, home, Android) now link to `/de/`, English ones to `/en/`. Build and both `check-site.mjs` runs pass. Logged under `[0.27.1]`.

**Prompt:** "we have a new app published https://play.google.com/store/apps/details?id=com.aralel.bonchoreno details are visible on https://bonchoreno.aralel.com/en"

**Done:** Added `bonchoreno` as an app: scaffolded with `scripts/new-product.mjs`, filled `_data/products.json` (Google Play link answers 200; platforms Android and website; `websiteUrl` points at `/en/` because the site root is Persian; privacy links to the app's own EN/DE pages; accent from the app site's colours), wrote EN/DE copy from the Play listing and the app site, cached the icon from Google Play, regenerated WebP, QR codes and share images, and added a news item. Jekyll build and `check-site.mjs` (source and `_site`) pass (26 products, 116 pages); page checked at 1280px and 375px. Logged under `[0.27.0]`. When the iPhone version reaches the App Store (the app site says "Coming to App Store"), add `iphone` and `stores.appStore`. Note: `build-og-images.mjs` needs `NODE_PATH=$HOME/node_modules` on this machine to find playwright-core, and Jekyll needs asdf Ruby 3.3.14.

## 2026-12-21

**Prompt:** "teleprompter app is now also published on amazon https://www.amazon.com/gp/product/B0HV6KDYP6"

**Done:** `voice-following-teleprompter` gets the `amazon` platform and the `amazonAppstore` link (stored as the `/dp/B0HV6KDYP6` form, like the other Amazon links) in `_data/products.json`, DE/EN availability text and meta description naming the Amazon Appstore, a news item, and regenerated share images. Logged under `[0.26.1]`.

**Prompt:** "audit the header and the footer" (against the CLAUDE.md rule: unicode flags instead of language names)

**Done:** Footer and desktop header already use flags. The mobile header toggle showed "DE"/"EN", so it now shows 🇩🇪/🇬🇧 (`_includes/header.html`, `styles.css`). The first-visit language sheet still shows names plus codes; not in scope. Logged under `[0.26.2]`.

**Prompt:** "redo the footer-sections in mobile"

**Done:** Mobile footer restructured (`_includes/footer.html`, mobile block in `styles.css`): legal links as a text row, language links as two flag buttons, copyright and utility links on separate lines. Fixed centring of link labels (an `animations.css` rule forced `inline-block`). Desktop footer unchanged apart from spacing between the two lists. Language sheet hint text updated to say flags. Checked at 375px (EN and DE, no horizontal overflow) and 1280px; `check-site.mjs` passes. Logged under `[0.26.3]`.

## 2026-12-20

**Prompt:** "new game has been published by us https://abadana.aralel.com/"

**Done:** Added `abadana` as a game: scaffolded with `scripts/new-product.mjs`, filled `_data/products.json` (Google Play and TestFlight links, both answer 200; platforms iPhone, iPad, Android, website; privacy links to the game's own EN/DE pages), wrote EN/DE copy from the game's site, cached the icon from its `icon-512.png`, regenerated WebP, QR codes and share images, and added a news item. Jekyll build and `check-site.mjs` (source and `_site`) pass (25 products, 114 pages). Logged under `[0.26.0]`. The game's site also has a Persian version; this site ships only DE/EN, so it is not used. When the iPhone/iPad build reaches the App Store, replace `stores.testFlight` with `stores.appStore`.

## 2026-12-16

**Prompt:** "Open Eyes is published in samsung store https://apps.samsung.com/appquery/appDetail.as?appId=com.aralel.openeyes teleprompter is also in samsung store now https://apps.samsung.com/appquery/appDetail.as?appId=com.aralel.teleprompter"

**Done:** `open-eyes` and `voice-following-teleprompter` get the `samsung` platform and the `samsungGalaxyStore` link in `_data/products.json` (same pattern as Strait of Hormuz). DE/EN availability text names the Galaxy Store (Open Eyes' outdated TestFlight line is replaced by the App Store), the teleprompter meta description is updated, there is a news item for each, and the share images are regenerated. Both links answer 200. Jekyll build and `check-site.mjs` (source and `_site`) pass (24 products, 112 pages); the links render on the product pages and the Samsung page. Logged under `[0.25.4]`.

## 2026-12-14

**Prompt:** "strait of hormuz is now also published on samsung store https://galaxystore.samsung.com/detail/com.aralel.straitofhormuz"

**Done:** `navigating-strait-of-hormuz` gets the `samsung` platform and the `samsungGalaxyStore` link in `_data/products.json` (same pattern as German Word Search), DE/EN availability text and meta description naming the Galaxy Store, a news item, and regenerated share images. Link answers 200. Jekyll build and `check-site.mjs` (source and `_site`) pass (24 products, 112 pages); the Galaxy Store link renders on both product pages and on the Samsung page. Logged under `[0.25.3]`.

## 2026-12-09

**Prompt:** "abgin is published at https://apps.apple.com/us/app/abgin/id6836425203"

**Done:** `abgin` swaps its TestFlight link for the App Store link, DE/EN availability text and meta description updated, news item added. Build and `check-site.mjs` pass. Logged under `[0.25.2]`.

## 2026-12-08

**Prompt:** "update ai-usage-menubar based on changes we did in claude-ai-toolbar"

**Done:** `ai-usage-menubar` is this site's product page for the claude-ai-toolbar app. DE/EN copy rewritten for Claude, ChatGPT, Grok and GitHub Copilot from the app's new App Store copy (outdated claims removed, macOS 14 minimum, non-affiliation note). Screenshots replaced by the new App Store slides 1–4 (920×575 + WebP), share images regenerated, news item added. Build and `check-site.mjs` (source and `_site`) pass. Page checked at 1280px and at 375px (no overflow). Note: the store still serves 1.0.10 (Claude only) until the new version is approved. Logged under `[0.25.1]`.

**Prompt:** "Discuss a project should be submitted using relay.codehospital.com"

**Done:** both contact forms (services "Discuss a project" and homepage, one include) POST enquiries as JSON to `contact_relay_url` (`/callback/<site token>/contact`, same token-in-path contract as asudoku's support messages), falling back to the prefilled email app on any failure. Privacy policies section 2.2, README and `_config.yml` updated. Relay was returning 503 at the time, so not tested end to end; it needs CORS for www.aralel.com. Logged under `[0.25.0]`.

**Prompt:** "strait of hormuz game is now published on android too https://play.google.com/store/apps/details?id=com.aralel.straitofhormuz"

**Done:** `navigating-strait-of-hormuz` gets the `android` platform and the Google Play link in `_data/products.json`, the Play store name ("Strait Of Hormuz") in `store_listings.json`, DE/EN availability text and meta description naming Android, a news item, and regenerated share images (QR codes unchanged). Jekyll build and `check-site.mjs` (source and `_site`) pass (24 products, 112 pages); the Play link renders on both product pages and the Android page. Logged under `[0.24.1]`.

## 2026-11-19

**Prompt:** "we have a new game developed https://play.google.com/store/apps/details?id=com.aralel.abgin https://testflight.apple.com/join/DgAMh4zm https://abgin.aralel.com/"

**Done:**
- Added **Abgin** (`abgin`, game) with `new-product.mjs`: Google Play + TestFlight links, website and privacy URL, DE/EN copy from the Play listing and website, icon, 4 screenshots from the website (a Play screenshot shows a test ad) + WebP, QR codes, share images, news item. Logged under `[0.24.0]`.
- Build and `check-site.mjs` (source and `_site`) pass (24 products, 112 pages); page checked at 1280px and 375px (no overflow), all three store badges render.
- Share images need `NODE_PATH=$HOME/node_modules` here (playwright-core lives in the home folder).

## 2026-11-13

**Prompt:** "we have a new app https://play.google.com/store/apps/details?id=com.healthinkey.app with web app in https://www.healthinkey.com also availabell has new landing website https://availabell.aralel.com and also in ios https://testflight.apple.com/join/4U3maCF3"

**Done:**
- Health In Key: `comingSoon` removed; `android` platform and Google Play link added; privacy link from the Play listing; DE/EN copy rewritten from the Play listing and healthinkey.com (was "in development"); QR codes, share images, news item. Logged under `[0.23.3]`.
- Availabell: `iphone` platform with the TestFlight link, `website` platform with `availabell.aralel.com`; DE/EN availability text and meta description, highlight title (Android-only wording removed), share images, news item.
- Build and `check-site.mjs _site` pass (23 products, 110 pages); both product pages render the new links.
- `store-sync.mjs` reverted for the teleprompter App Store name (unrelated change). Flagged: Play app `com.ehsana.app` is published but not in the catalog.
- Not done: Health In Key screenshots (none cached yet); the Availabell privacy link still points to aralel.com (the new site has its own `/privacy`).

## 2026-11-07

**Prompt:** "teleprompter is published in android too https://play.google.com/store/apps/details?id=com.aralel.teleprompter"

**Done:** Voice-following Teleprompter gets the `android` platform and the Google Play link in `_data/products.json`, the Play store name in `store_listings.json`, DE/EN copy reworded from iPad-only to iPad and Android (using the Play listing), a news item, and regenerated share images. Build and `check-site.mjs` (source and `_site`) pass; the Play link renders on both product pages and the Android page. Logged under `[0.23.2]`.

**Prompt:** "there is also a web version http://teleprompter.aralel.com/"

**Done:** added `websiteUrl` (https) and the `website` platform, a DE/EN paragraph on the web editor, library and browser prompter, web in the availability text and news item, "no account" limited to the app (the web has optional sign-in), share images regenerated. Build and both `check-site.mjs` runs pass; the link renders on the product pages and the Websites page. Also logged under `[0.23.2]`.

## 2026-11-02

**Prompt:** "use https://testflight.apple.com/join/e3fAwRU6 for arta text"

**Done:** Arta Text gets the `iphone` platform and the TestFlight link in `_data/products.json`, the iOS beta sentence in its DE/EN availability text, and regenerated share images. Logged under `[0.23.1]`.

## 2026-10-31

**Prompt:** "we have published this app https://adenal.aralel.com/"

**Done:** added **Adenal** (`adenal`) with `new-product.mjs`: Google Play + TestFlight (`BPc2Y7Sj`) links, website and privacy URL, DE/EN copy from the Play listing and website, icon, 4 screenshots (fetched for this product only) + WebP, share images, QR codes, news item. Left out of the "private" collection because it shows ads. Build and `check-site.mjs` pass (23 products, 110 pages); page checked at 1280px and 375px (no overflow). Logged under `[0.23.0]`.

## 2026-10-30

**Prompt:** "use this https://testflight.apple.com/join/Q5gSyPPp for apple link of german word search"

**Done:** German Word Search gets the `iphone` platform and the TestFlight link in `_data/products.json`, the iOS beta sentence in its DE/EN availability text, and regenerated share images. Build and `check-site.mjs` pass; the link renders on both product pages and on the iPhone page. Logged under `[0.22.4]`.

## 2026-10-29

**Prompt:** "use this for open eyes ios link https://testflight.apple.com/join/YUEzcxzM"

**Done:** new `testFlight` store type (schema, checker, badge, link template, availability text, iOS ordering) and the Open Eyes entry (`iphone` platform + TestFlight link, availability copy, regenerated share image). Build and `check-site.mjs` pass; badge checked in the browser. Logged under `[0.22.3]`.

## 2026-10-28 (3)

**Prompt:** "in desktop, the right side should move up so it's right of screenshots too" (product pages).

**Done:** screenshots moved into the left column beside the sidebar (`.detail-left`); single-column order unchanged at ≤1080px; fixed the strip overflow with `minmax(0, 1fr)` tracks. Verified at 1280/900/375px. Logged under `[0.22.2]`.

## 2026-10-28 (2)

**Prompt:** "it's part of aralel / it's stored on our servers / we want the referrer to stay / so do step 1 and 3 and 4" (relay.codehospital.com consent: fire the pixel without consent, rewrite privacy policy §3.2, adjust the cookie banner text).

**Done:**
- Pixel now fires on every page without consent; referrer kept; skipped for Global Privacy Control / Do Not Track (my addition, the objection mechanism). Policy §3.2 rewritten in DE/EN (Art. 6(1)(f), our own server, retention, objection). Cookie banner intro and Analytics description updated. README and `CHANGELOG.md` `[0.22.1]` updated.
- Open for the owner: confirm "not joined with other websites" and give a concrete retention period (marked `TODO` in both policies); legal wording check.

## 2026-10-28

**Prompt:** "1- implement Project scoping wizard on the Services page 2- add qr code on product page for desktop visitors 3- implement more themed collections as you suggested 4- add Social share images per product and page 5- add Barrierefreiheitserklärung. resume work"

**Done:**
- 1: four-step wizard on `#scope` (progressive enhancement, writes into the contact form). 2: dependency-free QR encoder + `build-qr.mjs`, desktop-only panel. 3: `_data/collections.yml`, three new collections (words, private, together), a hub page, footer link. Skipped "Mac tools" (the Mac platform page already does it). 4: `build-og-images.mjs` (Playwright + site fonts) and a manifest used by `head.html`. 5: statement pages in DE/EN, written after an axe-core audit.
- The audit found and I fixed real problems (contrast of muted text, heading order, DE/EN switch name, unnamed cookie switches, keyboard access to scroll areas). Details in `CHANGELOG.md` under `[0.22.0]`.
- Verified: `jekyll build` + `check-site.mjs _site` pass (22 products, 108 pages). Wizard driven end to end on desktop and phone (and hidden without JS). QR encoder decoded with jsQR for 211 payloads across versions 1–10 and the shipped SVGs decode to the right URLs. axe-core: no violations on 15 pages × 3 viewport/theme combos plus overlays. No horizontal overflow at 320px on those pages.
- For the owner: check the legal wording of the accessibility statement and add the authority/complaint section if the BFSG applies; consider screen reader testing (the statement says there has been none).
- Gotchas: zsh does not split a loop variable like `$pair`, which created oddly named stub files (removed). Build with `PATH="$HOME/.asdf/installs/ruby/3.3.8/bin:$PATH"` when `bundle` picks system Ruby.

## 2026-10-26 (2)

**Prompt:** "Fix the teleprompter slug/screenshot mismatch so its screenshots show again."

**Done:**
- Checked first: the `store_listings.json` key already matched the slug, and the product page was already showing all 3 screenshots. My earlier note was wrong. The only mismatch was the folder name.
- Renamed `images/screenshots/hands-free-teleprompter/` to `voice-following-teleprompter/` and updated the 3 paths in `_data/store_listings.json`.
- Verified: `jekyll build` + `check-site.mjs _site` pass. The product page references the new folder and no built page points at the old one. Logged in `CHANGELOG.md` under `[0.21.1]`.

## 2026-10-26

**Prompt:** "these two products have been published on google play https://play.google.com/store/apps/details?id=com.aralel.arta https://play.google.com/store/apps/details?id=com.aralel.openeyes"

**Done:**
- Neither app was in the catalog yet. Added **Arta Text** (`arta-text`) and **Open Eyes** (`open-eyes`) with `scripts/new-product.mjs`: product entries (Android + website, Google Play links, websites, DE/EN privacy URLs, accent colours picked from the icons), DE/EN copy written from the Play listings and the two websites, cached icons, Play screenshots, WebP copies, and news items.
- Open Eyes' website links an App Store id (`id6823195027`) that isn't live yet (iTunes lookup is empty), so it is listed as Android only for now.
- `store-sync.mjs --screenshots` re-downloads every product's screenshots and deletes their WebP files. I restored those from git and merged only the two new entries into `_data/store_listings.json`.
- Verified: `jekyll build` + `check-site.mjs _site` pass (22 products, 98 pages). Both pages are listed on Apps, Android, Websites, News, the sitemap and llms.txt, and the DE page renders in the dev server. Logged in `CHANGELOG.md` under `[0.21.0]`.

## 2026-10-22 (3)

**Prompt:** (pasted brief) "Redesign the mobile view of aralel.com … make it significantly better": diagnosis, direction, section-by-section mobile redesign; first-visit language selection on mobile and an always-visible language switcher; desktop can stay as is.

**Done:**
- Diagnosed at 375×667 with headless Chromium. Problems found: a full-screen cookie dialog on first visit; doubled gutters (28px on some sections vs 16px on others); a framed hero repeating the header name; six 430px-tall service cards; catalog cards up to 550px with stacked badges; scroll-reveal leaving blank areas; a stacked footer; 26px footer links; the language switch hidden inside the menu; the install prompt competing with the cookie banner.
- Built the redesign as a phone-only block at the end of `styles.css` plus a header DE/EN switch, a first-visit language `<dialog>` sheet, a stats strip with product icons, a cookie "Customize" step and overlay sequencing. Details in `CHANGELOG.md` under `[0.20.0]`; README section "Mobile Layout & Language Choice".
- Verified: build + `check-site.mjs` pass; screenshots at 375/320px, DE/EN, light/dark, menu, cookie states; scripted language-sheet paths; desktop 1280px unchanged.
- Gotcha: `asdf` was not on PATH in this shell, so `bundle` picked system Ruby 2.6. Build with `PATH="$HOME/.asdf/installs/ruby/3.3.8/bin:$PATH"`. The `_site` found at the start had been built by a dev server (localhost URLs), which made `check-site.mjs` report 181 hreflang/sitemap errors until a normal build.

## 2026-10-22 (2)

**Prompt:** "add a page introducing llmondemand.com / add another page introducing healthinkey.com"

**Done:**
- Both added as catalog products via `scripts/new-product.mjs` (pages under `apps/`, so they show up in Apps, Websites, sitemap, llms.txt and related products). DE/EN copy is written from the live sites.
- LLM On Demand: web + Mac. The App Store badge links LLM Grid Worker, which closes the "published but not in catalog" finding from 2026-10-07. Icon from the App Store, because the site's icon is a placeholder. News item added.
- Health In Key: web only. Marked with a new `comingSoon` flag (schema + "Coming soon" pill + no `Offer` in JSON-LD) because the site is only a waitlist page. Icon cropped from the site's favicon set.
- Verified: `jekyll build` + `check-site.mjs _site` pass (20 products, 94 pages); JSON-LD parses (LLM: `Web, macOS` with Offer; HIK: `Web`, no Offer); both pages and listing cards render in Playwright; no console errors. Logged in `CHANGELOG.md` under `[0.19.0]`.
- Flagged for the owner: healthinkey.com placeholder text, a waitlist that doesn't send emails anywhere, and no Impressum or privacy page.

## 2026-10-22

**Prompt:** "the cookie box buttons are too big on iphone se and its not possible to scroll either"

**Done:**
- Cause: in the ≤600px column layout `.cookie-btn` kept `flex: 1 1 9rem`, so each button was 9rem tall. `.cookie-consent-content` had no `max-height`/`overflow`, so the dialog ran past the viewport.
- Fix (`styles.css`): dialog capped to the viewport and scrolls inside. On mobile: 44px buttons pinned to the bottom of the dialog, tighter spacing and type, 0.5rem gutters plus the safe-area inset.
- Verified: `jekyll build` + `check-site.mjs _site` pass. Playwright at 375×667: dialog 8–659px (inside the viewport), buttons 44px, content scrolls (845px content in a 649px box), the last option is fully visible above the pinned buttons, no horizontal overflow. Logged in `CHANGELOG.md` under `[0.18.3]`.

## 2026-10-11

**Prompt:** "we have published an app just for ipad, https://apps.apple.com/us/app/hands-free-teleprompter/id6819140434"

**Done:**
- Added Hands-Free Teleprompter (`hands-free-teleprompter`) via `scripts/new-product.mjs`: product entry, EN/DE copy from the App Store description, icon, 3 iPad screenshots, WebP, news item. Privacy link = company policy (what the listing links to); the app repo's own `docs/privacy-policy.md` is not hosted anywhere yet.
- The catalog had no way to say "iPad only" (it would have shown an "iPhone" pill). Added an `ipad` platform key end to end: schema, check-site, locale labels, iPhone & iPad platform page, pills, `operatingSystem: iPadOS`, Smart App Banner, and iPad screenshot fallback in `store-sync.mjs`.
- Restored three unrelated screenshots that `store-sync.mjs --screenshots` re-downloaded byte-different.
- Verified: `jekyll build` + `check-site.mjs _site` pass (18 products, 90 pages); dev server: product page (iPad pill → iPhone & iPad page, App Store badge, screenshots, `iPadOS`, no console errors), listed on `iphone_en.html` and `apps.html`. Logged in `CHANGELOG.md` under `[0.18.0]`.

## 2026-10-07 (7)

**Prompt:** "do the next steps, also mark tasks that are done in plan2.md"

**Done:**
- Phase 5: `scripts/store-sync.mjs` store audit (+ weekly CI `store-audit.yml`), screenshots cached from the stores and shown in a product-page gallery, `aggregateRating` wiring (no app has ratings yet), 10 verified privacy links from the store listings, platform filter chips, consent-gated analytics hook with store-click events, news page + RSS feeds, press kit.
- Phase 6: dark mode (tokens + `data-theme` override), WebP copies via `scripts/build-webp.mjs` + `<picture>` include (−70% image weight), content-hash asset versions plugin, meta CSP + referrer policy, products JSON Schema, meta-refresh redirect for hidden products, rAF parallax, console logs removed, deprecated metas fixed, footer featured products from data.
- `plan2.md`: per-ID status table (✅ / ⏳ / ⬜), every backlog item and roadmap phase marked, open questions annotated.
- Store audit findings for the owner: **LLM Grid Worker** (Mac) published but not in the catalog; renamed listings "Hormuz Strait" and "A Solar Compass"; Streakbox has no privacy page (Shopify requires one).
- Verified: build + `check-site.mjs _site` pass (88 pages), feeds parse as XML, all JS/JSON valid; Chrome: dark mode on product/services/FAQ, light mode unchanged, filter preselection, WebP served, zero cross-origin requests.
- Not done (needs owner): F9 per-app privacy policies, F11 third language, L3, relay operator, S5 decision. Logged in `CHANGELOG.md` under `[0.17.0]`.

## 2026-10-07 (6)

**Prompt:** "improve on the marketing and sales aspects"

**Done:**
- Sales: services page "Shipped by us" proof chips per group (`_data/marketing.yml`), "How we work" process, FAQ with FAQPage schema, enquiry-topic select on both forms, "Need an app like this?" cross-sell panel on every product page.
- Marketing: value-led homepage hero (DE/EN), hero "Discuss a project" → services form instead of mailto, stats band computed from data, iOS Smart App Banner, device-aware store badge order, "More from Aralel" related products, Google Play UTM referrer attribution (App Store `pt`/`ct` ready behind a token).
- Found and fixed: Google Fonts `@import` was a pre-consent third-party request (and contradicted the README); fonts now self-hosted in `fonts/`.
- Kept claims honest: removed iPad and "our own products support RTL" from the FAQ draft since nothing on the site backs them.
- Verified: build + `check-site.mjs _site` pass; FAQ JSON-LD valid; Chrome: zero cross-origin requests, fonts local, proof row/process/FAQ/cross-sell render. Logged in `CHANGELOG.md` under `[0.16.0]`.
- Gotcha: the Chrome extension lost newly navigated tabs; navigating via `location.href` in an attached tab worked.

## 2026-10-07 (5)

**Prompt:** "create a separate page for 'apps for travelling as family or friends' and put buzzbelt and albumara in it and put a link in the footer to it"

**Done:**
- Made it data-driven rather than a one-off page: `collections: ["travel"]` on Buzzbelt and Albumara in `_data/products.json`, new `_layouts/collection_list.html`, pages `travel-apps.html` / `travel-apps_en.html`, DE/EN copy (`pages.travelApps`, `collections.travel`, `footer.travelApps`), footer link in the Portfolio column, `llms.txt` entry, collection-copy check in `check-site.mjs`.
- Verified: build + `check-site.mjs _site` pass (84 pages); both locales list exactly the two apps; hreflang paired; footer link on every page; sitemap includes both; visual check in Chrome.
- Gotcha: commit 5a4c1fa moved `.ruby-version` to 3.3.8 and bumped gems in `Gemfile.lock`; the build failed until `bundle install` under 3.3.8.
- Logged in `CHANGELOG.md` under `[0.15.0]`.

## 2026-10-07 (4)

**Prompt:** "do phase 1 and 2 and 3 and 4" (of `plan2.md`).

**Done:**
- Implemented Phases 1–4; details in `CHANGELOG.md` under `[0.14.0]`, status and deviations at the top of `plan2.md`.
- Phase 1: working contact forms (mailto by default, `contact_form_endpoint` optional), relay pixel behind analytics consent, Impressum (ODR removed, TMG→DDG, data from new `_data/company.yml`), `site.url` → `https://www.aralel.com` (apex verified to 301 to www), debug app removed from `assetlinks.json`, JS page-fade replaced by CSS View Transitions.
- Phase 2: hreflang self-reference + German home unified on `/`, stable JobPosting dates (`_data/jobs.yml`), git-based sitemap `lastmod` plugin, portfolio page metadata, `noindex` for market/map, DE/EN services drift fixed, legacy scripts deleted, `scripts/check-site.mjs`, GitHub Actions workflow (deploy opt-in), Linux platform in `Gemfile.lock`.
- Phase 3: Font Awesome CDN → inline SVG (`scripts/build-icons.mjs`), hero/LCP not hidden by JS, image dimensions, a11y fixes, service worker rewrite, Lighthouse CI budgets, privacy policies updated.
- Phase 4: `localized_path`/`product_path` URL helpers across all templates, company data everywhere, derived availability text, `schemaCategory`/`price`, `scripts/new-product.mjs`.
- New finding: `PLAN.md`/`README.md` were publicly served; repo-only files now excluded from the build.
- Verified: `jekyll build` clean, `check-site.mjs _site` passes (and catches the original bugs on the pre-change code), all JS passes `node --check`, browser check in Chrome (icons, form error path, bfcache back-nav, active nav, hero paint, no console errors).
- Gotchas: `git rm` stages deletions (unstaged again, nothing committed); Python `json.dump` reformats `products.json` (inline arrays), so it is edited with text inserts; this shell has no node/rbenv on PATH (use `/opt/homebrew/bin/node`, `~/.rbenv/shims`).
- Needs the owner: managing director's full name, relay pixel operator, `hello@` vs `contact@`, switching Pages to Actions.

## 2026-10-07 (3)

**Prompt:** Comprehensive code review and strategic improvement plan; save as `plan2.md`, no code changes.

**Done:**
- Reviewed all layouts, includes, client JS, service worker, data/locale files, legal pages and scripts; built the site into a scratch dir to verify output (151 JSON-LD blocks valid, 79 sitemap URLs, no missing stubs/locale copy).
- Wrote `plan2.md`. Top findings: contact forms have no action/field names (submissions are lost); `site.url` is apex while `CNAME` is `www`; undisclosed pre-consent `relay.codehospital.com` pixel; Impressum still cites TMG and the discontinued EU ODR platform; `assetlinks.json` trusts the debug-signed Availabell build for `get_login_creds`; `animations.js` blanks pages on bfcache back-nav and hijacks Cmd-click; hreflang lacks self-reference; JobPosting dates reset every build; DE/EN services copy has drifted.
- No site code changed. Logged in `CHANGELOG.md` under `[0.13.2]`.

## 2026-10-07 (2)

**Prompt:** "yes and yes" — feature Albumara on the front page, and update the albumara.aralel.com landing page so it no longer names only the Android app.

**Done:**
- Set `front_page: true` for `albumara` in `_data/products.json` (`_layouts/home.html` filters on it). Logged under `[0.13.1]`.
- Landing page lives in the separate `../albomara` project (Rails backend), not this repo: edited `backend/app/views/dashboard/sessions/new.html.erb` to say "iPhone and Android apps", and logged it in `../albomara/CHANGELOG.md`. Not deployed.
- Flagged, not changed: the Albumara terms and privacy pages (`pages/terms.html.erb`, `pages/privacy.html.erb`) also describe the service as "the Android app and web viewer".

## 2026-10-07

**Prompt:** "we have a new app for sharing collected media during events and travel trips called Albumara — published in both app store and google play (com.albumara.app, id6812853754), https://albumara.aralel.com/"

**Done:**
- Sourced name, category, description and icon from the App Store lookup API, the Play listing and the albumara.aralel.com landing page (which also has `/privacy`).
- Added the `albumara` product to `_data/products.json` (iphone/android/website, both store links, websiteUrl, privacyUrl), EN/DE copy in `_data/locales/`, detail pages `apps/albumara.html` / `apps/albumara_en.html`, cached icon via `refresh-product-icons.mjs`.
- Gotcha: on the Play page, `itemprop="image"` is the ESRB badge; the real icon is `og:image`.
- Verified with `bundle exec jekyll build` and the local dev server: both detail pages, the Apps catalog card with all three store links, and no console errors. Logged in `CHANGELOG.md` under `[0.13.0]`.

## 2026-09-30

**Prompt:** "script.js: Uncaught SyntaxError: Failed to execute 'querySelector' on 'Document': '#' is not a valid selector."

**Done:**
- Guarded the in-page smooth-scroll handler in `script.js` so hrefs of just `#` are ignored instead of passed to `querySelector`. Logged in `CHANGELOG.md` under `[0.12.18]`.

## 2026-09-29

**Prompt:** "buzzbelt was also published on appstore https://apps.apple.com/us/app/buzzbelt-offline-group-chat/id6809560341"

**Done:**
- Added `stores.appStore` and `"iphone"` to Buzzbelt in `_data/products.json`; updated EN/DE `primaryCta` and `availabilityText` (meta descriptions were already platform-neutral).
- Verified with `bundle exec jekyll build`. Logged in `CHANGELOG.md` under `[0.12.17]`.

## 2026-09-28

**Prompt:** "anava is now also published in app store https://apps.apple.com/us/app/anava/id6814415159 please update the website"

**Done:**
- Anava was a catalog entry with `hidden: true` (Android-only). Added `stores.appStore` and `"iphone"` to `platforms` in `_data/products.json`, and set `hidden: false` so it is now publicly listed (catalog pages, platform pages, sitemap, llms.txt).
- Updated EN/DE copy in `_data/locales/` (`primaryCta`, `availabilityText`, `metaDescription`).
- Left `scripts/catalog-data.mjs` untouched (stale legacy copy; not updated by the previous Solar Compass change either).
- Verified with `bundle exec jekyll build`. Logged in `CHANGELOG.md` under `[0.12.16]`.

## 2026-09-17

**Prompt:** "https://apps.apple.com/us/app/a-solar-compass/id6813109002 was published, add it to the site"

**Done:**
- A Solar Compass was already a catalog entry (Android-only, via `sunquest.codehospital.com`). Added its new App Store listing: `"iphone"` to `platforms` and `stores.appStore` in `_data/products.json`, matching the `"iphone"` convention used by other dual-platform products (e.g. `arena-sudoku`).
- Updated EN/DE copy in `_data/locales/` (`primaryCta`, `availabilityText`, `metaDescription`) since it previously said "Android" only.
- No template/layout changes needed — `_layouts/product.html` renders store badges and platform pills straight from `products.json`.
- Verified with `bundle exec jekyll build` and the local dev server: App Store badge, iPhone pill, and updated availability text all render correctly on `apps/a-solar-compass.html` / `apps/a-solar-compass_en.html`.
- Logged in `CHANGELOG.md` under `[0.12.15]`.

## 2026-09-06 (2)

**Prompt:** "apps.html should contain all apps and games.html should show all games"

**Done:**
- Checked `_layouts/catalog_list.html` first: it already renders every product where `type` matches the page and `hidden != true` — no filtering bug.
- Took the request as a completeness check instead, and audited Aralel's actual published listings against `_data/products.json` across every storefront represented there: Google Play (developer page `play.google.com/store/apps/dev?id=5186409271854647347`), the App Store (developer page `id1876153136`), the Amazon Appstore, the Samsung Galaxy Store, and the Shopify App Store (`apps.shopify.com/partners/aralel-gmbh`).
- Found one real gap: **Alien Planetary Ambush** (`com.codehospital.turnovers`) was live on Google Play with no catalog entry at all. Added it the same way as Buzzbelt (`_data/products.json`, EN/DE locale copy, `games/alien-planetary-ambush.html` / `_en.html`, cached icon).
- Caught my own mistake mid-task: the first icon I cached for it was wrong (grabbed via a stale `<img>` src right after a same-tab SPA click on the Play Store, before the page's own JS swapped in the real image). Re-fetched from a direct page load and confirmed against a screenshot before finalizing — worth repeating for any icon sourced by clicking through a store UI rather than loading its URL directly.
- Confirmed App Store, Amazon, Samsung, and Shopify have no other gaps — everything published there already has a catalog entry.
- Flagged but did not change: the App Store listing behind `navigating-strait-of-hormuz` (id6785057111) now shows as "Hormuz Strait: Escape the Blockade" rather than "Navigating Strait of Hormuz" on the live store — same app id, so it's a possible stale-name cleanup, not a missing-entry issue. Left for a future prompt since it wasn't what was asked.
- Verified with `bundle exec jekyll build` and the local dev server (card + detail page in both locales, catalog counts cross-checked 1:1 against non-hidden entries in the data). Logged in `CHANGELOG.md` under `[0.12.14]`.

## 2026-09-06

**Prompt:** "add our new app to the portfolio https://buzzbelt.aralel.com/index.html"

**Done:**
- Researched the live site (buzzbelt.aralel.com), its Google Play listing (`com.aralel.buzzbelt`), and its EN/DE privacy pages to source name, description, icon, and copy.
- Found the site's "Download for iPhone" button points to a placeholder App Store id (`id0000000000`, confirmed dead) — listed the product as Android + website only; no App Store link added.
- Added the `buzzbelt` product entry to `_data/products.json`, EN/DE copy to `_data/locales/`, and detail pages `apps/buzzbelt.html` / `apps/buzzbelt_en.html`.
- Cached the icon locally via `node scripts/refresh-product-icons.mjs buzzbelt`.
- Verified with `bundle exec jekyll build` and by browsing the local dev server (both locales, catalog cards, platform pages, sitemap.xml, llms.txt).
- Logged the change in `CHANGELOG.md` under `[0.12.13]`.

**Follow-up when it exists:** once Buzzbelt ships a real App Store listing, add `stores.appStore` in `_data/products.json` and re-run `node scripts/refresh-product-icons.mjs buzzbelt` if the icon should be re-sourced.

## 2026-10-11

**Prompt:** Fix Liquid syntax error (line 8) in `/_layouts/platform_list.html` during the GitHub Pages build.

**Done:**
- Replaced the `where_exp` containing `or` with two filters merged via `concat | uniq` (Liquid 4.0.4 limitation).
- Logged in `CHANGELOG.md` under `[0.18.2]`.
