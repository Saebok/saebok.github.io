# 새복 · Saebok / New Luck

## Current reading status — 2026-12-14

The comprehensive English/Korean wording update is published for all three scrolls. Code release: `8e7f2fa`; automatic quality checks and future-review instructions: `6ba5bc8`. GitHub Pages deployment and the Reading section quality workflow both passed. Published narrative assets and all six reading HTML pages were verified against the tested files.

The review covers all 17 main sections, annual/decade stories, factual calendar output, traits, unknown inputs, reciprocal partner participation and preserved charts/accordions. Earlier whole-report variation checks missed repetitive individual sections and recycled advice across headings. The current section-level test covers 53 fictional cases across all ten Day Masters and month roles, plus 120 declared-input checks. It found no repeated exact paragraphs across a report's main headings in those cases.

Similar chart features can still share passages. General wellbeing, factual calendar explanations, method notes and consent intentionally remain general; they are not disguised as personalized findings. These checks establish coverage and behavior, not perfect prose for every reader or predictive validity. Future changes require the full section review and rendered examples in both languages; do not return to checking only whether whole reports differ.

Layout, chart values/visuals, date selections, video flow and + accordion behavior are preserved. There is no paid AI or new office-service deployment. Email remains on hold: no live collection, sending, database integration or email UI has been activated.

Authoritative checklist and repeatable commands: [SECTION_REVIEW.md](SECTION_REVIEW.md). Scope-specific history: [SAJU_WORDING_NOTES.md](SAJU_WORDING_NOTES.md) and [FLOW_WORDING_NOTES.md](FLOW_WORDING_NOTES.md).

Korean and English traditional Saju readings with calculated charts and written interpretation rules. Three scrolls: Four Pillars (Saju), Compatibility, and Wealth & Fortune. No paid or external interpretation service is connected.

GitHub Pages hosts the static interface. The calculator runs on the office server; public reading pages show the localized availability fallback until a public backend is separately configured. Do not expose the office development server directly. Birth inputs and results are processed in working memory, without intentional database/file/browser-storage retention or request logging. Nicknames remain in the browser.

## Files and previews

```text
index.html                         # public entry → Korean homepage
html/homepage/kr/                  # Korean homepage and three reading directories
html/homepage/en/                  # matching English pages
assets/                           # shared logo, styles, scripts, fonts and media
backend/                          # private runtime source; HTTP serving is blocked
legal/                            # office-test terms/privacy drafts
```

Keep page filenames English first, underscore, then Korean, such as `saju_사주.html`. Keep `index.html` as the homepage convention. Use relative links and shared assets. Backend runtime environments, credentials, results, and database files must never be committed.

For the complete office experience use `http://192.168.123.11:8001` on the office network. A pre-existing private SSH tunnel makes `http://localhost:8001` available on the development Mac. Static-only preview: `python3 -m http.server 8000`. Backend operation and calculation conventions: [backend/README.md](backend/README.md).

GitHub Pages publishes `main` from the repository root. A GitHub push does not expose or replace the office backend.

## Interpretations

The known year/month/day/hour pillars contribute visible and hidden stem relationships, month-branch season, recurring visible symbols, stem polarity and internal stem/branch links. Saju and wealth prose use this shared model; compatibility combines both partners' contextual layers with existing cross-chart calculations. Annual/decade paragraphs connect the period to the natal chart. Unknown positions stay unknown.

Written rules remain bounded: matching chart features can share text, a nickname does not change a reading, and a time change within the same calculated pillar may produce the same result. This is not a weighted strength/useful-god analysis, validated personality or relationship assessment, or future prediction. Health explanations do not infer illness from a chart.

Wealth & Fortune includes all topics in one report. Its limited 45-day traditional calendar uses almanac activity listings and excludes clashes with all known natal branches. It does not select profitable investment dates or establish legal/business outcomes.

## Shared layout and identity

Preserve responsive Korean/English layouts and the original image-only header/footer logo. Do not add adjacent 새복 or New Luck lettering; retain `aria-label="새복 New Luck"`. Keep footers at the viewport bottom on short pages and after content on longer pages; never overlay content. Reading pages have no breadcrumbs.

Taglines: English — “A hint of light for a brighter tomorrow.” Korean — “더 밝은 내일을 밝히는 한 줄기 빛.”

English display type uses self-hosted SIL OFL Caveat; Korean typography and readable body type are preserved. Use generous readable text, touch targets, and space between cards.

## Video and music

The approved eight-second entrance overlays the homepage, with a speaker icon, localized Skip intro, Replay, logo expansion and reduced-motion/error fallbacks. It attempts audible autoplay and retries muted if blocked by browser policy. Language selection is on the homepage, outside the video; switching locale skips the entrance for that arrival and preserves the landing/scroll section.

