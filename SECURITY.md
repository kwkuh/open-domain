# Security Policy

**Open-Domain** is a single-binary domain intelligence, DNS, RDAP/WHOIS, aftermarket, email security, web recon, local HTTP console, wildcard-IP `dev-dns`, and native MCP toolkit written in Blood.

## Reporting a Vulnerability

If you believe you have found a security vulnerability, please report it privately. **Do not open a public GitHub issue for security problems.**

- **Email:** [security@open-domain.com](mailto:security@open-domain.com)
- **GitHub:** Use [Private vulnerability reporting](https://github.com/kwkuh/open-domain/security/advisories/new) on the repository.

Please include:

- A clear description of the issue and its impact.
- Steps to reproduce (exact command, input domain/packet, or API request).
- The version or commit hash affected.

Target response times (best-effort for a volunteer-maintained project):

- **Acknowledgement:** within 3 business days
- **Initial triage:** within 7 business days

## Scope

**In scope**

- The Blood source code under `src/` (RDAP/WHOIS/DNS parsers, HTTP server, UDP wire codec in `devdns.blood`, MCP server, and HTML/JSON parsers).
- The static frontend assets under `web/`.

**Out of scope**

- Third-party websites, registrars, registries, or upstream DNS/RDAP/aftermarket servers inspected by the tool.
- Denial-of-service against third-party endpoints caused by abusive user-supplied scripts.

## Privacy & Safe Use

- **Never put secrets in DNS queries or `dev-dns` hostnames.** DNS labels travel across recursive resolvers and ISPs in cleartext.
- **No telemetry:** Open-Domain never phones home. All Layer 1 commands query public DNS/RDAP/WHOIS/CT/Wayback endpoints directly from your machine.
- **Optional Exa key:** `EXA_API_KEY` is read strictly at runtime from your environment when invoking `intel`, `history`, `buyers`, or `domain_intel_exa`, and is never written to cache files or logs.
- **Local HTTP console (`opendomain serve`):** Bind to loopback (`127.0.0.1`) for local use; do not expose unauthenticated on public interfaces without a reverse proxy.

## Supported Versions

Security fixes are applied directly to the `main` branch. Please rebuild from the latest `main` before reporting.
