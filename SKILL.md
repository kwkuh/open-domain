---
name: opendomain
description: Single-binary domain, RDAP, WHOIS, DNS, email security (SPF/DMARC/DKIM/RBL), web/headers, subdomain, Wayback archive, typosquat, CIDR, and wildcard dev-DNS toolkit written in Blood. Zero API key for all core tools; optional Exa Layer 2 web intelligence when EXA_API_KEY is set.
---

# Open-Domain (`opendomain`)

Use `opendomain` whenever you need structured, fast domain, DNS, registration, email deliverability, web security, or reconnaissance data in a terminal or via MCP.

## Quick Reference (Always pass `--json` for machine parsing)

```sh
# Registration, Availability & Cross-TLD
opendomain rdap example.com --json
opendomain check example.com example.ai example.sh --json
opendomain dotdb blood --tlds com,ai,io,dev,sh,org --json
opendomain tld id --json

# DNS, Global Propagation & Diff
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
opendomain twist example.com --limit 50 --json

# Offline Utilities & Branding
opendomain psl api.v2.toko.co.id --json
opendomain punycode münchen.de --json
opendomain cidr 192.168.10.42/24 --json
opendomain hack fastai --json
opendomain brand "open domain" --tlds com,ai,io,dev --check --json
opendomain extract "visit https://docs.blood-lang.org and open-domain.com" --apex --json

# Local Drift Monitoring & Stateless Wildcard Dev-DNS
opendomain watch example.com --store .opendomain-watch.json --json
opendomain dev-dns --bind 127.0.0.1 --port 5353 --suffix a-i.st

# Optional Layer 2: Exa Web Intelligence (requires EXA_API_KEY)
EXA_API_KEY=... opendomain intel example.com --json
EXA_API_KEY=... opendomain history example.com --before 2025-01-01 --json
EXA_API_KEY=... opendomain buyers example.com --json
```

## Native MCP Server (stdio)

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

All 15 core MCP tools (`domain_rdap`, `domain_check_bulk`, `domain_dotdb`, `domain_dns`, `domain_propagation`, `domain_mail_audit`, `domain_web_inspect`, `domain_audit`, `domain_subdomains`, `domain_archive`, `domain_ip_asn`, `domain_psl_punycode`, `domain_permutations`, `domain_hacks`, `domain_cidr`) work with **zero API key**. Setting `EXA_API_KEY` unlocks `domain_intel_exa`.
