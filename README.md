<div align="center">

<img src="docs/assets/open-domain-mark.svg" alt="Open-Domain" width="100%">

<br><br>

**The 108-tool open-source domain intelligence engine in one 3.7 MB native Blood binary: authoritative RDAP/WHOIS + EPP drop phases, global DNS & DNSSEC, email security, HTTP/CSP headers, hosting/ASN/BGP/subnets, takeover recon, aftermarket pricing, domain valuation, calibrated ~2,519-TLD DotDB, local Next.js 15 console, wildcard dev-DNS, and 24 native MCP tools.**

[Website &amp; Live Workbench](https://open-domain.com) · [Get Started](#get-started) · [All 108 Tools](#all-108-tools) · [Native MCP](#native-mcp-server-24-tools) · [SKILL.md](SKILL.md)

[![License: MIT](https://img.shields.io/badge/license-MIT-dc1f3a.svg)](./LICENSE)
[![Built in Blood](https://img.shields.io/badge/built%20in-Blood%200.0.23-090909.svg?labelColor=dc1f3a)](https://blood-lang.org)
[![Tools: 108](https://img.shields.io/badge/tools-108%20(105%20zero--key)-111010.svg?labelColor=e5162c)](#all-108-tools)
[![MCP Ready](https://img.shields.io/badge/MCP-24%20native%20tools-111010.svg?labelColor=3a3530)](#native-mcp-server-24-tools)

</div>

---

## Why Open-Domain?

Developers, SREs, security teams, domainers, and AI agents today stitch together **$500+/mo of fragmented SaaS tools** (WhoisXML, MXToolbox, dmarcian, Hardenize, SecurityTrails, SpamZilla, DNSChecker, DotDB, ViewDNS, Web-Check, WhoIsHostingThis, sslip.io) and **a dozen separate CLIs** (`whois`, `dig`, `doggo`, `dnstwist`, `checkdmarc`, `subfinder`, `named-checkzone`, subnet calculators, IOC defangers).

**Open-Domain** unifies **108 real domain, DNS, email, web security, hosting/BGP, recon, aftermarket, valuation, and parser tools** into one zero-unsafe native executable written in **[Blood](https://github.com/anomalyco/blood)** (`v0.0.23`):

- **105 Standalone Zero-API-Key Tools (Layer 1):** Every core registration, DNS, email, HTTP security, BGP/subnet, takeover recon, aftermarket, valuation, cross-TLD DotDB, parser, local server, and drift-monitor tool runs directly against open internet protocols (IANA RDAP, port-43 WHOIS, DoH, Team Cymru ASN, direct RIR RDAP, crt.sh, Wayback CDX, Afternic/Sedo public endpoints) with **zero required API keys**.
- **360-Degree Security & Infrastructure Audits (`audit`, `web`, `mail`, `hosting`, `takeover`, `csp`):** Full `A+` to `F` domain scorecards combining authoritative RDAP lifecycle, DNSSEC chain validation, recursive RFC 7208 10-lookup SPF trees, 14-selector DKIM, MTA-STS HTTPS policy, BIMI, DANE/TLSA, RBL blacklists, 6 HTTP security headers, CSP directive analysis, `.well-known` endpoint probing, and dangling CNAME subdomain takeover detection.
- **Full Networking, BGP & Subnet Arsenal (`hosting`, `ip`, `asn`, `bgp`, `ip-rdap`, `cidr`, `cidr-split`, `cidr-contains`, `ip-range`, `ipv6-expand`):** CNAME/header CDN origin-masking detection, Team Cymru ASN over DoH, direct ARIN/RIPE/APNIC/LACNIC/AFRINIC IP RDAP, IPv4 CIDR splitting/membership, and full IPv6 nibble expansion + `ip6.arpa`.
- **Calibrated ~2,519-Extension Cross-TLD & Aftermarket Engine (`dotdb`, `aftermarket`, `appraise`, `pronounce`, `reserved`):** Full IANA TLD list (including Unicode `xn--`) + Mozilla Public Suffix List second-level suffixes with wildcard IP fingerprint canaries, dual-provider SERVFAIL confirmation, ICANN Spec 5 reserved rules, targeted RDAP no-NS checks, domain hacks, live Afternic/Sedo USD prices, and phonetic CVCV quality scoring.
- **Full Next.js 15 Arterial Blood Visual Console (`opendomain serve`):** Native Blood HTTP server serving the full interactive Next.js 15 + React 19 + Tailwind v4 + Framer Motion web workbench + `/v1/*` JSON API (`/v1/catalog`, `/v1/run`, `/v1/audit`, `/v1/dotdb`, `/v1/rdap`, `/v1/mail`, `/v1/web`, `/v1/hosting`, `/v1/aftermarket`, `/v1/prop`, etc.) directly from the compiled binary.
- **Native 24-Tool MCP Server (`opendomain mcp`):** Built on Blood's first-party `pkg/mcp` over stdio with zero Node.js or Python startup tax, including `domain_tool_catalog` and `domain_tool_run` so AI agents can discover and run all 108 tools natively, plus a drop-in [`SKILL.md`](SKILL.md).
- **Optional Layer 2 Web Intelligence (Default Search Provider: [Exa](https://exa.ai)):** Core tools never require an API key. When `EXA_API_KEY` is set, Open-Domain unlocks live company/news profiles (`intel`), dated historical mentions (`history`), end-user buyer discovery (`buyers`), and the 24th MCP tool (`domain_intel_exa`).
- **Typed Effects & Deterministic Offline CI (`blood test`):** Every network call flows through `http.Client` and local storage through `std.sys.Fs`, so **18/18 offline tests** pass via `http.Client.Stub` and `std.sys.MemFs`.

---

## Verified Performance & Live Measurements (Apple Silicon, Native Binary)

Measured directly on the compiled `./opendomain` v0.3.0 release binary (`blood 0.0.23`, zero external runtime):

| Metric / Command | Measured Result | Notes |
|---|---:|---|
| **Single native binary size** | **3.7 MB** | All 108 tools + HTTP console server + UDP `dev-dns` + 24-tool native MCP server |
| **`./opendomain catalog --json`** | **108 tools / 10 categories** | 105 zero-API-key tools + 3 optional Exa Layer 2 tools |
| **`./opendomain audit exa.ai`** | **360 A+..F audit** | RDAP + DNS/DNSSEC + Mail (`A+ 95/100`) + Web (`HTTP 200`, `83/100` headers, `llms.txt`) |
| **`./opendomain spf-tree exa.ai`** | **6 / 10 recursive lookups** | Expands all 4 nested SPF `include:` trees (Google, Resend, Salesforce, HubSpot) |
| **`./opendomain dns-all blood-lang.org`** | **8 records across 10 types** | Concurrent DoH including `TYPE65 HTTPS` (`alpn=h3,h2`, ECH keys) in ~0.7 to 1.1s |
| **`./opendomain csp github.com`** | **15 CSP directives graded** | Parses live directives and flags `'unsafe-inline'` (`Grade B, 80/100`) |
| **`./opendomain well-known github.com`** | **4 / 8 live endpoints** | Concurrent probe of `security.txt`, `assetlinks.json`, `apple-app-site-association`, `/llms.txt` |
| **`./opendomain appraise wafa.st`** | **Grade A (90/100)** | Instant offline phonetic/CVCV + TLD weight + Spec 5 quality scoring |
| **`./opendomain dotdb santai --all`** | **89 taken / 2,519 TLDs** | Full IANA + PSL scan, +2 RDAP no-NS catches, `[taken] sant.ai` hack |
| **`./opendomain aftermarket wafast.com`** | **`$599` Buy Now (`$300` min)** | Live Afternic `__NEXT_DATA__` extraction |
| **Cold offline CLI latency** | **~5 ms** | Fresh native process startup + execution (`appraise`, `cidr-split`, `ipv6-expand`, `defang`) |
| **Deterministic offline suite (`blood test`)** | **18 / 18 passed** | 0 failed, 0 skipped, 0 live network calls |

---

## Get Started

Install [Blood](https://github.com/anomalyco/blood#get-started) (`v0.0.23`), then build Open-Domain from source:

```sh
git clone https://github.com/kwkuh/open-domain.git
cd open-domain
blood pkg fetch --frozen
blood test
blood build -o ./opendomain
./opendomain catalog
./opendomain audit exa.ai
./opendomain serve --port 4825 --web ./web/out
```

To build or run the Next.js 15 visual frontend locally:

```sh
cd web
bun install
bun run build
cd ..
./opendomain serve --port 4825 --web ./web/out
```

Every CLI command supports **`--json`** for clean scripting and agent pipelines.

---

## All 108 Tools

Run `./opendomain catalog` or `GET /v1/catalog` to inspect the full machine-readable catalog at any time.

### 1. Registration, RDAP, WHOIS & Lifecycle (12 Tools)
`rdap`, `whois`, `check`, `phase`, `drop`, `age`, `registrar`, `epp`, `reserved` (ICANN Spec 5), `tld`, `tld-list`, `rdap-raw`

### 2. Aftermarket, Valuation & Cross-TLD Naming (14 Tools)
`dotdb` (~2,519 IANA + PSL TLDs), `aftermarket`, `afternic`, `sedo`, `lander`, `parking`, `appraise`, `hack`, `brand`, `combos`, `synonyms`, `pronounce`, `short-scan`, `drop-score`

### 3. DNS Records, Propagation, DNSSEC & Zones (16 Tools)
`dns`, `dns-all`, `prop` (6-resolver `/24` & `/48` pool aware), `diff`, `dnssec`, `soa`, `caa`, `cname-chain`, `srv`, `https-rr` (TYPE65/64 HTTP/3 & ECH), `wildcard`, `ttl`, `ns-health`, `zone`, `zone-gen`, `doh-bench`

### 4. Email Security, Auth & Deliverability (14 Tools)
`mail`, `mx`, `spf`, `spf-gen`, `spf-tree` (recursive 10-lookup expansion), `dmarc`, `dmarc-gen`, `dkim` (14 selectors), `mta-sts` (DNS + live HTTPS policy), `tls-rpt`, `bimi`, `dane` (TLSA), `rbl`, `disposable`

### 5. Web, HTTP Security, Site Status & Crawlers (14 Tools)
`audit` (360 scorecard), `web`, `site`, `headers`, `csp`, `cors`, `redirects`, `robots` (AI crawler rules), `sitemap`, `llms`, `security-txt`, `well-known` (8 concurrent probes), `meta`, `tech`

### 6. Hosting, IP, ASN, BGP & Subnet Networking (12 Tools)
`hosting`, `ip`, `ptr`, `asn`, `bgp`, `cdn`, `ip-rdap` (direct ARIN/RIPE/APNIC/LACNIC/AFRINIC), `cidr`, `cidr-split`, `cidr-contains`, `ip-range`, `ipv6-expand`

### 7. Recon, Attack Surface & Brand Protection (10 Tools)
`subs` (`crt.sh`), `ct-certs`, `sub-probe` (48-host concurrent DoH), `takeover` (dangling CNAME cloud detector), `archive`, `wayback-urls`, `twist`, `homoglyphs` (IDN Cyrillic/Latin `xn--` spoofs), `brand-watch`, `cookies`

### 8. Offline Parsers, Encoders & SOC Hygiene (8 Tools)
`psl`, `punycode`, `url-parse`, `extract`, `extract-ips`, `extract-emails`, `normalize`, `defang`

### 9. DevOps, Local Servers & Monitoring (5 Tools)
`serve` (Blood HTTP server + Next.js 15 console + `/v1/*`), `dev-dns` (stateless wildcard-IP UDP DNS), `watch` (local drift snapshots), `mcp` (24 native stdio MCP tools), `catalog`

### 10. Optional Layer 2: Exa Web Intelligence (3 Tools, `EXA_API_KEY`)
`intel` (company/news profile), `history` (dated historical mentions), `buyers` (end-user buyer discovery)

---

## Paid SaaS Subscriptions Replaced ($500+/mo to $0)

| Paid SaaS / Tool Category | Typical Cost | Open-Domain Commands | Open Protocol / Engine |
|---|---:|---|---|
| WhoisXML / DomainIQ / WHOIS APIs | $30 to $2,999/mo | `rdap`, `whois`, `phase`, `drop`, `epp`, `reserved` | Cached IANA RDAP + anti-trap port-43 WHOIS + ICANN Spec 5 |
| MXToolbox / dmarcian / EasyDMARC | $50 to $129/mo | `mail`, `spf-tree`, `dmarc`, `dkim`, `mta-sts`, `bimi`, `dane`, `rbl` | DoH TXT + recursive RFC 7208 SPF + 14 selectors + DNSBLs |
| Hardenize / SecurityHeaders / Web-Check | $100+/mo | `audit`, `web`, `csp`, `headers`, `cors`, `well-known`, `cookies` | Native Blood HTTPS + CSP/CORS/cookie/header grading |
| SecurityTrails / Subfinder / SpamZilla | $37/mo to $11k/yr | `subs`, `sub-probe`, `takeover`, `archive`, `homoglyphs`, `twist` | crt.sh CT logs + 48-host DoH + dangling CNAME + Wayback CDX |
| DNSChecker / WhatsMyDNS / DNSPerf | $19 to $99/mo | `dns-all`, `prop`, `diff`, `dnssec`, `https-rr`, `zone-gen`, `doh-bench` | Concurrent 6-resolver DoH with `/24` & `/48` pool matching |
| DotDB / EstiBot / Aftermarket Trackers | $13 to $100/mo | `dotdb`, `aftermarket`, `afternic`, `sedo`, `appraise`, `pronounce` | ~2,519 IANA+PSL TLDs + live Afternic/Sedo API + CVCV scorer |
| WhoIsHostingThis / IPInfo / BGP Tools | Usage quotas | `hosting`, `ip`, `asn`, `bgp`, `ip-rdap`, `cidr-split`, `ipv6-expand` | CNAME + Headers + Team Cymru DoH ASN + direct RIR IP RDAP |
| ViewDNS Monitor / CyberChef / sslip.io | $49+/mo | `watch`, `defang`, `extract-ips`, `extract-emails`, `dev-dns`, `serve` | Local drift snapshots + SOC IOC hygiene + Blood UDP wildcard DNS |

---

## Native MCP Server (24 Tools)

Open-Domain ships with a native stdio MCP server powered by Blood's first-party `pkg/mcp`. Add it to **OpenCode**, **Claude Code**, **Cursor**, or **Antigravity**:

```json
{
  "mcpServers": {
    "open-domain": {
      "command": "/path/to/opendomain",
      "args": ["mcp"],
      "env": {
        "EXA_API_KEY": ""
      }
    }
  }
}
```

All **23 core MCP tools** (including `domain_tool_catalog` and `domain_tool_run`, which unlock all 108 tools directly) work immediately with **zero API key**. Setting `EXA_API_KEY` enables the 24th tool (`domain_intel_exa`).

---

## Project Structure

```text
open-domain/
├── package.blood                 # Blood manifest (v0.3.0; deps: http, mcp; explicit capability grants)
├── package.lock                  # Reproducible dependency lockfile
├── SKILL.md                      # Drop-in agent skill (108 tools + 24 MCP tools)
├── src/
│   ├── main.blood                # CLI router, wall clock, universal 108-tool dispatch & --json output
│   ├── tools_ext.blood           # Complete 108-tool catalog + specialized offline & live network tools
│   ├── types.blood               # @derive(std.Json) structured output schemas
│   ├── core.blood                # Pure zero-I/O primitives (PSL, RFC 3492 Punycode, CIDR, twist, hacks, SPF/DMARC, zone)
│   ├── reserved.blood            # ICANN Specification 5 reserved-name detector
│   ├── dotdb.blood               # Calibrated ~2,519-extension DotDB scanner (IANA + PSL + canaries + RDAP)
│   ├── rdap.blood                # Cached IANA RDAP bootstrap, anti-trap WHOIS, EPP normalizer & 8-phase drop estimator
│   ├── aftermarket.blood         # Live Afternic/Sedo USD pricing + 15-marketplace passive footprint detector
│   ├── hosting.blood             # Hosting/CDN/origin masking + Team Cymru DoH ASN + direct RIR RDAP + DNS/Mail providers
│   ├── site.blood                # Site status classifier (active / parked / for-sale / inactive + why)
│   ├── dns.blood                 # DoH client, concurrent /24-aware propagation, resolver diff, PTR, wildcard
│   ├── mail.blood                # MX, SPF 10-lookup, DMARC, DKIM, MTA-STS, TLS-RPT, BIMI, RBL
│   ├── web.blood                 # Redirects, TTFB, security headers, crt.sh, Wayback CDX, IP/ASN, 360 audit
│   ├── serve.blood               # Native Blood HTTP server serving web/out + /v1/* JSON API (incl. /v1/catalog & /v1/run)
│   ├── devdns.blood              # Pure-Blood stateless wildcard-IP DNS wire codec + UDP server
│   ├── watch.blood               # Local snapshot store & drift diffing (std.sys.Fs / MemFs)
│   ├── exa.blood                 # Optional Layer 2 Exa Web Intelligence provider
│   ├── mcp.blood                 # Native Blood pkg/mcp stdio server (24 tools)
│   └── opendomain_tests.blood    # Deterministic offline test suite (18/18 passing)
└── web/                          # Next.js 15 + React 19 + Tailwind v4 + Framer Motion Arterial Blood console (open-domain.com)
```

---

## Sponsors & Web Search

Open-Domain's default optional web intelligence provider is **[Exa](https://exa.ai/oss)**, integrated natively into Layer 2 (`intel`, `history`, `buyers`, and `domain_intel_exa` MCP tool) while keeping 105 standalone tools (Registration, DNS, Email Security, Web/CSP, Hosting/BGP/Subnets, Recon/Takeover, Aftermarket, Valuation, Cross-TLD DotDB, Parsers, HTTP Console, and Dev-DNS) 100% open-source and API-key-free forever.

---

## License

MIT License. Built by [Kukuh Laksana](https://github.com/kwkuh).
