# 새복 / New Luck — entrance and sonic identity plan

Updated: 2026-12-11. The following current behavior supersedes the historical production notes below.

## Current approved implementation

- Both homepages use the approved eight-second temple video, localized Skip intro, speaker icon, replay and expanding-logo transition.
- Attempt audible autoplay, then retry muted if browser policy requires it. Never block navigation on audio failure.
- Play the original approved Soft 새복 recording only near the end of the logo transition, starting 350 ms before the landing page appears, at 80% player volume. Respect shared mute. No click, link, form, language, or result-video whispers.
- Background music pauses during videos and ducks during the reveal whisper. Hidden tabs stop the whisper.
- Language selection stays outside videos. Switching language skips another entrance for that arrival.
- Reduced motion, failed media, skip and replay must leave the homepage usable. Keep existing responsive layouts and image-only logos.
- No new paid media generation. Existing approved assets are reused.

## Historical design notes (superseded where different)

## Experience

An original fictional Korean shrine: dusk outside, wooden doors, warm lanterns, a candlelit interior, and three scrolls. No affiliation with an actual temple or practitioner. Keep the current image-only logo and approved bilingual tagline. Overlay Korean/English UI as HTML rather than baking text into imagery.

Tap Enter / 문을 열다 → doors open → viewpoint moves inside → camera settles at the consultation table → three real HTML scroll links appear for Saju, Fortune, and Compatibility.

Target entrance length: approximately 6–10 seconds, subject to prototype review. The same imagery and Korean brand whisper serve both languages.

## Production approach

Start with layered artwork and a coded door-opening/camera-movement animation so timing, responsive cropping, and scroll reveal remain controllable. A cinematic image-to-video clip can replace or supplement this after visual review. This supersedes any assumption that final video must be produced before testing the interaction. Full interactive 3D is deferred.

1. Create an entrance composition, interior/end composition, and separate foreground door layers; keep key content inside a phone-safe crop.
2. Review a storyboard and stills, then implement a short interactive prototype.
3. If a true video is chosen, use the approved stills as references in an image-to-video tool; review continuity and the final frame. Export mobile/desktop framing as needed.
4. Optimize media and integrate sound, skip/replay, muted state, reduced motion, and error fallbacks.
5. Validate the completed entrance before replacing the current static scene.

## Audio direction

- Gate: soft air/wind and distant, slow wooden tapping inspired by moktak (목탁).
- Door opening: a restrained wooden creak; tapping continues quietly.
- Interior: ambience softens; one gentle bell may mark arrival.
- Final reveal: percussion fades and a calm, close, welcoming voice whispers **“새복…”**, with a short subtle echo.
- Sonic identity on controls: play a brief **“새복”** whisper on activation of every enabled site action button and navigation link while sound is enabled. This includes scroll choices, brand/home links, language choices, back links, and future submit/save controls. Keyboard activation has the same behavior. No hover, typing, focus, disabled-control, or scroll-triggered whispers.

Use a concise click variant (target roughly 0.4–0.8 seconds) and a slightly longer reveal variant. Voice performance is mysterious and gentle, not a jump scare. Reuse one approved brand recording in both locales; do not synthesize it per click or rely on the AI backend for interface sounds.

## Playback behavior

- No automatic audible playback on page load. Present a clear sound choice before entry. Enter can start the selected soundtrack through the user's gesture; silent entry remains available.
- Persistent, labeled sound toggle on every page. Remember the chosen preference locally when storage is available; operate silently if storage is blocked. The Mute action immediately silences everything and must not trigger its own whisper. Unmuting may play a short sample on that user gesture.
- Use one shared audio controller for ambience, effects, and voice. Never stack multiple whispered voices: a new action replaces the previous click whisper. Coalesce duplicate activation events so one click produces one whisper.
- Skip intro stops entrance ambience/effects/reveal narration and immediately reveals the scrolls. Its click may use the short action whisper only when sound is enabled. Replay restarts the sequence deliberately.
- Do not delay navigation, submissions, or accessibility controls just to finish a sound. With separate HTML documents, navigation may truncate a click whisper; prototype this and consider a persistent navigation shell later if full playback on transitions is essential. Do not claim uninterrupted cross-page playback until tested.
- Hide/background or leaving the page stops entrance playback. A restored page must not unexpectedly restart sound; provide a deliberate resume/replay action.
- Audio rejection, missing files, or slow loading never block an action. The visible page and all choices must work silently.

