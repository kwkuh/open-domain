---
name: opendomain
description: Single-binary calibrated ~2,400-TLD DotDB, Afternic/Sedo aftermarket, hosting/CDN/ASN, site status, RDAP/WHOIS + EPP drop phase, ICANN Spec 5 reserved, DoH DNS + /24 propagation, email security (SPF/DMARC/DKIM/RBL), web/headers, crt.sh, Wayback, local HTTP console, wildcard dev-DNS, and 22-tool native MCP toolkit in Blood. Zero API key for all core tools; optional Exa Layer 2 when EXA_API_KEY is set.
---

# Open-Domain (`opendomain`)

Use `opendomain` whenever you need structured, calibrated domain, DotDB cross-TLD, aftermarket pricing, hosting/ASN, site status, RDAP/WHOIS, DNS, email deliverability, web security, or reconnaissance data in a terminal, local HTTP `/v1/*` API, or via MCP.

## Quick Reference (Always pass `--json` for machine parsing)

```sh
# Calibrated DotDB (~2,400 IANA + Mozilla PSL extensions + Spec 5 + hacks), Aftermarket & Registration
opendomain dotdb santai --all --json
opendomain dotdb wafa --fast --json
opendomain rdap wafa.st --json
opendomain phase wafa.st --json
opendomain aftermarket wafast.com --json
opendomain site exa.ai --json
opendomain hosting github.com --json
opendomain reserved indonesia.shop --json
opendomain check example.com example.ai example.sh --json
opendomain tld id --json

# DNS, Global Propagation (/24 & /48 pool aware) & Diff
opendomain dns example.com MX --resolver cloudflare --json
opendomain prop example.com A --json
opendomain diff example.com cloudflare google --json
opendomain ip 1.1.1.1 --json
opendomain zone path/to/example.zone --json

# Email & Deliverability (RFC 7208 10-lookup SPF, DMARC, DKIM, RBL)
opendomain mail example.com --json
opendomain spf example.com --json
opendomain dmarc example.com --json
opendomain rbl example.com --json

# Web, Security Headers, Recon & 360 Audit
opendomain web example.com --json
opendomain audit example.com --json
opendomain subs example.com --limit 100 --json
opendomain archive example.com --json
opendomain twist example.com --limit 50 --check --json

# Offline Utilities, Local Console, Drift Watch & Stateless Wildcard Dev-DNS
opendomain serve --port 4825 --web ./web
opendomain psl api.v2.toko.co.id --json
opendomain punycode münchen.de --json
opendomain cidr 192.168.10.42/24 --json
opendomain hack fastai --json
opendomain brand "open domain" --tlds com,ai,io,dev --check --json
opendomain extract "visit https://docs.blood-lang.org and open-domain.com" --apex --json
opendomain watch example.com --store .opendomain-watch.json --json
opendomain dev-dns --bind 127.0.0.1 --port 5353 --suffix a-i.st

# Optional Layer 2: Exa Web Intelligence (requires EXA_API_KEY)
EXA_API_KEY=... opendomain intel example.com --json
EXA_API_KEY=... opendomain history example.com --before 2025-01-01 --json
EXA_API_KEY=... opendomain buyers example.com --json
```

## Native MCP Server (stdio, 22 Tools)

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

All 21 core MCP tools (`domain_dotdb`, `domain_rdap`, `domain_phase`, `domain_aftermarket`, `domain_site_status`, `domain_hosting`, `domain_reserved`, `domain_check_bulk`, `domain_dns`, `domain_propagation`, `domain_mail_audit`, `domain_web_inspect`, `domain_audit`, `domain_subdomains`, `domain_archive`, `domain_ip_asn`, `domain_psl_punycode`, `domain_permutations`, `domain_lookalike_check`, `domain_hacks`, `domain_cidr`) work with **zero API key**. Setting `EXA_API_KEY` unlocks `domain_intel_exa`.
