# Saebok secure public HTTPS deployment plan

Updated: 2026-12-11. Status: preparation only; public calculator is not connected.

## Confirmed state

GitHub Pages serves the bilingual static site over HTTPS. Three reading APIs run on nf11 in `/home/users/makeai/work/joey/saebok`. The current development process listens on loopback and the explicit office interface, port 8001. The office preview works independently of the development Mac. No domain or Cloudflare account is owned/configured for this project yet, as confirmed by the owner. No tunnel/proxy executable was found using the account's current PATH; no installation or public exposure was performed.

Keep the shared machine intact. All new application environments, binaries, configuration and runtime files must remain under the Saebok directory. Do not format, reboot, use sudo, change router/firewall forwarding, or restart unrelated services. Preserve the working LAN preview while building a separate public API listener.

## Intended architecture

Browser → GitHub Pages HTTPS interface → dedicated HTTPS API hostname → outbound Cloudflare Tunnel → production API on nf11 loopback only.

Publish only API routes, never the project directory or the current development HTTP server. Do not forward port 8001 from the router. The production listener must be separate from the existing LAN preview. Calculations remain on nf11; no paid AI or interpretation provider is needed.

A stable Cloudflare published hostname needs a domain managed through Cloudflare. Creating an account is separate from buying a domain; domain registration may cost money and requires explicit owner approval. Do not activate paid features, purchase a domain, or start a subscription. A temporary Quick Tunnel is a testing option, not the chosen production deployment: its hostname is temporary and it has no production uptime guarantee.

Official references: [Tunnel setup](https://developers.cloudflare.com/tunnel/get-started/), [Quick Tunnel limitations](https://developers.cloudflare.com/tunnel/get-started/quick-tunnels/).

## Work required before launch

1. Choose an owner-controlled hostname and account. Confirm the selected tunnel/account plan is free before activation; obtain separate approval for any cost. Keep provider account recovery with the owner.
2. Implement an API-only production service with a production-capable runtime in an isolated environment. Permit only health and the three POST calculation routes. Keep current validation and memory-only processing. Never serve backend source, `.git`, environment files or tunnel credentials.
3. Bind the new service to loopback. Restrict Host and CORS to the exact API hostname and `https://saebok.github.io`; do not use wildcard origins. CORS is a browser policy, not authentication or abuse protection. Reject unexpected content types and oversized bodies. Add bounded execution/concurrency, request timeouts, and request/IP rate limits; trust forwarded client information only from the local tunnel path.
4. Set no-store, nosniff and appropriate referrer/security headers. Return generic public errors and a minimal health response without hostname/internal details. Do not log request bodies, birth details or results. Review provider-side logging and privacy disclosures because TLS terminates at the provider.
5. Store credentials outside Git with owner-only permissions. Use a dedicated least-privilege tunnel credential; no tokens in HTML, URLs, shell history or public documentation. Establish account access, retention and operator contact before collecting public birth data.
6. Configure an outbound tunnel to the new loopback API, with an explicit hostname route and deny-all catch-all. Set up scoped restart/startup behavior for this app only; determine whether user services can persist without changing other users' services. Test recovery after process failure before declaring always-on availability.
7. Replace the public fallback guard in both shared reading controllers (`assets/calculation.js` and `assets/compatibility.js`, confirm current filenames when implementing) with one shared explicit HTTPS API configuration. Keep localized fallback on outage. Never send public browsers to an office/private IP or HTTP API.
8. Test outside office Wi-Fi (phone mobile data): both languages, all three readings, consent, invalid dates, unknown/DST times, result video, privacy headers, wrong origins/hosts, rejected oversized requests, rate limits and outage fallback. Verify no birth details appear in logs or storage.
9. Enable public calculations only after these gates pass. Check office/public health separately and document recovery and credential rotation.

## Rollback

Restore the static public availability fallback first. Stop only the app's verified public API/tunnel processes and remove its published hostname route. Leave the LAN preview and all other office services running. No birth/result database exists to migrate or publish.

## Release boundary

This release publishes the tested visual/audio changes and this plan. It does not install a public runtime, configure DNS, start a tunnel, or claim that the production security controls above are already implemented. Public deployment needs a follow-up implementation and verification after the account/hostname choice.
