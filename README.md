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

Current identity: header and footer brand links show only the original logo artwork, which already contains 새복. Do not add adjacent 새복 or New Luck text. Preserve aria-label="새복 New Luck". Footers retain their localized tagline/service notice. Reading pages have no breadcrumbs.

Brand tagline: English — “A hint of light for a brighter tomorrow.” Korean — “더 밝은 내일을 밝히는 한 줄기 빛.” Use in the homepage, footers, and metadata.

Typography: readable, larger text and a fuller composition with less empty spacing.

## Planned entrance and sound

See [ENTRANCE_PLAN.md](ENTRANCE_PLAN.md) for the temple entrance storyboard and sonic identity. Planned: wooden tapping/ambience, a final “새복” whisper, and a short brand whisper on enabled button/link activation when sound is enabled. Include persistent mute, no stacked voices, and silent fallbacks. Existing pages have no entrance video/audio yet; the plan is not an implementation claim.

Entrance video update: both homepages play the same approved local eight-second clip after Enter. Includes skip, replay, opt-in sound, reduced-motion bypass, and silent failure fallback. Original aspect ratio is preserved on phones. The export watermark is retained. Separate 새복 whisper audio is not implemented.

Opening overlay update — 2026-12-10: both homepages automatically play the approved video muted in a fixed fullscreen overlay above the existing page. Completion or Skip fades the overlay away over 650 ms, revealing the page at its existing position. Escape also skips, Replay reopens the overlay, and background controls are inert while it plays. Reduced-motion users and direct hash links bypass automatic playback. Playback failure/timeout reveals the usable page. Keep the original frame intact (contain, including watermark); letterboxing may occur on portrait screens. This supersedes the prior inline, Enter-to-play video layout.

Current entrance update — 2026-12-10: default video sound on with visible mute; if the browser blocks audible autoplay, show a localized tap-to-start button. Skip or completion triggers the original logo expanding from the center and fading to the homepage (reduced motion bypasses it). A separate local-code brand plate is anchored to the bottom-right of the actual contained 16:9 video frame, so its location follows orientation/letterboxing; the original video file is unchanged. No new media generation or paid services were used. Never incur paid services or generation credits without explicit advance cost approval.

Typography update — 2026-12-10: enlarge the homepage welcome line and two-line introduction in both languages. Use the free, self-hosted SIL OFL Caveat font for English display headings and intro copy, preserving Korean typography and readable sans-serif explanations/controls. No paid font service.

Automatic playback correction — 2026-12-10: attempt audible autoplay first, automatically retry muted if browser policy blocks sound, with no click-to-start gate. The sound toggle remains available. Initial completion/Skip reveals the homepage at the top in both languages, with heading focus that does not scroll; Replay preserves the visitor’s current location. Explicit hash links still bypass the intro and reach their requested section. Logo expansion and Skip remain. No paid tools or generation used.

English reading label: use “Four Pillars (Saju)” instead of “My Saju.” Korean label remains 나의 사주.

## Local calculation backend — 2026-12-10

The local Saju forms now call our free Python backend. Run and conventions: [backend/README.md](backend/README.md). Use http://localhost:8001 for the complete experience. Results and original bilingual template explanations are computed locally; no DeepAI or other paid/external reading service is connected. GitHub Pages deployment remains unchanged. Earlier manual prototype notes are superseded.

Publication note — 2026-12-10: bilingual forms, required language-matched result videos, and backend source are ready to publish. The running calculator remains office-only. GitHub Pages displays a clear unavailable message instead of posting birth details to a nonexistent GitHub API. No public tunnel is configured.

Availability fallback — 2026-12-10: English/Korean coming-soon pages include the matching site-hosted Jangbi Cheonguk video and a locale home link. Planned Fortune/Compatibility buttons and legacy page URLs route there. Public GitHub Saju pages route there while no public backend is configured; office Saju requests route there on connectivity/server failures, while input-validation errors remain on the form. A custom GitHub 404 handles missing public pages. A completely unreachable office host cannot serve its own fallback; use the public site when outside the office.
