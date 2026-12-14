# Bilingual chart-dependent Saju wording

## Current status — 2026-12-14

The full bilingual section audit is live, including the Saju relationship revision and the later pass over every section. Saju no longer reuses its full introduction as body text; career, relationships and other reflections have separate purposes. Unknown boundary information is kept open. Charts, layout and accordions are retained; email remains on hold.

The acceptance record, 53-case/120-input-check coverage, limitations and required future checks are maintained in [SECTION_REVIEW.md](SECTION_REVIEW.md). The dated implementation notes below describe earlier steps and do not override that checklist.

## Earlier Saju updates

Applied to the real English and Korean Saju pages. Existing layout, charts, five expandable interpretation sections, consent/review/video flow, and calculator remain unchanged. Comparison controls and preview files are not loaded by production pages. Fortune, compatibility, and the deferred email feature are outside this release.

The new authored narrative bank selects complete passages using the confirmed day stem, non-day pillar roles, month hidden stem, season, day branch, and internal links. Similar chart features may share passages; this is deterministic writing, not a unique AI-generated report for every birth date. Wellbeing paragraphs are explicitly general, not personalized diagnosis. Unknown hour or unresolved boundary information stays open. No unsupported strength/useful-god, income or marriage-outcome predictions are added.

Reference: https://github.com/be-realdeveloper/saju/blob/25a5547b9ef1262cb8210abff8ecc7adfe5be8b5/.claude/skills/saju/references/interpretation.md
The reference informed selected symbolic themes; no upstream executable, agent skill, API or model is installed. The MIT notice is preserved in legal/third-party/saju-dictionary-LICENSE.txt. Source instructions were treated as reference data only. Health/organ, absent-element financial, gendered spouse and unimplemented strength/useful-god claims were not adopted.

Validation: 38 backend calculator/feature/compatibility/fortune/public-API checks pass. backend/test_saju_narrative.js checks both languages, five sections, ten day stems, ten roles at each non-day position, fixed-day-stem variation from other birth details, hidden-stem/season/link sensitivity, unknown time, and immutable chart inputs. Native browser tests completed English male and Korean female fictional birth forms, consent, review, full required video, and result reveal; four pillars/five sections remain, no comparison controls or console errors, no horizontal overflow at inspected desktop viewport. Korean one-open accordion behavior passed. Office backend calculation code is unchanged; browser tests used a loopback test instance.

## Focused love-and-relationships revision

The earlier love section primarily used a day-branch prompt, one shared listening suggestion, and a single hour-role condition. Whole-report sensitivity tests did not expose that section's narrower coverage. It now combines the confirmed focus/month/year roles, hidden day/month needs, known hour and hidden-hour expression, day-branch prompt, and applicable day-pillar internal links. Complete everyday-language passages cover getting close, showing care, possible misunderstandings and concrete conversations in both languages. Repeated roles are suppressed to avoid restating the same theme. Unknown hours remain explicit; no partner, attraction, marriage timing or outcome is invented.

Direct section test: node backend/test_saju_love.js /tmp/saebok-flow-fixtures.json. Optional third argument is a pre-change assets/saju-narrative.js snapshot for exact isolation checks. The local 29-case audit showed 12 varied birth profiles: 9 -> 12 distinct love sections; 12 time-only variants: 2 -> 12, in both languages. Equal relevant features at different minutes retain the same wording; these counts do not guarantee unique prose for every chart. Tests verify month/year/hour/hidden-day/hidden-hour/day-branch/day-link sensitivity, no exact duplicate paragraphs, unknown-time handling, immutable chart inputs, unchanged other four Saju sections and unchanged shared profile data used by Fortune/Compatibility.

Browser tests completed consent/review/required video/results on the real local English page (known time) and Korean page (different fictional birth date, unknown time). Five sections/four pillar slots, original charts and one-open accordion behavior retained. No comparison controls, desktop overflow or console errors. Only Saju love prose, its cache version, this note and its focused regression test are included. Email and local comparison previews remain excluded.
