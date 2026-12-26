# Contributing to Open-Domain

Thanks for your interest in **Open-Domain**, the single-binary domain, DotDB, aftermarket, RDAP/WHOIS, DNS, email security, web recon, local HTTP console, wildcard dev-DNS, and native MCP toolkit written in **[Blood](https://blood-lang.org)**. It is zero-unsafe, MIT licensed, and 100% API-key-free for all core tools.

## Quick start

Requires **Blood 0.0.23+** (`blood --version`).

```sh
git clone https://github.com/kwkuh/open-domain.git
cd open-domain
blood pkg fetch --frozen
blood check
blood test
blood build -o ./opendomain
```

### Running the tests

```sh
blood test
```

All tests run 100% offline and deterministically via Blood typed effects (`http.Client.Stub` and `std.sys.MemFs`). Every new parser, protocol handler, or calibration rule should ship with offline unit tests in `src/opendomain_tests.blood`.

### Running the local console

```sh
./opendomain serve --port 4825 --web ./web
```

Open `http://127.0.0.1:4825` to test the Arterial Blood UI backed by the native Blood `/v1/*` JSON API.

## Project layout

| File | Responsibility |
|---|---|
| `src/main.blood` | CLI router, human formatting, wall-clock epoch calculation, and `--json` output |
| `src/types.blood` | `@derive(std.Json)` schemas for CLI, HTTP API, and MCP responses |
| `src/core.blood` | Pure zero-I/O primitives (PSL, RFC 3492 Punycode, CIDR, twist, hacks, SPF/DMARC, BIND zone validator) |
| `src/reserved.blood` | ICANN Specification 5 reserved-name detector (ICANN labels, `xx--`, 1/2-char gTLDs, 200+ countries) |
| `src/dotdb.blood` | Calibrated ~2,400-extension DotDB scanner (IANA + Mozilla PSL + wildcard/SERVFAIL canaries + RDAP) |
| `src/rdap.blood` | Cached IANA RDAP bootstrap, anti-trap WHOIS parser, EPP normalizer & 8-phase drop estimator |
| `src/aftermarket.blood` | Live Afternic/Sedo USD pricing + passive footprints across 15 marketplaces |
| `src/hosting.blood` | Hosting, CDN, origin masking, Team Cymru ASN via DoH, direct RIR RDAP, DNS & Email providers |
| `src/site.blood` | Live site status classifier (`active`, `parked`, `for-sale`, `inactive` + reason) |
| `src/dns.blood` | DoH client, concurrent propagation with `/24` & `/48` pool matching, diff, PTR, wildcard |
| `src/mail.blood` | MX, SPF (RFC 7208 10-lookup), DMARC, 10-selector DKIM, MTA-STS, TLS-RPT, BIMI, RBL |
| `src/web.blood` | Redirects, TTFB, security headers, crt.sh CT logs, Wayback CDX, IP/ASN, 360 audit |
| `src/serve.blood` | Native Blood HTTP server serving `web/` + `/v1/*` JSON API |
| `src/devdns.blood` | Pure-Blood stateless wildcard-IP UDP DNS server (`sslip.io` / `a-i.st`) |
| `src/watch.blood` | Local snapshot store & drift diffing |
| `src/exa.blood` | Optional Layer 2 Exa Web Intelligence (`EXA_API_KEY`) |
| `src/mcp.blood` | Native Blood `pkg/mcp` stdio server (22 tools) |
| `src/opendomain_tests.blood` | Deterministic offline test suite |

## Guidelines

1. Keep all core domain tools 100% open-source with zero required API keys.
2. Never add registrar registration/renewal price tables (stale pricing misleads users); aftermarket for-sale prices from live marketplace feeds are fine.
3. Never bypass bot walls or CAPTCHAs: bot-walled marketplaces must only be detected passively from DNS, redirects, and lander links.
4. Keep `blood check` and `blood test` green with zero `unsafe` blocks.
5. Add a `Signed-off-by` line to commits (`git commit -s`).

## Reporting bugs & security

Open a GitHub issue for bugs or calibration mismatches (include the exact domain/keyword and command output). For security issues, contact [security@open-domain.com](mailto:security@open-domain.com) privately (see [SECURITY.md](./SECURITY.md)).

---

Maintained by Kukuh Laksana ([@kwkuh](https://github.com/kwkuh)). Licensed MIT.
