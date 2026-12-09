# VJDEV business website: design

Status: draft, awaiting approval

## Intent and why
A small bilingual (Serbian/English) business site for **Nemanja Vićović PR VJDEV**, a sole proprietorship in Čačak, Serbia. The main reason is Google Play: the developer account needs a business website, and every app needs a public privacy policy URL. The site also introduces the business to prospective clients.

## Goals
- Simple, fast, professional one-page site plus a privacy page, in Serbian and English.
- Free hosting (GitHub Pages) with a custom domain attached later.
- Privacy policy at a stable URL per language, reusable for future apps.
- Business identity matches the registry, so Play's checks pass.

## Non-goals
- No backend, forms, analytics, cookies, blog, CMS or build tooling.
- No client list, no case studies, no screenshots.

## Anti-goals
- Anything that breaches client confidentiality. Client agreements may forbid disclosing the cooperation without written consent, so the site names no clients. It uses generic wording only: "software engineering consulting for companies in cybersecurity, fintech and enterprise software".
- Mentioning any client project, product or technology learned on client work.
- A site that looks like a template or is slow or heavy.

## Constraints
- Static files only, hosted on GitHub Pages (public repo).
- Must work at `<user>.github.io/vjdev-web/` and at a custom domain root, so use relative links.
- Nothing confidential goes in the repo. Contracts stay out.
- Git: Claude makes no commits or pushes. The user does these.

## Approaches considered
- **A. Plain HTML, one folder per language (chosen).** `/en/` and `/sr/`, no build. Text is duplicated per language, which is cheap for two pages.
- B. Astro with i18n routing: single translation source, but needs Node and a build for a two-page site.
- C. One page with a JS toggle: one URL, so no per-language privacy URL and weak SEO. Rejected.

## Design (decided with the user, unless marked as my call)
**Brand:** VJDEV (the user's choice). The name of the first Play app is not decided.

**Structure**
```
/index.html        language redirect (browser language, remembered choice)
/en/index.html     home, English
/en/privacy.html   privacy policy, English
/sr/index.html     home, Serbian
/sr/privacy.html   privacy policy, Serbian
/assets/           one CSS file, tiny JS, wordmark/favicon
```

**Home page sections:** hero, services (software consulting), products ("coming soon", first app on Google Play), about, contact, footer.

**Footer and contact:** legal name, address (Kneza Miloša 43, 32102 Čačak), PIB 112295185, MB 66006999, contact email. The email is still to confirm. The public registry lists nemanja.vicovic@gmail.com, but a dedicated address would be better.

**Language:** a visible EN/SR switcher links between the matching pages. A script (about 10 lines) sends first-time visitors to the right folder from the browser language and stores the choice in localStorage. `hreflang` links and `<html lang>` are set on each page.

**Privacy page:** one template with a section per app, with a placeholder section for the first app. It covers what data the app collects (to fill in per app), contact, and a last-updated date. Play also wants account/data-deletion information if the app has accounts.

**My calls (not yet confirmed):** minimal clean look, light and dark mode following the system setting, system font stack, no images other than a wordmark and favicon, no analytics.

## Left to the builder
Exact copy in both languages (draft EN, then SR, which the user should proofread), colours, wordmark, favicon, and the GitHub Pages deploy method (branch publish is enough).

## Out of scope for now
Domain purchase and DNS, Play Console setup, per-app pages, and the content of the first app's privacy section.
