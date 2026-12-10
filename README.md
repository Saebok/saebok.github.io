# 새복 · Saebok

Korean and English, free fortune-reading interface. Static introductory pages only; no personal information is collected and no AI readings are generated yet.

## File organization

```text
index.html                         # GitHub Pages entry → Korean homepage
html/
  homepage/
    kr/
      index.html                   # Korean entrance + three scroll choices
      saju/
        saju_사주.html
      fortune/
        fortune_운세.html
      compatibility/
        compatibility_궁합.html
    en/
      index.html + three sections  # Matching English pages
assets/
  logo.png                         # Shared original Saebok logo
  favicon.svg
  style.css
  app.js
.nojekyll
```

Each reading section owns its future pages under its own directory. Keep page filenames English first, underscore, then Korean (for example `saju_사주.html`); keep `index.html` as the conventional homepage entry. English mirrors the Korean section layout and uses New Luck as its brand name. Use relative paths for navigation and shared assets; do not duplicate logos or styles into every locale. Keep a future backend outside this static publishing repository.

Preview: `python3 -m http.server 8000` from this directory, then open `http://localhost:8000`. GitHub Pages publishes `main` from the repository root. Keep the root entry page so `https://saebok.github.io` resolves correctly.

The current entrance uses CSS scenery and the original generated Saebok logo. A cinematic walk-in video and private backend/database/local AI are future work. No secrets, consultations, or database files belong in this repository. Korean and English are active in the language selector; switching preserves the current section.

## Shared layout rule

All Korean and English content pages must keep the brand/tagline/service notice footer at the bottom of the viewport when content is short, and after all content when a page scrolls. Use the shared flex page shell in assets/style.css. Never position the footer over content or repeat it inside a section. Preserve this rule when adding future pages.

Footer branding: the first line is 새복 SAEBOK in both languages. English retains its English tagline and service notice; Korean retains its existing text. Keep the shared footer layout unchanged.

Brand tagline: English — “A hint of light for a brighter tomorrow.” Korean — “더 밝은 내일을 밝히는 한 줄기 빛.” Use consistently in homepage hero, footer, and page metadata.

Header identity in both locales: original logo image → 새복 → New Luck. Do not translate the Korean brand away or repeat New Luck twice. Footer branding is a separate rule.

Latest identity rule: ALL header and footer brand links in both languages use the original logo image → 새복 → New Luck. This supersedes the older footer SAEBOK rule. Remove breadcrumb rows from reading pages; retain ordinary navigation and browser history.

Latest branding override: header/footer links show only the original logo artwork, which already contains 새복. Do not add adjacent 새복 or New Luck text. Keep aria-label="새복 New Luck" for accessibility.

Typography preference: readable, larger body text and a fuller composition with less empty spacing. Header/footer brand is image-only; keep tagline and service notice separate.
