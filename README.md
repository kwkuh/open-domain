<div align="center">

<img src="docs/assets/open-domain-mark.svg" alt="Open-Domain" width="100%">

<br><br>

**Calibrated ~2,500-extension DotDB, live Afternic/Sedo aftermarket pricing, hosting/CDN/ASN, site status, RDAP/WHOIS + EPP drop phases, DoH DNS, email security, web recon, local HTTP console, wildcard dev-DNS, and 22 native MCP tools in one 3.4 MB Blood binary.**

[Website &amp; Live Playground](https://open-domain.com) · [Get Started](#get-started) · [All 38+ Tools](#all-38-tools) · [Native MCP](#native-mcp-server) · [SKILL.md](SKILL.md)

[![License: MIT](https://img.shields.io/badge/license-MIT-dc1f3a.svg)](./LICENSE)
[![Built in Blood](https://img.shields.io/badge/built%20in-Blood%200.0.23-090909.svg?labelColor=dc1f3a)](https://blood-lang.org)
[![MCP Ready](https://img.shields.io/badge/MCP-22%20native%20tools-111010.svg?labelColor=3a3530)](#native-mcp-server)

</div>

---

## Why Open-Domain?

Developers, sysadmins, domainers, and AI agents today duct-tape **6+ paid SaaS subscriptions ($500+/mo)** and **half a dozen separate CLI binaries** (`whois`, `dig`, `doggo`, `dnstwist`, `checkdmarc`, `sslip.io`, `web-check`, DotDB, aftermarket checkers) just to inspect, audit, and monitor domains.

**Open-Domain** unifies all of them into a single, zero-unsafe native executable written in **[Blood](https://github.com/anomalyco/blood)**:

- **Calibrated ~2,500-Extension DotDB Engine (Zero API Key):** Auto-fetches and caches the full IANA TLD list (including Unicode `xn--` TLDs) plus Mozilla Public Suffix List ICANN second-level suffixes (`co.uk`, `co.id`, `my.id`, `com.br`, `pp.ua`, etc.), scans concurrently via batched DoH (`http.Client.execute_all` + keep-alive `http.Client.Reactor`), and eliminates false positives with **6 calibrated rules**:
  1. **ICANN Specification 5 Reserved Rules (`reserved`):** Flags ICANN/IANA operational labels, tagged `xx--` labels, 1/2-char gTLDs, and 200+ country/ISO alpha-3 names in new gTLDs instead of falsely reporting them as available.
  2. **Dual-Provider SERVFAIL Confirmation + Broken-Zone Canaries:** Re-confirms SERVFAIL across Cloudflare & Google and probes per-TLD random canaries so broken suffix zones (`gov.as`, `mil.st`) are never counted as taken.
  3. **NODATA -> A Record + Wildcard IP Fingerprint Canaries:** Fingerprints wildcard TLDs (`.ph`, `.ws`, `.vg`) against a random canary so only domains resolving to a different IP count as taken.
  4. **Targeted RDAP Phase 2 Confirmation:** Confirms open/ambiguous priority & second-level extensions directly against authoritative IANA RDAP (with strict exact `ldhName` validation) to catch registered domains with no nameservers set, without blasting RDAP across all 2,500 TLDs.
  5. **Automatic Domain Hacks:** Matches every IANA TLD suffix against your keyword (`santai` -> `sant.ai`, `wafast` -> `wafa.st`).
  6. **Anti-Trap WHOIS Parser:** Strips echoed `Domain Name:` lines (like `whois.nic.ly`) and verifies registration evidence before applying not-found patterns.
- **Aftermarket, Hosting & Site Status (Zero API Key):** Live USD pricing from **Afternic** (covers GoDaddy & Dan.com) and **Sedo**, passive NS/redirect/lander footprints across 15 marketplaces (never bypassing bot walls), `active`/`parked`/`for-sale`/`inactive` site classification, and Hosting/CDN/origin masking via CNAME, HTTP headers, Team Cymru ASN over DoH, and direct RIR RDAP (ARIN/RIPE/APNIC/LACNIC/AFRINIC).
- **Local Blood HTTP Server (`opendomain serve`):** Built-in native HTTP server serving the Arterial Blood web console plus `/v1/*` JSON endpoints locally with zero CORS restrictions.
- **Native 22-Tool MCP Server (`opendomain mcp`):** Built on Blood's first-party `pkg/mcp` with zero Node.js or Python startup tax, plus a drop-in [`SKILL.md`](SKILL.md).
- **Optional Layer 2 Web Intelligence (Default Search Provider: [Exa](https://exa.ai)):** Core tools never require an API key. When `EXA_API_KEY` is set, Open-Domain unlocks live company/news profiles (`intel`), dated historical snapshots (`history`), end-user buyer discovery (`buyers`), and `domain_intel_exa` in MCP.
- **Typed Effects & Deterministic Offline Tests:** Every network call flows through `http.Client` and local storage flows through `std.sys.Fs`, so `blood test` runs **17/17 offline** via `http.Client.Stub` and `std.sys.MemFs`.

---

## Verified Real Calibration & Performance (Apple Silicon, Native Binary)

Measured directly on the compiled `./opendomain` release binary (`blood 0.0.23`, zero external runtime):

| Metric / Command | Measured Result | Notes |
|---|---:|---|
| **Single native binary size** | **3.4 MB** | CLI + ~2,500-TLD DotDB + Aftermarket + Hosting + Site + RDAP/WHOIS + DNS + Mail + Web + HTTP Server + UDP `dev-dns` + 22-tool MCP |
| **`./opendomain dotdb santai --all`** | **89 taken / 2,519 checked** | Full IANA + PSL scan, 2 RDAP-confirmed (no NS), plus `[taken] sant.ai` hack |
| **`./opendomain dotdb wafa --all`** | **111 taken / 2,519 checked** | Full IANA + PSL scan, 3 RDAP-confirmed, catches `wafa.st`, `wafa.net.st`, `wafa.my.id`, etc. |
| **`./opendomain aftermarket wafast.com`** | **`$599` Buy Now (`$300` min)** | Live Afternic `__NEXT_DATA__` extraction |
| **`./opendomain reserved indonesia.shop`** | **`true` (ICANN Spec 5 §6)** | Instant offline country-name reservation check |
| **Cold offline CLI latency (`psl`, `punycode`, `cidr`, `reserved`)** | **4.5 to 5.8 ms** | Fresh native process startup + execution |
| **Offline unit & effect-stub suite (`blood test`)** | **17/17 passed** | 0 failed, 0 skipped, 0 live network calls |

---

## Sample Real Output

```text
$ ./opendomain dotdb santai --all
DOTDB       keyword=santai  mode=all  checked=2519  elapsed=62697ms
SUMMARY     taken=89  available=2414  reserved=0  unknown=16  rdap_confirmed=2
TAKEN (89):
  santai.com, santai.net, santai.org, santai.io, santai.ai, santai.id, santai.co, santai.app, ...
  santai.xn--czr694b, santai.com.au, santai.com.br, santai.com.cn, santai.biz.id, santai.my.id,
  santai.web.id, santai.co.jp, santai.com.sg, santai.co.uk, santai.pp.ua
DOMAIN HACKS (1):
  [taken] sant.ai  (NS delegation)
```

```text
$ ./opendomain rdap wafa.st
DOMAIN      wafa.st
STATUS      registered (available: false, reserved: false, source: whois)
PHASE       Active -- Registered and locked against transfer.
REGISTRAR   Dynadot
CREATED     2026-03-11 (age: 290d)
UPDATED     2026-03-25
EXPIRES     2027-03-11 (remaining: 75d)
DNSSEC      unsigned
NAMESERVERS ganz.ns.cloudflare.com, rosalie.ns.cloudflare.com
EPP         client transfer prohibited
```

```text
$ ./opendomain aftermarket wafast.com
AFTERMARKET wafast.com  |  for_sale=true  cheapest=$599
  [Afternic] $599 (buy now) min $300  --  afternic data
    https://www.afternic.com/domain/wafast.com
```

```text
$ ./opendomain mail exa.ai
MAIL AUDIT  exa.ai  |  GRADE A+ (95/100)
MX          1 aspmx.l.google.com., 10 aspmx2.googlemail.com., 10 aspmx3.googlemail.com., 5 alt1.aspmx.l.google.com., 5 alt2.aspmx.l.google.com.
DISPOSABLE  false
SPF         present=true valid=true lookups=4/10 policy=~all (softfail)
            v=spf1 include:_spf.google.com include:resend.com include:_spf.salesforce.com include:242623137.spf07.hubspotemail.net ~all
DMARC       present=true valid=true policy=reject pct=100%
            v=DMARC1; p=reject; rua=mailto:dmarc@exa.ai;ruf=mailto:dmarc@exa.ai;fo=1;
DKIM        found: google(rsa), s1(rsa), s2(rsa), resend(rsa)
EXTRAS      MTA-STS=true  TLS-RPT=true  BIMI=false
RBL         clean (0 listed)
```

---

## Get Started

Install [Blood](https://github.com/anomalyco/blood#get-started) (`v0.0.23`), then build Open-Domain from source:

```sh
git clone https://github.com/kwkuh/open-domain.git
cd open-domain
blood pkg fetch --frozen
blood test
blood build -o ./opendomain
./opendomain dotdb santai --all
./opendomain serve --port 4825
```

Every CLI command supports **`--json`** for clean scripting and agent pipelines.

---

## All 38+ Tools

### 1. Calibrated DotDB, Aftermarket & Registration (Zero API Key)
| Command | What It Does | Replaces |
|---|---|---|
| `opendomain dotdb <word> [--all\|--fast\|--tlds]` | Scans ~2,519 IANA + Mozilla PSL extensions + domain hacks with canary wildcards, Spec 5 reserved, and targeted RDAP confirmation | DotDB (\$13–\$100/mo) |
| `opendomain aftermarket <domain>` / `market` | Live USD prices from Afternic (GoDaddy/Dan) & Sedo + passive footprints across 15 marketplaces + lander price guard | Manual marketplace lookups |
| `opendomain rdap <domain>` / `whois` | Cached IANA RDAP bootstrap + anti-trap WHOIS fallback, normalized EPP codes, 8-phase lifecycle & drop window | `whois`, WhoisXML, DomainIQ |
| `opendomain phase <domain>` / `status` | 8-phase lifecycle (`Available`, `Active`, `Expiring soon`, `Expired`, `Redemption`, `Pending delete`, `Hold`, `Reserved`) + ICANN gTLD drop dates | Drop-catch monitors |
| `opendomain site <domain>` | Classifies registered domains into `active`, `parked`, `for-sale`, or `inactive` with plain-English reason | Site status checkers |
| `opendomain hosting <domain>` | Hosting provider, CDN/proxy & origin masking, Team Cymru ASN via DoH, direct RIR RDAP, DNS & Email providers | WhoIsHostingThis, ASN lookups |
| `opendomain reserved <domain>` | Offline ICANN Specification 5 reserved-name rule checker (ICANN labels, `xx--`, 1/2-char gTLDs, 200+ countries/ISO-3) | Registry rule lookups |
| `opendomain check <d1> [d2 ...]` | Bulk availability & Spec 5 reservation checker | InstantDomainSearch, Domainr |
| `opendomain tld <tld>` | Registry operator, RDAP/WHOIS hosts, IDN/DNSSEC support, redemption & drop windows | IANA manual lookup |

### 2. DNS & Networking Diagnostics (Zero API Key)
| Command | What It Does | Replaces |
|---|---|---|
| `opendomain dns <domain> [TYPE] [--resolver]` | DoH client (Cloudflare, Google, Quad9, AdGuard, AliDNS, DNS.SB) with DNSSEC AD flag | `dig`, `nslookup`, `doggo` |
| `opendomain prop <domain> [TYPE]` | Concurrent 6-resolver global propagation with `/24` IPv4 & `/48` IPv6 load-balancer pool matching | DNSChecker, WhatsMyDNS |
| `opendomain diff <domain> [resA] [resB]` | Diff A/AAAA/CNAME/MX/NS/TXT/CAA records between two resolvers | Manual migration checks |
| `opendomain ip <ip-or-domain>` / `ptr` / `asn` | IPv4 resolution, reverse PTR, Team Cymru ASN/Org/Country & BGP prefix | ViewDNS, `asn` |
| `opendomain zone <file.zone>` | BIND zone file syntax & RFC 1034 apex CNAME validator | `named-checkzone` |

### 3. Email & Deliverability Security (Zero API Key)
| Command | What It Does | Replaces |
|---|---|---|
| `opendomain mail <domain> [--selector]` | Full email scorecard (A+ to F): MX, SPF, DMARC, 10-selector DKIM, MTA-STS, TLS-RPT, BIMI, disposable, RBL | MXToolbox (\$129/mo), Hardenize |
| `opendomain spf <domain\|record>` / `--generate` | RFC 7208 10-DNS-lookup counter, validator, and SPF generator | `checkdmarc`, dmarcian |
| `opendomain dmarc <domain\|record>` / `--generate` | DMARC policy/pct/RUA/RUF parser and generator | dmarcian (\$50/mo) |
| `opendomain rbl <domain-or-ip>` | Check Spamhaus DBL/ZEN, SURBL, URIBL, SpamCop, Barracuda, SORBS, UCEPROTECT | MXToolbox Blacklist |

### 4. Web Security, Recon & Expired Domain Audits (Zero API Key)
| Command | What It Does | Replaces |
|---|---|---|
| `opendomain audit <domain>` | Full 360-degree A+..F domain scorecard combining RDAP, DNS, DNSSEC, Mail, and Web | Hardenize (\$100/mo), Web-Check |
| `opendomain web <domain>` | Redirect chain, TTFB, 6 security headers, parked/for-sale/live detector, tech stack, `robots.txt`/`sitemap.xml`/`llms.txt`/`security.txt` | Web-Check, HTTP header tools |
| `opendomain subs <domain> [--limit]` | Passive subdomain discovery via Certificate Transparency (`crt.sh`) | SecurityTrails, `subfinder` |
| `opendomain archive <domain>` | Wayback Machine CDX snapshot timeline & spam-keyword risk scoring | SpamZilla (\$37/mo) |
| `opendomain twist <domain> [--limit] [--check]` | Native typosquatting, homoglyph, omission, transposition, and TLD-swap permutator with optional live registration check | `dnstwist` |

### 5. Local Console, Offline Utilities, Drift Watch & Dev-DNS (Zero API Key)
| Command | What It Does | Replaces |
|---|---|---|
| `opendomain serve [--port 4825] [--web ./web]` | Native Blood HTTP server serving the Arterial Blood console + `/v1/*` JSON API locally | Local multi-service dashboards |
| `opendomain psl <domain>` | Public Suffix List (`eTLD+1`) splitter with multi-part ccTLD support | Online PSL parsers |
| `opendomain punycode <domain>` / `idn` | Pure-Blood RFC 3492 Unicode <-> ASCII (`xn--`) IDN converter | Online Punycode tools |
| `opendomain cidr <ip/prefix>` | IPv4 CIDR network, broadcast, netmask, wildcard, host range, and RFC scope calculator | Online subnet calculators |
| `opendomain hack <word>` | Domain hack generator matching 80+ real TLDs | Domainr hacks |
| `opendomain brand <idea> [--check]` | Brandable domain candidate generator with optional live availability check | LeanDomainSearch |
| `opendomain extract <text> [--apex]` | Extract, normalize, and deduplicate domains from messy text/logs | Ad-hoc regex scripts |
| `opendomain watch <domain> [--store]` | Save local JSON snapshots and detect registrar, expiry, A, NS, and MX drift | ViewDNS Monitor (\$49/mo) |
| `opendomain dev-dns [--port 5353] [--suffix]` | Pure-Blood stateless wildcard-IP UDP DNS server (`203.0.113.10.a-i.st` -> `203.0.113.10`) | `sslip.io`, `nip.io` |

### 6. Optional Layer 2: Exa Web Intelligence (`EXA_API_KEY`)
| Command | What It Does |
|---|---|
| `opendomain intel <domain>` | Live company profile, product context, and web mentions via Exa Search + Contents |
| `opendomain history <domain> --before <date>` | Dated historical web mentions via Exa |
| `opendomain buyers <domain>` | Discover relevant companies and startups as potential end-user buyers via Exa |

---

## Native MCP Server (22 Tools)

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

All 21 core MCP tools work immediately without any API key; setting `EXA_API_KEY` enables `domain_intel_exa`.

---

## Project Structure

```text
open-domain/
├── package.blood                 # Blood manifest (deps: http, mcp; explicit capability grants)
├── package.lock                  # Reproducible dependency lockfile
├── SKILL.md                      # Drop-in agent skill
├── src/
│   ├── main.blood                # CLI router, wall clock, human formatting, and --json output
│   ├── types.blood               # @derive(std.Json) structured output schemas
│   ├── core.blood                # Pure zero-I/O primitives (PSL, RFC 3492 Punycode, CIDR, twist, hacks, SPF/DMARC, zone, TLD catalog)
│   ├── reserved.blood            # ICANN Specification 5 reserved-name detector
│   ├── dotdb.blood               # Calibrated ~2,519-extension DotDB scanner (IANA + PSL + canaries + RDAP)
│   ├── rdap.blood                # Cached IANA RDAP bootstrap, anti-trap WHOIS, EPP normalizer & 8-phase drop estimator
│   ├── aftermarket.blood         # Live Afternic/Sedo USD pricing + 15-marketplace passive footprint detector
│   ├── hosting.blood             # Hosting/CDN/origin masking + Team Cymru DoH ASN + direct RIR RDAP + DNS/Mail providers
│   ├── site.blood                # Site status classifier (active / parked / for-sale / inactive + why)
│   ├── dns.blood                 # DoH client, concurrent /24-aware propagation, resolver diff, PTR, wildcard
│   ├── mail.blood                # MX, SPF 10-lookup, DMARC, 10-selector DKIM, MTA-STS, TLS-RPT, BIMI, RBL
│   ├── web.blood                 # Redirects, TTFB, security headers, crt.sh, Wayback CDX, IP/ASN, 360 audit
│   ├── serve.blood               # Native Blood HTTP server serving web/ + /v1/* JSON API
│   ├── devdns.blood              # Pure-Blood stateless wildcard-IP DNS wire codec + UDP server
│   ├── watch.blood               # Local snapshot store & drift diffing (std.sys.Fs / MemFs)
│   ├── exa.blood                 # Optional Layer 2 Exa Web Intelligence provider
│   ├── mcp.blood                 # Native Blood pkg/mcp stdio server (22 tools)
│   └── opendomain_tests.blood    # Deterministic offline test suite (17/17 passing)
└── web/                          # open-domain.com (Arterial Blood editorial site + live workbench)
```

---

## Sponsors & Web Search

Open-Domain's default optional web intelligence provider is **[Exa](https://exa.ai/oss)**, integrated natively into Layer 2 (`intel`, `history`, `buyers`, and `domain_intel_exa` MCP tool) while keeping 100% of core DotDB, aftermarket, hosting, site status, RDAP, WHOIS, DNS, mail, web, local HTTP console, and dev-DNS functionality free and API-key-free forever.

---

## License

MIT License. Built by [Kukuh Laksana](https://github.com/kwkuh).
