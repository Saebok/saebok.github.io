# Saebok secure public HTTPS deployment plan

Updated: 2026-12-11. Status: public migration deferred by the owner; office testing continues. Public calculator is not connected.

## Confirmed state

GitHub Pages serves the bilingual static site over HTTPS. Three reading APIs run on nf11 in `/home/users/makeai/work/joey/saebok`. The current development process listens on loopback and the explicit office interface, port 8001. The office preview works independently of the development Mac. No domain or Cloudflare account is owned/configured for this project yet, as confirmed by the owner. No tunnel/proxy executable was found using the account's current PATH; no installation or public exposure was performed.

Keep the shared machine intact. All new application environments, binaries, configuration and runtime files must remain under the Saebok directory. Do not format, reboot, use sudo, change router/firewall forwarding, or restart unrelated services. Preserve the working LAN preview while building a separate public API listener.

## Future hosting decision — deferred

The owner will provide a different external-server/platform destination later and ask separately for migration. Do not assume Cloudflare, an office tunnel, a particular provider, or `saebok.io` is selected. A different real domain is acceptable. No migration, account creation, DNS change, domain purchase or public exposure is requested now.

The website may remain on GitHub Pages with a separate HTTPS API, or both frontend and backend may move to the future destination. Choose that architecture only after the destination and domain are known. Preserve bilingual URLs/assets where practical; plan redirects and origin configuration if addresses change. The current nf11 service stays available for office testing until the replacement is verified.

The earlier outbound Cloudflare Tunnel proposal is an optional alternative only, not the agreed deployment. Its provider-specific prerequisites apply only if selected later. References retained for that option: [Tunnel setup](https://developers.cloudflare.com/tunnel/get-started/), [Quick Tunnel limitations](https://developers.cloudflare.com/tunnel/get-started/quick-tunnels/).

## Work required before launch

1. Wait for the owner’s destination, authorized access method and domain details. Confirm resources, provider costs and domain ownership before implementation; obtain separate approval for any cost. Never request passwords in documentation. Keep provider account recovery with the owner.
2. Implement an API-only production service with a production-capable runtime in an isolated environment. Permit only health and the three POST calculation routes. Keep current validation and memory-only processing. Never serve backend source, `.git`, environment files or tunnel credentials.
3. Bind the new service to loopback. Restrict Host and CORS to the final API hostname and exact approved frontend origins (`https://saebok.github.io` if retained); do not use wildcard origins. CORS is a browser policy, not authentication or abuse protection. Reject unexpected content types and oversized bodies. Add bounded execution/concurrency, request timeouts, and request/IP rate limits; trust forwarded client information only from the configured trusted proxy path.
4. Set no-store, nosniff and appropriate referrer/security headers. Return generic public errors and a minimal health response without hostname/internal details. Do not log request bodies, birth details or results. Review provider-side logging and privacy disclosures where TLS terminates at a provider.
5. Store credentials outside Git with owner-only permissions. Use dedicated least-privilege service credentials; no tokens in HTML, URLs, shell history or public documentation. Establish account access, retention and operator contact before collecting public birth data.
6. Configure HTTPS termination and routing appropriate to the selected host, with an explicit API route and denied private paths. If a tunnel is chosen, keep the origin on loopback with a deny-all catch-all. Set up scoped restart/startup behavior for this app only, without changing other users' services. Test recovery after process failure before declaring always-on availability.
7. Replace the public fallback guard in both shared reading controllers (`assets/calculation.js` and `assets/compatibility.js`, confirm current filenames when implementing) with one shared explicit HTTPS API configuration. Keep localized fallback on outage. Never send public browsers to an office/private IP or HTTP API.
8. Test outside office Wi-Fi (phone mobile data): both languages, all three readings, consent, invalid dates, unknown/DST times, result video, privacy headers, wrong origins/hosts, rejected oversized requests, rate limits and outage fallback. Verify no birth details appear in logs or storage.
9. Enable public calculations only after these gates pass. Check office/public health separately and document recovery and credential rotation.

## Rollback

Restore the static public availability fallback first. Stop or roll back only the app’s verified public runtime/proxy/tunnel resources and its published hostname route, as applicable. Leave the LAN preview and all other office services running. No birth/result database exists to migrate or publish.

## Release boundary

This release publishes the tested visual/audio changes and this plan. It does not install a public runtime, configure DNS, start a tunnel, or claim that the production security controls above are already implemented. Public deployment needs a separate owner-requested migration, implementation and verification after the destination/domain choice. No migration has been performed.
