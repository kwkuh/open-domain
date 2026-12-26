<div align="center">

<img src="docs/assets/open-domain-mark.svg" alt="Open-Domain" width="100%">

<br><br>

**Every domain, DNS, RDAP, WHOIS, email security, web recon, and wildcard dev-DNS tool in one 2.7 MB native Blood binary.**

[Website &amp; Live Playground](https://open-domain.com) · [Get Started](#get-started) · [All 32+ Tools](#all-32-tools) · [Native MCP](#native-mcp-server) · [SKILL.md](SKILL.md)

[![License: MIT](https://img.shields.io/badge/license-MIT-dc1f3a.svg)](./LICENSE)
[![Built in Blood](https://img.shields.io/badge/built%20in-Blood%200.0.23-090909.svg?labelColor=dc1f3a)](https://blood-lang.org)
[![MCP Ready](https://img.shields.io/badge/MCP-16%20native%20tools-111010.svg?labelColor=3a3530)](#native-mcp-server)

</div>

---

## Why Open-Domain?

Developers, sysadmins, domainers, and AI agents today duct-tape **6+ paid SaaS subscriptions ($500+/mo)** and **half a dozen separate CLI binaries** (`whois`, `dig`, `doggo`, `dnstwist`, `checkdmarc`, `sslip.io`, `web-check`) just to inspect, audit, and monitor domains.

**Open-Domain** unifies all of them into a single, zero-unsafe native executable written in **[Blood](https://github.com/anomalyco/blood)**:

- **100% Open-Source Core (Zero API Keys, Forever):** RDAP + WHOIS port 43, bulk availability checks, DotDB-style cross-TLD matrices, DoH DNS + global propagation, MX/SPF/DMARC/DKIM/MTA-STS/BIMI/RBL email auditing, HTTP security headers + redirects + parked/for-sale detection, Certificate Transparency subdomains (`crt.sh`), Wayback Machine CDX spam audits, typosquatting permutations, domain hacks, RFC 3492 Punycode/IDN, PSL (`eTLD+1`), CIDR subnet math, BIND zone validation, local snapshot drift watching, and a pure-Blood stateless wildcard-IP UDP DNS server (`dev-dns`).
- **Native Blood MCP Server (`opendomain mcp`):** Built on Blood's first-party `pkg/mcp` with zero Node.js or Python runtime overhead. Ships with 15 core zero-API-key MCP tools plus 1 optional Exa web intelligence tool, plus a drop-in [`SKILL.md`](SKILL.md) for coding agents.
- **Optional Layer 2 Web Intelligence (Default Search Provider: [Exa](https://exa.ai)):** Core tools never require an API key. When `EXA_API_KEY` is set, Open-Domain unlocks live company/news profiles (`intel`), dated historical web snapshots (`history`), and potential end-user buyer discovery (`buyers`) via Exa.
- **Typed Effects & Deterministic Offline Tests:** Every network call flows through Blood's `http.Client` service and every local state read/write flows through `std.sys.Fs`, so `blood test` runs 100% offline using `http.Client.Stub` and `std.sys.MemFs` with zero flaky CI.

---

## Verified Performance (Apple Silicon, Native Binary)

Measured directly on the compiled `./opendomain` release binary (`blood 0.0.23`, zero external runtime):

| Metric | Measured Result | Notes |
|---|---:|---|
| **Single native binary size** | **2.7 MB** | Includes CLI, RDAP/WHOIS, DoH DNS, Mail, Web, Recon, UDP `dev-dns`, MCP server, and Exa Layer 2 |
| **`opendomain punycode münchen.de`** | **4.5 ms** | Fresh CLI process, pure RFC 3492 Blood implementation |
| **`opendomain twist blood.org --limit 8`** | **4.9 ms** | Fresh CLI process, native permutation engine |
| **`opendomain hack fastai`** | **5.0 ms** | Fresh CLI process, 80+ TLD suffix matcher |
| **`opendomain psl api.v2.toko.co.id --json`** | **5.4 ms** | Fresh CLI process, multi-part ccTLD `eTLD+1` split |
| **`opendomain cidr 192.168.10.42/24`** | **5.8 ms** | Fresh CLI process, subnet/mask/RFC scope math |
| **Offline unit & effect-stub suite (`blood test`)** | **12/12 passed** | 0 failed, 0 skipped, 0 live network calls |

---

## Sample Real Output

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

```text
$ ./opendomain rdap open-domain.com
DOMAIN      open-domain.com
STATUS      registered (available: false, source: rdap)
REGISTRAR   Cloudflare, Inc.
CREATED     2026-07-31T02:40:45Z (age: 148d)
UPDATED     2026-07-31T02:40:45Z
EXPIRES     2027-07-31T02:40:45Z (remaining: 217d)
DNSSEC      unsigned
NAMESERVERS ganz.ns.cloudflare.com, rosalie.ns.cloudflare.com
EPP         client transfer prohibited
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
./opendomain audit blood-lang.org
```

Every command supports **`--json`** for clean scripting and agent pipelines.

---

## All 32+ Tools

### 1. Lookup, Registration & Domainer Tools (Zero API Key)
| Command | What It Does | Replaces |
|---|---|---|
| `opendomain rdap <domain>` / `whois` | Authoritative RDAP JSON with automatic port-43 WHOIS TCP fallback, registrar, age, expiry, EPP, NS, DNSSEC | `whois`, WhoisXML, DomainIQ |
| `opendomain check <d1> [d2 ...]` | Bulk domain availability & status checker (RDAP-first + WHOIS/DNS fallback) | InstantDomainSearch, Domainr |
| `opendomain dotdb <keyword> [--tlds]` | Exact-match cross-TLD availability and taken count across major extensions | DotDB (\$13–\$100/mo) |
| `opendomain tld <tld>` | Registry operator, RDAP/WHOIS hosts, IDN/DNSSEC support, redemption & drop windows | IANA manual lookup |

### 2. DNS & Networking Diagnostics (Zero API Key)
| Command | What It Does | Replaces |
|---|---|---|
| `opendomain dns <domain> [TYPE] [--resolver]` | DoH client (Cloudflare, Google, Quad9, AdGuard, AliDNS, DNS.SB) with DNSSEC AD flag | `dig`, `nslookup`, `doggo` |
| `opendomain prop <domain> [TYPE]` | Global multi-resolver DNS propagation & consistency check | DNSChecker, WhatsMyDNS |
| `opendomain diff <domain> [resA] [resB]` | Diff A/AAAA/CNAME/MX/NS/TXT/CAA records between two resolvers | Manual migration checks |
| `opendomain ip <ip-or-domain>` / `ptr` / `asn` | IPv4 resolution, reverse PTR, RDAP ASN/Org/Country/CIDR range | ViewDNS, `asn` |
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
| `opendomain twist <domain> [--limit]` | Native typosquatting, homoglyph, omission, transposition, and TLD-swap permutator | `dnstwist` |

### 5. Offline Utilities, Drift Watch & Stateless Dev-DNS (Zero API Key)
| Command | What It Does | Replaces |
|---|---|---|
| `opendomain psl <domain>` | Public Suffix List (`eTLD+1`) splitter with multi-part ccTLD support (`.co.id`, `.co.uk`, `.com.au`, etc.) | Online PSL parsers |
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

## Native MCP Server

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

All 15 core MCP tools work immediately without any API key; setting `EXA_API_KEY` enables `domain_intel_exa`.

---

## Project Structure

```text
open-domain/
├── package.blood                 # Blood manifest (deps: http, mcp; explicit capability grants)
├── package.lock                  # Reproducible dependency lockfile
├── SKILL.md                      # Drop-in agent skill
├── src/
│   ├── main.blood                # CLI router, human formatting, and --json output
│   ├── types.blood               # @derive(std.Json) structured output schemas
│   ├── core.blood                # Pure zero-I/O primitives (PSL, RFC 3492 Punycode, CIDR, twist, hacks, SPF/DMARC, zone, TLD catalog)
│   ├── dns.blood                 # DoH client, global propagation, resolver diff, PTR, wildcard check
│   ├── rdap.blood                # IANA RDAP + TCP port 43 WHOIS fallback, bulk checker, DotDB matrix
│   ├── mail.blood                # MX, SPF 10-lookup, DMARC, 10-selector DKIM, MTA-STS, TLS-RPT, BIMI, RBL
│   ├── web.blood                 # Redirects, TTFB, security headers, parked/live, crt.sh, Wayback CDX, IP/ASN, 360 audit
│   ├── devdns.blood              # Pure-Blood stateless wildcard-IP DNS wire codec + UDP server
│   ├── watch.blood               # Local snapshot store & drift diffing (std.sys.Fs / MemFs)
│   ├── exa.blood                 # Optional Layer 2 Exa Web Intelligence provider
│   ├── mcp.blood                 # Native Blood pkg/mcp stdio server (16 tools)
│   └── opendomain_tests.blood    # Deterministic offline test suite (http.Client.Stub + MemFs)
└── web/                          # open-domain.com (Blood-ecosystem dark editorial site + live browser playground)
```

---

## Sponsors & Web Search

Open-Domain's default optional web intelligence provider is **[Exa](https://exa.ai/oss)**, integrated natively into Layer 2 (`intel`, `history`, `buyers`, and `domain_intel_exa` MCP tool) while keeping 100% of core domain, DNS, RDAP, WHOIS, mail, web, and dev-DNS functionality free and API-key-free forever.

---

## License

MIT License. Built by [Kukuh Laksana](https://github.com/kwkuh).
