# Approved temple entrance

`temple-entrance-v1.mp4` is the existing user-approved HeyGen HappyWan Prime generation `b2c1135c9ab85419808d618ac6edfb1e`, retrieved 2026-12-10. Requested duration: 8 seconds; output reported 1080p, 16:9. The provided export is watermarked; preserve that watermark. No replacement generation was requested for this integration. The file is served locally from GitHub Pages, not a temporary signed HeyGen URL. Separate whispered 새복 click/reveal audio remains unproduced.

## Joseon Temple background music

- File: `joseon-temple-audionary.m4a`; downloaded 2026-12-11 from the creator's track at https://www.youtube.com/watch?v=qPSZwT0tUYo .
- Title/creator: Joseon Temple — Audionary. Creator channel: https://www.youtube.com/@Audionary_Music .
- Track description's Use Policy was inspected on 2026-12-11: free reuse in creative works, including monetized works, with Audionary credit and channel link; do not claim authorship; if using the accompanying video, do not obscure its logo. This integration uses audio only and displays credit with a channel link in the footer.
- No paid generation, subscription, purchase, or credits consumed. No third-party player in the site. Audio loops at 18% volume; browser autoplay may require interaction. Music pauses during entrance/result videos and while the tab is hidden. The speaker button controls background music separately from video sound.


## Approved soft 새복 interaction sound — 2026-12-11

`saebok-soft-whisper.wav` is the user's selected original Soft preview, copied byte-for-byte from the local audio-previews directory. SHA256: `9108baf73010dc0e9e412f617dc06f90f894ce4e62d27dea6f260009f8a6d084`. Original text: 새복; created locally with eSpeak NG 1.52.0 Korean whisperf variant, short edge fades and level adjustment. It is synthetic, with no voice cloning or Apple system voice. No new or paid generation was used for integration. Engine source/license: https://github.com/espeak-ng/espeak-ng (GPL-3.0-or-later); engine code/binaries are not bundled.

One reusable player restarts on repeated interactions, ducks the background music, and respects the shared mute choice. Sound controls themselves are silent. No waiting is added to navigation; same-site page links hand off a one-time cue, subject to browser playback policy. Whispers do not overlap result videos or play while the tab is hidden. Session storage holds only a mute bit and transient navigation-cue bit, never birth inputs or readings.

Current preview update: the same Soft clip now plays at 25% player volume (previously 65%). It also plays once when the entrance logo transition finishes and reveals the landing page, subject to browser audio policy and the shared mute setting. Skip and automatic completion use the same completion hook, avoiding duplicate cues.

Latest user correction — transition only: all click and navigation whisper triggers are removed. The approved Soft clip plays only when `app.js` completes the temple-video/logo reveal into the landing page, at 80% player volume, respecting mute. This supersedes the earlier interaction-sound and 25% preview entries. No new generation or audio edits.

Current timing correction: the same approved Soft clip starts 1,100 ms into the 1,450 ms logo transition (350 ms before completion), at 80% with shared mute. No click or navigation whispers. This supersedes the completion-only timing above. No new audio generation. Hosting migration is deferred; reuse these existing local assets and their provenance on any future host.