## Assets to produce

Proposed assets under assets/media/ and assets/audio/ (not yet created): entrance poster, final still, layered entrance artwork or optimized entrance clip(s), ambient loop, wooden tap, door creak, soft bell, reveal whisper, and short action whisper. Use original recordings or licensed material and record source/license provenance. No imitation of a real practitioner's voice without permission.

## Responsive and accessible presentation

Maintain phones, narrow/foldable screens, tablets, and desktop layouts. Supply portrait-safe composition; keep three HTML choices visible/readable after entry. Include Skip intro, Replay, a persistent sound toggle, visible focus, and keyboard interaction. Reduced motion goes directly to the still/choices; audio follows its independent explicit preference. Textual branding and controls communicate everything without sound. Respect existing footer placement and avoid logo duplication.

## Acceptance checks

- Korean and English entrance, all three routes, and same-section language switching work.
- iPhone Safari and Android Chrome: first interaction, audio permission rejection, silent entry, mute persistence, backgrounding, and return navigation.
- Rapid repeated clicks never layer whispers or duplicate actions; keyboard activation plays one cue.
- Every enabled site action is wired through the shared cue policy, with explicit mute/skip exceptions above.
- Navigation responds immediately even if audio fails; no delayed form submission or blocked links.
- At the end, show the three real scroll links once and play the reveal whisper once per intentional entrance run; no accidental double-whisper.
- Skip, replay, reduced motion, failed video, failed audio, and slow connections all leave the options usable.
- Review sound loudness, speech clarity, visual continuity, and layout on phone/tablet/desktop before publishing.

## Remaining production choices

Approve the shrine stills/storyboard, animation versus video execution, and whisper voice/performance after previews. Decide whether full cross-document whisper playback warrants a persistent app shell. The experience direction is documented; these production details are not yet finalized.

## Implemented video milestone — 2026-12-10

The existing approved 8-second HeyGen video is now stored at assets/media/temple-entrance-v1.mp4 and wired into both homepages. Playback starts on Enter, muted by default; skip/replay/sound controls and completion navigation are implemented. The original 16:9 image is contained rather than cropped on phones, and the watermark is retained. Browser checks passed at 280, 390, 768, and 1440 px in both locales; replay, mute/unmute, skip, and natural completion were verified. This supersedes the earlier claim that no entrance video has been produced. Separate whisper/audio stems, final-frame overlay composition, and an immersive persistent animation shell remain future work.

Opening overlay update — 2026-12-10: both homepages automatically play the approved video muted in a fixed fullscreen overlay above the existing page. Completion or Skip fades the overlay away over 650 ms, revealing the page at its existing position. Escape also skips, Replay reopens the overlay, and background controls are inert while it plays. Reduced-motion users and direct hash links bypass automatic playback. Playback failure/timeout reveals the usable page. Keep the original frame intact (contain, including watermark); letterboxing may occur on portrait screens. This supersedes the prior inline, Enter-to-play video layout.

Current entrance update — 2026-12-10: default video sound on with visible mute; if the browser blocks audible autoplay, show a localized tap-to-start button. Skip or completion triggers the original logo expanding from the center and fading to the homepage (reduced motion bypasses it). A separate local-code brand plate is anchored to the bottom-right of the actual contained 16:9 video frame, so its location follows orientation/letterboxing; the original video file is unchanged. No new media generation or paid services were used. Never incur paid services or generation credits without explicit advance cost approval.

Automatic playback correction — 2026-12-10: attempt audible autoplay first, automatically retry muted if browser policy blocks sound, with no click-to-start gate. The sound toggle remains available. Initial completion/Skip reveals the homepage at the top in both languages, with heading focus that does not scroll; Replay preserves the visitor’s current location. Explicit hash links still bypass the intro and reach their requested section. Logo expansion and Skip remain. No paid tools or generation used.
