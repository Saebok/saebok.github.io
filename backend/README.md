> Hosting decision: the owner will supply a different external destination later. Keep calculations on nf11 for office testing now; no Cloudflare tunnel, domain, external runtime or public API connection is selected/active. Migration is deferred. Current frontend release is `5ee7b27`, installed on the office server. See [deployment plan](../DEPLOYMENT.md).

> Current status — 2026-12-11: all three reading APIs run on nf11 for office testing. Historical draft notes below retain earlier milestones; current behavior is summarized in the repository README. Public GitHub Pages remains on the availability fallback. No public tunnel is active. See [HTTPS deployment plan](../DEPLOYMENT.md) before exposing any API.

# New Luck local Saju backend

Free, local Python calculation. No paid service, API key, external reading website, AI model, or database is used. The English/Korean forms now calculate arbitrary supported Gregorian birth dates rather than displaying a fixed sample. Explanations are authored bilingual rules using the known whole-chart features described in the latest update below; no AI model is involved.

## Run

From the repository root, using Python 3.9 or newer:

```sh
python3 -m venv backend/.venv
backend/.venv/bin/pip install -r backend/requirements.txt
backend/.venv/bin/python backend/server.py
```

Open:

- English: http://localhost:8001/html/homepage/en/saju/saju_%EC%82%AC%EC%A3%BC.html
- Korean: http://localhost:8001/html/homepage/kr/saju/saju_%EC%82%AC%EC%A3%BC.html

Add `?sample=1` for editable fictional prefilled details. Choose a gender setting, timezone, read/accept consent, review, then Consult the Masters. The old local static preview on port 8000 also calls this backend on port 8001. Production GitHub Pages has no backend connection and is unchanged. Do not push this local preview without a deployment design.

If a minimal operating system lacks IANA timezone data, install a system timezone database before running. macOS in this workspace provides it.

## Calculation conventions

- Dependency: `lunar-python==1.5.0`, MIT license; upstream https://github.com/6tail/lunar-python. License included in LUNAR_LICENSE.txt.
- Supported Gregorian birth dates: 1900-01-01 through today; no lunar-date input yet.
- Birthplace IANA timezone is explicit. Country/province are not used to infer longitude. Multi-zone countries require the user to select the appropriate city timezone.
- Year/month use exact solar-term boundaries evaluated at the birth instant converted to the library's fixed UTC+08 reference. This avoids treating a Korean/American local wall clock as UTC+08.
- Day/hour use birthplace civil wall time. Day pillar changes at midnight (EightChar sect 2). The library's late-Zi hour-stem convention applies at 23:00; this can differ from schools using one 23:00 day rollover. No true solar time/longitude correction. This is an explicit prototype convention, not a claim of agreement with every Korean Saju calculator.
- Historical offsets/DST use Python zoneinfo. Nonexistent local times are rejected. Repeated local times require the user to select first/second occurrence. Timezone/region histories should be verified before a public launch, particularly historical births.
- Decade cycles use the library's sect 2 minute-based interval to the applicable solar term. Start is elapsed years/months/days after birth; cycle labels show its year component and retain the month/day offset. These are not SajuPlus's rounded Korean age labels.
- Unknown time: no hour or decade timing. Year/month are omitted if they change during the local birth date. No fabricated noon hour is displayed. Day Master notes remain limited template reflections.
- Elements count only visible stems/branches, never hidden stems or weighted strength.

## Local data handling

POST /api/saju accepts date/time (or null), gender setting, timezone, repeated-time selection, and affirmative consent. Nickname and country/province remain browser-side. No third-party requests. No database, browser storage, result links/QR codes or intentional file persistence. Requests/results use working memory and are not logged. Static pages/API use no-store. Editing clears results; reload discards them.

Server binds only to 127.0.0.1:8001, validates Host/Origin, limits JSON size, and only serves public page/asset paths. It is a local development server, not a production deployment. No remote-phone access, authentication, TLS, public rate limiting or saved-consent records yet. The combined bilingual notice now describes this exact local processing; final operator/public policies are unfinished.

## Validation

```sh
backend/.venv/bin/python -m unittest discover -s backend -v
```

Tests cover the independently observed reference pillars/cycle direction, solar year/month boundary, timezone instant normalization, DST gap/fold, unknown time including a midnight DST jump, leap day, invalid dates/times/gender/timezones, and consent. Browser checks cover real requests in both languages, both genders, multiple dates, unknown time, review/edit/reset, accordion content and consent gating. No accuracy claim beyond the stated conventions.

