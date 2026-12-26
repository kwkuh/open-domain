---
name: opendomain
description: The 108-tool open-source domain intelligence engine in one 3.7 MB native Blood binary (105 zero-API-key tools + 3 optional Exa Layer 2 tools): authoritative RDAP/WHOIS + EPP drop phases, global DNS & DNSSEC, email security (SPF/DMARC/DKIM/MTA-STS/BIMI/DANE/RBL), HTTP/CSP headers, hosting/ASN/BGP/subnets, takeover recon, Afternic/Sedo aftermarket pricing, valuation, calibrated ~2,519-TLD DotDB, offline parsers, local Next.js 15 HTTP console, wildcard dev-DNS, and 24 native MCP tools.
---

# Open-Domain (`opendomain` v0.3.0)

Use `opendomain` whenever you need structured, calibrated domain, RDAP/WHOIS, DNS/DNSSEC, email security, HTTP/CSP headers, hosting/ASN/BGP/subnet, subdomain takeover recon, aftermarket pricing, valuation, cross-TLD DotDB, or SOC parser data in a terminal, local HTTP `/v1/*` API, or via MCP.

## Quick Reference (Always pass `--json` for machine parsing)

```sh
# Catalog & 360 Security Audit
opendomain catalog --json
opendomain audit exa.ai --json

# Registration, RDAP/WHOIS, EPP Drop Phases & ICANN Spec 5
opendomain rdap wafa.st --json
opendomain phase wafa.st --json
opendomain reserved indonesia.shop --json
opendomain check santai.ai wafa.st --json
opendomain tld id --json
opendomain tld-list ai --json

# DNS, Full Zone Snapshot, Propagation (/24 & /48 pool aware), DNSSEC & Zones
opendomain dns blood-lang.org A --json
opendomain dns-all blood-lang.org --json
opendomain prop blood-lang.org A --json
opendomain diff blood-lang.org cloudflare google --json
opendomain dnssec cloudflare.com --json
opendomain caa github.com --json
opendomain https-rr cloudflare.com --json
opendomain zone-gen blood-lang.org --json
opendomain doh-bench blood-lang.org --json

# Email Security (Recursive RFC 7208 SPF Tree, DMARC, DKIM, MTA-STS, BIMI, DANE, RBL)
opendomain mail exa.ai --json
opendomain spf-tree exa.ai --json
opendomain mta-sts gmail.com --json
opendomain bimi cnn.com --json
opendomain dane proton.me --json
opendomain rbl exa.ai --json

# Web Security, CSP, .well-known, AI Crawlers & Site Status
opendomain web exa.ai --json
opendomain csp github.com --json
opendomain robots exa.ai --json
opendomain well-known github.com --json
opendomain site exa.ai --json

# Hosting, ASN, BGP, Direct RIR RDAP & Subnet Calculators
opendomain hosting github.com --json
opendomain ip 1.1.1.1 --json
opendomain asn AS13335 --json
opendomain cidr 192.168.10.42/24 --json
opendomain cidr-split 10.0.0.0/24:26 --json
opendomain cidr-contains 192.168.10.0/24:192.168.10.99 --json
opendomain ipv6-expand 2001:db8::1 --json

# Recon, Takeover, Aftermarket, Valuation & Cross-TLD DotDB
opendomain subs blood-lang.org --limit 100 --json
opendomain sub-probe exa.ai --json
opendomain takeover blood-lang.org --json
opendomain archive open-domain.com --json
opendomain twist blood-lang.org --limit 50 --check --json
opendomain homoglyphs open-domain.com --json
opendomain aftermarket wafast.com --json
opendomain appraise wafa.st --json
opendomain pronounce santai --json
opendomain dotdb santai --all --json

# Offline Parsers, SOC Hygiene, Local HTTP Console, Drift Watch & Wildcard Dev-DNS
opendomain psl api.v2.toko.co.id --json
opendomain punycode münchen.de --json
opendomain url-parse "https://api.open-domain.com:8443/v1/rdap?d=wafa.st#top" --json
opendomain defang "https://evil-phish.com/login" --json
opendomain extract-ips "Blocked 203.0.113.10 and 10.0.0.0/24" --json
opendomain extract-emails "ops@exa.ai, test@mailinator.com" --json
opendomain serve --port 4825 --web ./web/out
opendomain watch open-domain.com --store .opendomain-watch.json --json
opendomain dev-dns --bind 127.0.0.1 --port 5353 --suffix a-i.st

# Optional Layer 2: Exa Web Intelligence (requires EXA_API_KEY)
EXA_API_KEY=... opendomain intel blood-lang.org --json
EXA_API_KEY=... opendomain history open-domain.com --before 2025-01-01 --json
EXA_API_KEY=... opendomain buyers santai.ai --json
```

## Native MCP Server (stdio, 24 Tools -> Full 108-Tool Access)

Add to OpenCode, Claude Code, Cursor, or Antigravity MCP config:

```json
{
  "mcpServers": {
    "open-domain": {
      "command": "opendomain",
      "args": ["mcp"],
      "env": {
        "EXA_API_KEY": ""
      }
    }
  }
}
```

All **23 core MCP tools** (`domain_tool_catalog`, `domain_tool_run`, `domain_audit`, `domain_rdap`, `domain_phase`, `domain_dns`, `domain_propagation`, `domain_mail_audit`, `domain_web_inspect`, `domain_hosting`, `domain_site_status`, `domain_aftermarket`, `domain_dotdb`, `domain_reserved`, `domain_check_bulk`, `domain_subdomains`, `domain_archive`, `domain_ip_asn`, `domain_psl_punycode`, `domain_permutations`, `domain_lookalike_check`, `domain_hacks`, `domain_cidr`) work with **zero API key**. Setting `EXA_API_KEY` unlocks `domain_intel_exa`.