Each result follows the required 30-second language-matched, site-hosted Jangbi Cheonguk clip. No result-video skip or language selector. After reveal, the page offers Back to home rather than another consultation. Reloading/new visits are not a persistent per-person restriction.

Joseon Temple by Audionary loops quietly with a separate speaker control and footer credit. Playback can require a user gesture. It pauses during entrance/result videos and while the tab is hidden. License/source notes: [media README](assets/media/README.md). The approved original Soft 새복 clip plays only when the entrance logo transition finishes, at 80% player volume and with shared mute. It never plays on clicks. Session storage contains only the mute preference, not reading inputs or results. No new paid media generation was performed.

Never incur paid services, subscriptions, or generation credits without explicit advance approval of the exact cost/consumption. See [project instructions](AGENTS.md).

## Verification

Python checks: `backend/.venv/bin/python -m unittest discover -s backend -q`.

Node checks: `node backend/test_compatibility_copy.js`, `node backend/test_wealth_copy.js`, and `node backend/test_zodiac_copy.js`. `backend/test_whole_chart_copy.js` accepts JSON fixtures generated with the local calculator; it checks changes with a fixed Day Master, partner-order invariance and missing birth information. Keep generated fixture inputs outside the repository and use fictional details.

## Latest release — 2026-12-11

Added Fortune pillar/element visuals and Compatibility connection-pattern/paired-element visuals without removing existing readings. Connection counts are symbolic chart links, not a compatibility percentage. The original Soft whisper now plays only at the entrance logo-to-landing reveal, at 80% with shared mute; clicks are silent.

Public HTTPS backend preparation and launch gates: [DEPLOYMENT.md](DEPLOYMENT.md). Public reading fallback remains enabled until a real HTTPS API has passed external testing.

Mobile navigation correction: Replay is below all three scrolls in both languages; the readings anchor uses a small phone offset and tighter section spacing. Narrow cards/headings wrap within their column. The reveal whisper starts 350 ms before the 1.45-second logo transition finishes, still at 80% and respecting mute; clicks remain silent.

Compact unknown pillar labels use N/A in both languages across all three readings; full missing-time explanations remain unchanged.

## Hosting decision — current

Keep the nf11 office backend for now. The owner will identify a different external hosting destination later and request migration separately; provider, domain and final frontend location are undecided. A different real domain is acceptable. Cloudflare/office tunneling is only an earlier option, not a selected setup. No migration, DNS change, account creation, purchase or public API activation is part of this documentation update. See [deployment plan](DEPLOYMENT.md).

Latest application source: `5ee7b27` (after `747f8d9`), pushed to GitHub and copied to the office installation. Replay follows all three scrolls; compact unknown pillars use N/A in both languages. Whisper starts 350 ms before logo reveal completes, at 80%, never on clicks. Syntax, bilingual rendering checks and direct office source comparisons passed; the latest phone appearance still awaits owner review.

## Session nickname entry

Both homepages ask for a name/nickname before Continue. Only that nickname uses sessionStorage for the current tab; Editing the homepage field updates it; clearing the field removes it. It prefills editable Saju/Wealth names and Compatibility Person 1 only. Person 2, birth details and results are never stored by this feature. Names stay out of URLs and API payloads. Direct reading links still work with manual name entry. If storage is blocked, entry works in memory but cannot persist across documents. Existing intro, reveal, mute and readings remain unchanged; no temple edge decorations are included.

Nickname entry simplified: label, editable field, centered “Let’s begin” / “시작하기” button, then a short tab-only hint. No duplicate name in the button, Change name control or Skip to scrolls link. Typing updates the session nickname and clearing removes it; submission still requires a nonblank name.

## Approved scroll forms

Both-language Saju, Compatibility and Wealth & Fortune entry/review screens use one large parchment sheet with top/bottom rollers, thin gold dividers and larger readable type. Compatibility retains its two-profile steps on the same sheet. Result content and all calculation/consent/video logic remain unchanged; the entry sheet hides when results appear. Shared presentation: assets/scroll-form.css. The optional scroll-preview pages remain separate local prototypes, not part of this release. No additional temple side vectors.

## Temporary public API test - 2026-12-11

Owner authorized a free Quick Tunnel. Public GitHub Pages uses the explicit HTTPS endpoint in assets/api-config.js for three APIs; office pages retain same-origin LAN requests. nf11 runs an isolated API-only Waitress listener on loopback 8002 with validation, rate/concurrency limits and process deadlines. No static/source files are exposed. The LAN service is unchanged. This is anonymous testing, not an authenticated production service or uptime guarantee. Tunnel URL changes on restart; update config and verify before republishing. Use fictional details; Cloudflare relays traffic and terminates TLS. No birth/result persistence. See DEPLOYMENT.md.
