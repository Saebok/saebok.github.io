# Review contract for all three bilingual readings

## Verified live status — 2026-12-14

The comprehensive code update (`8e7f2fa`) and future-review automation (`6ba5bc8`) are live. GitHub Pages deployment and the Reading section quality workflow passed; published narrative assets and all six reading pages matched the tested files. This checklist governs later edits. Email remains on hold.

## What changed

The earlier report-level tests allowed a report to pass when only one section changed. They also missed the same paragraph appearing under different headings. This pass reviews the complete set of 17 main sections in English and Korean, plus period stories, factual calendar content, traits, unknown inputs, and chart retention.

Each section now answers a separate question. Purpose-specific passages replace recycled money/actions under unrelated headings. Equal chart roles are merged rather than repeated with different names. A deterministic de-duplication pass prevents exact paragraph reuse across a report's main headings; it does not invent random synonyms or manufacture personality differences. A small set of relevant chart features can still lead to the same interpretation. Uniqueness counts are coverage signals, not proof of literary quality or traditional validity.

## Section inventory

| Reading | Section | Purpose and chart inputs |
|---|---|---|
| Saju | General characteristics | Day-stem image, focus role, season, internal links; introduction no longer repeats a full body paragraph. |
| Saju | Talents & career | Month, hidden month, hour: activities to test and observable evidence, rather than a repeated general action. |
| Saju | Love & relationships | Preserves the focused relationship rewrite: visible roles, hidden day/hour, day branch and day links. |
| Saju | Health & everyday wellbeing | Intentionally general daily-care guidance; never fake chart-based organ/illness findings. |
| Saju | Other reflections | Focus/year/hour: personal choices and a reflective experiment, rather than another money reading. |
| Fortune | Money | Day-stem framing and focus: what value and manageable commitments could mean. |
| Fortune | Work | Month/hidden month/hour: practical activities and how to see whether they help. |
| Fortune | Business | Month/hour: bounded service/product trials and actual feedback. |
| Fortune | Obstacles | Focus/hidden month/month: specific ways effort can become harder and a question to reconsider. |
| Fortune | Budget habits | Focus/month/year: spending commitments and costs to review; distinct from business plans. |
| Fortune | Weekly action | Month/hour: a practical experiment and an evaluation; unknown hour stays open. |
| Compatibility | Attraction | Preserves the expanded reciprocal chart-based attraction; mirrored role cases avoid saying the same story twice. |
| Compatibility | Closeness | Both hidden-day/hour themes and seasonal context; common themes merged. |
| Compatibility | Communication | Both month/hour themes; specific ways to begin and hear a conversation. |
| Compatibility | Misunderstandings | Dyadic day-stem interaction and both hidden-month/hour themes; specific potential exchanges, not a verdict. |
| Compatibility | Repair | Both known hour/fallback themes and the dyadic agreement; accountability from both people. |
| Compatibility | Long-term care | Both year/hidden-hour themes; ongoing routines with shared responsibility. |

Positive/challenge trait lists remain selected from confirmed chart-role patterns. Animal symbols, pillar values, element counts, visual meters, and technical calculation details remain factual and unchanged. No made-up compatibility percentages, marriage/wealth outcomes or medical traits are introduced.

Annual entries and decade chapters have separate editorial purposes. Each period role now has its own watchpoint and action instead of repeating the natal focus's watchpoint in every year. Decade narratives retain natal echoes and branch/stem link context. Chapters beginning before 18 use age-appropriate learning themes. The six annual entries, ten cycles (when time is known), labels and calculated start offsets are retained.

The three date-election groups remain the existing actual almanac filter with known-branch exclusions and empty-state handling. Their explanatory labels are deliberately factual and may repeat. Missing time, solar-term uncertainty, method notes and consent are not treated as personalized predictions.

## Verification

Generate disposable cases:

```sh
PYTHONPATH=backend backend/.venv/bin/python backend/make_quality_fixtures.py > /tmp/saebok-quality-fixtures.json
node backend/test_section_quality.js /tmp/saebok-quality-fixtures.json
```

This produces 53 fictional cases, covering all ten actual Day Masters and all ten month roles. Both languages check every main section for content variation, nonempty complete prose, no unexpanded placeholders/raw derivation leakage, no repeated exact paragraphs under different headings, and immutable chart values. 120 declared-input checks target sections directly, including both partners. Actual annual/decade stories and ten role-specific watchpoints/actions/age-appropriate themes are checked; the general wellbeing exception is enforced explicitly. Equal relevant inputs remain deterministic.

Existing Saju, Saju-love, Flow, whole-chart, 200 bilingual compatibility renders, 20 bilingual wealth renders, and 38 backend checks pass. These checks support coverage and behavior; they do not establish flawless natural language or predictive validity.

A local review uses extracted current production result renderers. Every one of the 17 sections was opened in both languages: one-open accordion behavior passes. The review also checks unknown time and annual/decade/calendar rendering. DOM fingerprints show unchanged pillars, charts, animal symbols, calendars, technical details and methods. All six result-renderer configurations have no inspected desktop overflow or console errors. No CSS or accordion implementation changes were needed. This is result-renderer verification, not 53 complete UI form/video runs.

Review files and fixtures stay local under preview/. Email code, database/outbox work, preview controls and unrelated documentation changes remain outside this update. No paid services or office-service changes.

## Preventing partial checks on future edits

AGENTS.md now requires this complete section review for future wording changes. `.github/workflows/reading-quality.yml` automatically runs the section and existing narrative tests on relevant pushes/PRs. It uses a standard Linux runner only while the repository is public, with no artifact/cache uploads or paid AI calls. GitHub documents standard public-repository runners as free: https://docs.github.com/en/billing/concepts/product-billing/github-actions . If the repository becomes private, this job skips instead of drawing on paid usage. The checks catch structural repetition and missed inputs; a native-reader review is still needed to judge nuance and fluency.