## Required result video — local change

Before revealing a successful result, the page plays the matching Korean/English approved Jangbi Cheonguk introduction (30 seconds). No skip or seek controls; Escape does not close the modal. A mute control remains. If audible autoplay is blocked, playback falls back to muted; if playback itself is blocked, a Play button appears. Hiding the page pauses the video. Failed media offers retry and does not reveal the result. Both approved sources are preserved in TransportApp; site copies were re-exported through AVFoundation to fix H.264 decoding errors and support browser playback. No paid generation was used.

After video completion, the result appears and review/consult controls are hidden for the current document. Back to home goes to the locale homepage without a scroll anchor. This is a UI rule per page visit, not per-person or fraud-resistant enforcement; reloading/reopening can start a new visit. No persistent user tracking was added.

Video paths: assets/media/jangbi-cheonguk-en-30s.mp4 and jangbi-cheonguk-ko-30s.mp4. Backend serves MP4 byte ranges for browser compatibility. Remote office deployment is isolated to /home/users/makeai/work/joey/saebok; no machine formatting, system packages or other services are required.


## Office LAN test update — 2026-12-10

Set `SAEBOK_LAN_BIND=192.168.123.11` for the approved nf11 installation. The process binds only 127.0.0.1 and that specific office interface on port 8001. Client addresses must be loopback or within 192.168.123.0/24; Host/Origin allowlists include the explicit office address. No 0.0.0.0 listener, public tunnel, router/firewall changes, or other-service restart.

Phone on the office Wi-Fi: http://192.168.123.11:8001/html/homepage/kr/saju/saju_%EC%82%AC%EC%A3%BC.html (English uses /en/). All calculations run in the office Python process; the phone/browser only sends inputs and renders returned JSON. Health endpoint reports server hostname and access mode. This supersedes the earlier loopback-only test setup. HTTP test traffic is not encrypted; use fictional birth details. No GitHub push.

## Compatibility draft — office test only, not pushed

`POST /api/compatibility` requires top-level affirmative consent and exactly two birth profiles. Each profile is calculated independently with the existing Saju engine. Validation errors identify person 1 or 2, including ambiguous/nonexistent historical times. Unknown times produce partial charts. Any male/female pairing is supported.

The comparison is explicitly limited to the two Day Masters' five-element relation (shared, generation or shaping, with direction). It does not calculate a percentage, score, predicted outcome, or full traditional match. Original English/Korean reflection templates explain communication, possible strengths, friction and practical conversation prompts. Names and birth countries/provinces remain browser-side; calculation fields only go to nf11. Nothing is persisted.

Two profile steps -> combined scroll-gated consent -> two-profile review/edit -> language choice -> full matching-language video -> both charts and reflections. Language switching preserves inputs in current-page memory, updates the locale URL without storing birth details, and carries through results. Switching language during the video restarts that language's video from zero. Returning home discards the flow and presents the homepage language choice again. Existing Saju video behavior is retained. All favicon links now use the existing New Luck logo PNG.


Expanded compatibility model v2 — office draft only: the comparison now checks exact day stems (five combinations and four stem clashes), day branches (six harmonies and six clashes), corresponding pillar pairs and all available cross-chart branch pairs, directional Ten Gods, visible element counts, yin/yang and omitted positions. Tables come from the installed lunar-python LunarUtil constants (MIT). References: https://github.com/6tail/lunar-python/blob/master/lunar_python/util/LunarUtil.py and the explanatory overview https://agizagistudio.com/guide/saju-compatibility-guide/ (consulted for context; prose not copied). No percentage, actual element transformation, weighted strength or complete classical matching claim. Bilingual original reports tie each section to exact chart symbols. Unknown positions are not invented. Language selectors in review/video have been removed per user request: the page language is automatic. The consultation button is centered.


Relationship-facing wording draft — office only: main result now has six warm sections about possible attraction, closeness, communication, misunderstandings, conflict repair and ongoing connection. They are original symbolic interpretations and general conversation prompts, not observations of the couple's real past or a longevity prediction. Technical chart portraits, exact rule results and counts remain in a closed details panel. No-match messages are not presented as main-reading verdicts. General repair/attention suggestions are separate from Saju calculations; reference links to Gottman articles are in the method panel. No backend algorithm change for this wording revision. No GitHub push.

