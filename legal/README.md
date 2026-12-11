# Consent and privacy drafts — current status

Updated: 2026-12-11. English/Korean drafts are TERMS_en.md and TERMS_ko.md; live modal text is in `assets/terms-content.js`, with compatibility-specific notice text in `assets/compatibility-i18n.js`.

All three readings have an office backend. One combined required checkbox opens a localized scroll-gated notice; Agree becomes available at the bottom. Closing without agreement leaves it unchecked. Compatibility covers both people’s details and permission to provide them. No external AI is connected. Calculation inputs/results are processed in nf11 working memory, without intentional database/result storage or request-body logging; names remain browser-side. Current office HTTP testing is unencrypted: use fictional details. Agreement remains in page memory, not a persistent consent record.

The public backend is not connected. External hosting migration is deferred until the owner supplies the destination/domain. Before that launch, update the actual operator/contact, effective date, audience/age scope, processing location/processors, HTTPS routing, retention/deletion practices and any consent evidence requirements to match the implemented service. Current office notices must not silently authorize future storage, training, third-party transfer or a different deployment. This documentation update does not change operative terms or introduce a new processing arrangement.

These remain drafts; a checkbox does not guarantee protection from claims or waive non-waivable rights. Earlier separate-checkbox/no-backend prototype notes are superseded. See [deployment plan](../DEPLOYMENT.md) for public-launch gates. No paid legal service used.

Temporary HTTPS test is now authorized. The displayed combined notice adds Cloudflare TLS termination/traffic relay, connection metadata and ephemeral hashed rate counters; no birth/result persistence is introduced. Future external-server migration and final production/operator policy remain separate. Use fictional details during testing.
