# vjdev-web

Business website for **Nemanja Vićović PR VJDEV** (Čačak, Serbia). Static HTML/CSS, bilingual (English `/en/`, Serbian `/sr/`), no build step.

## Structure
- `index.html`: redirects first-time visitors to `en/` or `sr/` by browser language and remembers the choice.
- `en/`, `sr/`: home and privacy pages, mirrored one to one.
- `assets/`: `style.css`, `lang.js`, `favicon.svg`.
- `tools/check.mjs`: verification script.

## Check before pushing
```
node tools/check.mjs
```
It verifies required files, relative links, language attributes and alternates, the language switcher, business details, and that no blocked client names appear (names are listed one per line in a git-ignored `tools/.blocked-names`).

## Editing
Every text change is made twice, once in `en/` and once in `sr/`. Keep the two folders in step. The privacy page has a placeholder section per app; copy it for each new app.

## Deploy (GitHub Pages)
1. Make the repo public (free Pages needs this). Keep contracts and client documents out of it.
2. Settings, Pages, Source: *Deploy from a branch*, branch `main`, folder `/ (root)`.
3. The site is live at `https://<username>.github.io/vjdev-web/`.

## Custom domain
1. Buy the domain, then in Settings, Pages, enter it under *Custom domain* (this creates a `CNAME` file).
2. At the registrar's DNS:
   - Apex domain: four `A` records to `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`.
   - `www`: a `CNAME` to `<username>.github.io`.
3. When DNS resolves, tick *Enforce HTTPS*.
4. Verify the domain in your GitHub account settings (Pages) so nobody else can claim it.