Reciprocal wording revision — office draft: the warm reading now uses both partners' symbolic communication styles to select a dyadic pattern, with shared strengths, a possible response loop and an agreement requiring participation from both people. Partner order is canonicalized only for display, so entering the same two people in the opposite forms does not change the main story. Reciprocal attraction and communication passages cover both directions; repair practice reverses the first speaker. These remain symbolic interpretations and general conversation prompts. No name-specific cases, score, clinical assessment or real-history claim. Run `node backend/test_compatibility_copy.js` for 200 bilingual render cases, swapped-form invariance, balanced participation, distinct partner variants and day-branch variants. No backend calculation, privacy or retention changes. No GitHub push.

## Wealth & Fortune office prototype — 2026-12-11

`POST /api/fortune` reuses validated Saju inputs and adds a limited wealth-element rule (Day Master controls wealth element), visible wealth-stem count, six annual pillars, direct/indirect wealth-stem markers, and decade stem themes. Annual pillars are sampled July 1 of each labeled year; periods follow Start of Spring, with no exact transition dates presented. No daily date selection, earnings forecast, business success claim, weighted chart-strength assessment, AI, or paid service. The chosen reading focus stays in the browser. English/Korean entry, consent, review, required language-matched video, and one result/home flow share the Saju controller. Unknown birth time omits decade timing.

Saju and compatibility show year/day branch animal correspondences, explicitly symbolic rather than spirit guides. An unresolved year pillar stays unresolved. Entrance overlay offers Korean/English selection and resumes near the prior video position when changing locale; paths carry the language throughout the reading. Homepage order is Saju, Compatibility, Wealth & Fortune. Office testing only; no push/public backend connection as part of this update.


## Natural-language Wealth & Fortune revision — 2026-12-11

All four topics now appear in one report; the focus dropdown is removed. Ten original bilingual Day Master portraits cover earning, work examples, a small business idea, a concrete watchpoint, everyday spending reflection, and a next action. Annual/decade paragraphs map all ten stem relationships using lunar-python SHI_SHEN. Technical counts and method caveats are in expandable provenance, with a single prominent result limitation. Approximate decade chapters open the current age range; no predicted events or earnings.

The 45-day calendar uses the selected birthplace timezone's current date. It takes the first three chronological candidates per almanac activity: 立券 (documents), 开市 (business opening), 交易 (exchange). Candidates must appear in getDayYi, not getDayJi, and avoid clashes with known natal year/day branches. Optional six-harmony links are labeled. Empty results stay empty. This is a limited Chinese-almanac cultural reference, not full professional date election, investment timing, legal approval, or a claim of improved outcomes. Event dates in another timezone need local confirmation.

Verification: 24 Python tests, 20 complete bilingual wealth renders covering all ten portraits/period stories, and the existing 200 bilingual compatibility renders. No paid service and no public deployment for this revision.

## Whole-chart personalization — 2026-12-11

`calculator.calculate` now adds `interpretation` from `chart_features.py`: known/missing positions, non-day visible Ten Gods, hidden-stem elements/roles, month-branch season, visible stem polarity, repeated day-element roots, and internal branch harmonies/clashes and stem combinations/four clashes. This is evidence extraction, not weighted strength/useful-god evaluation. Birth labels/nicknames do not enter the model. Same calculated features give the same prose.

`assets/chart-reading.js` composes bilingual personal/work/planning/relationship context from these features. All three live scrolls use it. Wealth annual/decade items also carry `context` linking the period to natal role echoes and stem/branch relationships. Calendar exclusions now cover every known natal branch, rather than only year/day. Unknown hour and boundary-day year/month information remain omitted.

AI branding was removed from HTML, metadata and current notices because this implementation uses chart calculations and authored rules. Existing office-network boundaries, no request logging, memory-only handling, and free-service status remain unchanged. New tests cover fixed-Day-Master hour/month/year changes, identical pillars remaining identical, missing-hour and solar-term uncertainty, both-language complete rendering, and partner-order invariance.

## Temporary public test API

Owner authorized Cloudflare Quick Tunnel testing on 2026-12-11. `public_api.py` is an API-only WSGI application using `requirements-public.txt` in isolated `.venv-public`, bound to 127.0.0.1:8002. This supersedes the no-tunnel status above for temporary testing only. Original LAN preview on 8001 is unchanged. No serving of project files, request/birth/result logs or database. See DEPLOYMENT.md for request limits, keyed client counters, timeouts, trust boundaries and shutdown. Public API URL lives in assets/api-config.js; office requests stay same-origin.
