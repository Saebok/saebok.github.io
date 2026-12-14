# Saebok project instructions

- Do not use paid services, paid generation, upgrades, subscriptions, or credit-consuming generation without explicit user approval of the exact cost/allowance consumption beforehand. Uncertain cost requires asking first.
- Local code, existing downloaded assets, tests, and authorized GitHub pushes are allowed. Do not generate replacement video/audio automatically.
- Header/footer identities are original image-only logos. Preserve responsive Korean and English layouts and approved taglines.

## Reading wording changes

- Review all 17 main sections across Saju, Fortune and Compatibility in BOTH English and Korean; do not use whole-report inequality as evidence that each section is personalized.
- Before publishing narrative changes, run `backend/.venv/bin/python backend/make_quality_fixtures.py > /tmp/saebok-quality-fixtures.json` then `node backend/test_section_quality.js /tmp/saebok-quality-fixtures.json`, plus relevant existing narrative tests. Run the generator with the available Python environment if the local venv is elsewhere.
- Check paragraph reuse across headings, declared section inputs, unknown/partial charts, reciprocal partner participation, annual/decade themes, factual calendar output and retained charts/layout. Read rendered examples in both languages; numeric diversity alone is not a fluency check.
- Keep general wellbeing and calculation/method notes honest and general. Do not invent diagnosis, chart strength/useful-god assessments, compatibility percentages, outcomes or timestamp-based random variation to inflate uniqueness.
- Record coverage and limitations in SECTION_REVIEW.md. Keep email work on hold until the owner explicitly resumes it.
