export interface ToolCatalogEntry {
  id: string;
  category: string;
  name: string;
  summary: string;
  example: string;
  requires_key: boolean;
  offline: boolean;
}

export interface ToolCatalogResponse {
  version: string;
  total_tools: number;
  zero_key_tools: number;
  exa_layer_tools: number;
  categories: string[];
  tools: ToolCatalogEntry[];
}

export const TOOL_CATEGORIES: string[] = [
  "Registration",
  "Aftermarket & Naming",
  "DNS & Zones",
  "Email Security",
  "Web & Security",
  "Hosting & Network",
  "Recon & Brand",
  "Parsers & Hygiene",
  "DevOps & Servers",
  "Exa Web Intel",
];

export const STATIC_TOOL_CATALOG: ToolCatalogEntry[] = [
  // 1. Registration, RDAP, WHOIS & Lifecycle (12)
  { id: "rdap", category: "Registration", name: "Authoritative RDAP", summary: "Cached IANA RDAP lookup with registrar, dates, EPP, NS & DNSSEC", example: "wafa.st", requires_key: false, offline: false },
  { id: "whois", category: "Registration", name: "Anti-Trap WHOIS", summary: "Raw TCP port-43 WHOIS lookup that ignores echoed Domain Name traps", example: "wafa.st", requires_key: false, offline: false },
  { id: "check", category: "Registration", name: "Bulk Availability", summary: "Check registration, open status & Spec 5 lock across many domains", example: "santai.ai,wafa.st", requires_key: false, offline: false },
  { id: "phase", category: "Registration", name: "8-Phase Lifecycle", summary: "Classify Active, Expiring, Expired, Redemption, Pending Delete, Hold or Open", example: "wafa.st", requires_key: false, offline: false },
  { id: "drop", category: "Registration", name: "gTLD Drop Window", summary: "Estimate ICANN gTLD release date window (grace + 30d redemption + 5d delete)", example: "open-domain.com", requires_key: false, offline: false },
  { id: "age", category: "Registration", name: "Domain Age & Expiry", summary: "Exact domain age in days/years and days remaining until expiration", example: "github.com", requires_key: false, offline: false },
  { id: "registrar", category: "Registration", name: "Registrar Extractor", summary: "Extract sponsoring registrar and registry source from RDAP/WHOIS", example: "open-domain.com", requires_key: false, offline: false },
  { id: "epp", category: "Registration", name: "EPP Lock Decoder", summary: "Normalize camelCase EPP statuses and explain every transfer/delete/hold lock", example: "open-domain.com", requires_key: false, offline: false },
  { id: "reserved", category: "Registration", name: "ICANN Spec 5 Reserved", summary: "Detect ICANN/IANA operational, tagged xx--, 1/2-char & 200+ country locks", example: "indonesia.shop", requires_key: false, offline: true },
  { id: "tld", category: "Registration", name: "TLD Registry Info", summary: "Registry operator, RDAP/WHOIS endpoints, IDN/DNSSEC & drop rules", example: "id", requires_key: false, offline: true },
  { id: "tld-list", category: "Registration", name: "IANA + PSL TLD Index", summary: "Live count & sample of IANA TLDs (incl. xn--) and Mozilla PSL SLD2 suffixes", example: "ai", requires_key: false, offline: false },
  { id: "rdap-raw", category: "Registration", name: "Raw RDAP JSON", summary: "Fetch raw authoritative RDAP JSON payload straight from the registry", example: "open-domain.com", requires_key: false, offline: false },

  // 2. Cross-TLD, Aftermarket, Valuation & Naming (14)
  { id: "dotdb", category: "Aftermarket & Naming", name: "Cross-TLD Matrix", summary: "Calibrated ~2,519-extension IANA + PSL scan with canaries, Spec 5 & hacks", example: "santai", requires_key: false, offline: false },
  { id: "aftermarket", category: "Aftermarket & Naming", name: "Aftermarket Price Check", summary: "Live USD prices from Afternic (GoDaddy/Dan) & Sedo + 15-market footprints", example: "wafast.com", requires_key: false, offline: false },
  { id: "afternic", category: "Aftermarket & Naming", name: "Afternic Live Feed", summary: "Direct Afternic Buy Now & Min Offer extraction via __NEXT_DATA__", example: "wafast.com", requires_key: false, offline: false },
  { id: "sedo", category: "Aftermarket & Naming", name: "Sedo Live Feed", summary: "Direct Sedo marketplace pricing, auction & make-offer JSON lookup", example: "wafast.com", requires_key: false, offline: false },
  { id: "lander", category: "Aftermarket & Naming", name: "Sales Lander Probe", summary: "Trace HTTP/JS/meta-refresh redirects and extract sanity-checked USD price", example: "wafast.com", requires_key: false, offline: false },
  { id: "parking", category: "Aftermarket & Naming", name: "Parking NS Detector", summary: "Identify 19 known parking & marketplace nameservers and lander text", example: "wafast.com", requires_key: false, offline: false },
  { id: "appraise", category: "Aftermarket & Naming", name: "Domain Quality Scorer", summary: "Heuristic 0-100 domain grade (length, TLD weight, CVCV, pronounceability, clean)", example: "wafa.st", requires_key: false, offline: true },
  { id: "hack", category: "Aftermarket & Naming", name: "Domain Hack Finder", summary: "Match keyword endings against real TLDs (santai -> sant.ai, wafast -> wafa.st)", example: "santai", requires_key: false, offline: true },
  { id: "brand", category: "Aftermarket & Naming", name: "Brand Name Generator", summary: "Generate startup-grade brandable domain candidates across core TLDs", example: "open domain", requires_key: false, offline: true },
  { id: "combos", category: "Aftermarket & Naming", name: "Keyword Combinator", summary: "Generate cross-product keyword + TLD candidate lists for bulk checking", example: "blood,open:ai,dev,sh", requires_key: false, offline: true },
  { id: "synonyms", category: "Aftermarket & Naming", name: "Startup Modifier Expander", summary: "Expand a root word with 24 startup prefixes/suffixes (get, try, hq, labs, ops)", example: "domain", requires_key: false, offline: true },
  { id: "pronounce", category: "Aftermarket & Naming", name: "CVCV & Phonetic Analyzer", summary: "Analyze vowel ratio, syllable flow, CVCV pattern & radio-test score", example: "santai", requires_key: false, offline: true },
  { id: "short-scan", category: "Aftermarket & Naming", name: "Short Pattern Generator", summary: "Generate 3L/4L CVCV pronounceable domain candidates for a TLD", example: "ai", requires_key: false, offline: true },
  { id: "drop-score", category: "Aftermarket & Naming", name: "Expired Drop Scorer", summary: "Composite expired-domain score combining Wayback history, spam risk & quality", example: "open-domain.com", requires_key: false, offline: false },

  // 3. DNS Records, Propagation, DNSSEC & Zone Tools (16)
  { id: "dns", category: "DNS & Zones", name: "DoH Record Query", summary: "Query A/AAAA/MX/NS/TXT/CNAME/SOA/CAA/SRV/DS/DNSKEY over DoH", example: "blood-lang.org", requires_key: false, offline: false },
  { id: "dns-all", category: "DNS & Zones", name: "Full Zone Snapshot", summary: "Concurrently query A, AAAA, NS, MX, TXT, CNAME, SOA, CAA, DS & HTTPS records", example: "blood-lang.org", requires_key: false, offline: false },
  { id: "prop", category: "DNS & Zones", name: "Global Propagation", summary: "Concurrent 6-resolver propagation with /24 IPv4 & /48 IPv6 pool matching", example: "blood-lang.org", requires_key: false, offline: false },
  { id: "diff", category: "DNS & Zones", name: "Resolver DNS Diff", summary: "Diff A/AAAA/CNAME/MX/NS/TXT/CAA between Cloudflare and Google resolvers", example: "blood-lang.org", requires_key: false, offline: false },
  { id: "dnssec", category: "DNS & Zones", name: "DNSSEC Chain Auditor", summary: "Verify DNSSEC AD flag, DS delegation records and DNSKEY presence", example: "cloudflare.com", requires_key: false, offline: false },
  { id: "soa", category: "DNS & Zones", name: "SOA Record Parser", summary: "Parse primary MNAME, RNAME, serial, refresh, retry, expire & min TTL", example: "blood-lang.org", requires_key: false, offline: false },
  { id: "caa", category: "DNS & Zones", name: "CAA Policy Auditor", summary: "Audit which Certificate Authorities are authorized to issue TLS certs", example: "github.com", requires_key: false, offline: false },
  { id: "cname-chain", category: "DNS & Zones", name: "CNAME Chain Tracer", summary: "Follow multi-hop CNAME chains up to 8 hops and flag dangling targets", example: "www.github.com", requires_key: false, offline: false },
  { id: "srv", category: "DNS & Zones", name: "SRV Service Discovery", summary: "Probe common SRV records (_autodiscover, _caldav, _imaps, _sip, _matrix)", example: "google.com", requires_key: false, offline: false },
  { id: "https-rr", category: "DNS & Zones", name: "HTTPS / SVCB Inspector", summary: "Query TYPE65 HTTPS & TYPE64 SVCB records for HTTP/3 ALPN & ECH keys", example: "cloudflare.com", requires_key: false, offline: false },
  { id: "wildcard", category: "DNS & Zones", name: "Wildcard DNS Canary", summary: "Probe random subdomain canary to detect wildcard A/CNAME catch-all zones", example: "blood-lang.org", requires_key: false, offline: false },
  { id: "ttl", category: "DNS & Zones", name: "TTL Cutover Readiness", summary: "Inspect live A/NS/MX TTLs and warn if high TTLs will slow migration", example: "blood-lang.org", requires_key: false, offline: false },
  { id: "ns-health", category: "DNS & Zones", name: "Nameserver Health", summary: "Check NS count, provider diversity & glue IP reachability", example: "github.com", requires_key: false, offline: false },
  { id: "zone", category: "DNS & Zones", name: "BIND Zone Validator", summary: "Validate BIND zone syntax, $ORIGIN, $TTL, IPv4 octets & apex CNAME rules", example: "sample", requires_key: false, offline: true },
  { id: "zone-gen", category: "DNS & Zones", name: "BIND Zone Exporter", summary: "Generate a clean BIND zone file directly from live authoritative records", example: "blood-lang.org", requires_key: false, offline: false },
  { id: "doh-bench", category: "DNS & Zones", name: "DoH Resolver Benchmark", summary: "Measure live response latency across Cloudflare, Google, Quad9, AdGuard, AliDNS & DNS.SB", example: "blood-lang.org", requires_key: false, offline: false },

  // 4. Email Security, Auth & Deliverability (14)
  { id: "mail", category: "Email Security", name: "Email A+..F Scorecard", summary: "Complete MX, SPF, DMARC, 10-selector DKIM, MTA-STS, TLS-RPT, BIMI & RBL audit", example: "exa.ai", requires_key: false, offline: false },
  { id: "mx", category: "Email Security", name: "MX & Provider Lookup", summary: "Resolve MX records, priorities and identify email host (Google, M365, etc.)", example: "exa.ai", requires_key: false, offline: false },
  { id: "spf", category: "Email Security", name: "SPF 10-Lookup Auditor", summary: "Parse SPF TXT record, count RFC 7208 lookups and check -all/~all policy", example: "exa.ai", requires_key: false, offline: false },
  { id: "spf-gen", category: "Email Security", name: "SPF Record Generator", summary: "Generate clean RFC 7208 SPF TXT records from include domains", example: "_spf.google.com,spf.cloudflare.net", requires_key: false, offline: true },
  { id: "spf-tree", category: "Email Security", name: "Recursive SPF Tree", summary: "Expand nested SPF include: mechanisms to reveal total real DNS lookups", example: "exa.ai", requires_key: false, offline: false },
  { id: "dmarc", category: "Email Security", name: "DMARC Policy Auditor", summary: "Parse _dmarc record (p, sp, pct, rua, ruf) and grade enforcement", example: "exa.ai", requires_key: false, offline: false },
  { id: "dmarc-gen", category: "Email Security", name: "DMARC Record Generator", summary: "Generate hardened p=reject DMARC TXT record with RUA reporting", example: "dmarc@open-domain.com", requires_key: false, offline: true },
  { id: "dkim", category: "Email Security", name: "14-Selector DKIM Probe", summary: "Probe 14 common DKIM selectors (google, selector1, resend, s1, k1, etc.)", example: "exa.ai", requires_key: false, offline: false },
  { id: "mta-sts", category: "Email Security", name: "MTA-STS Policy Validator", summary: "Verify _mta-sts TXT record AND live HTTPS /.well-known/mta-sts.txt policy", example: "gmail.com", requires_key: false, offline: false },
  { id: "tls-rpt", category: "Email Security", name: "SMTP TLS-RPT Checker", summary: "Inspect _smtp._tls TXT reporting endpoint for failed TLS handshakes", example: "exa.ai", requires_key: false, offline: false },
  { id: "bimi", category: "Email Security", name: "BIMI Brand Logo Audit", summary: "Check default._bimi TXT record for SVG brand logo & VMC certificate URL", example: "cnn.com", requires_key: false, offline: false },
  { id: "dane", category: "Email Security", name: "DANE / TLSA Checker", summary: "Check _25._tcp.<mx> TLSA records for DNSSEC-backed SMTP pinning", example: "proton.me", requires_key: false, offline: false },
  { id: "rbl", category: "Email Security", name: "DNSBL / RBL Reputation", summary: "Check Spamhaus DBL/ZEN, SURBL, URIBL, SpamCop, Barracuda & SORBS", example: "exa.ai", requires_key: false, offline: false },
  { id: "disposable", category: "Email Security", name: "Burner Email Detector", summary: "Detect disposable/temporary email providers and verify MX deliverability", example: "mailinator.com", requires_key: false, offline: true },

  // 5. Web, HTTP Security, Site Status & Crawlers (14)
  { id: "audit", category: "Web & Security", name: "360 Security Audit", summary: "Full A+..F scorecard combining RDAP, DNS, DNSSEC, Mail & Web security", example: "exa.ai", requires_key: false, offline: false },
  { id: "web", category: "Web & Security", name: "Web & Headers Inspector", summary: "Redirects, TTFB, 6 security headers, stack, robots/sitemap/llms/security.txt", example: "exa.ai", requires_key: false, offline: false },
  { id: "site", category: "Web & Security", name: "Site Status Classifier", summary: "Classify live domains as active, parked, for-sale, or inactive + why", example: "exa.ai", requires_key: false, offline: false },
  { id: "headers", category: "Web & Security", name: "HTTP Security Grader", summary: "Grade HSTS, CSP, X-Frame-Options, XCTO, Referrer, Permissions, COOP & CORP", example: "exa.ai", requires_key: false, offline: false },
  { id: "csp", category: "Web & Security", name: "CSP Directive Auditor", summary: "Parse Content-Security-Policy and flag unsafe-inline, unsafe-eval & wildcards", example: "github.com", requires_key: false, offline: false },
  { id: "cors", category: "Web & Security", name: "CORS Policy Checker", summary: "Check Access-Control-Allow-Origin reflection & wildcard+credentials risks", example: "api.github.com", requires_key: false, offline: false },
  { id: "redirects", category: "Web & Security", name: "Redirect Chain Tracer", summary: "Trace HTTP->HTTPS and www->apex redirect hops, status codes & latency", example: "github.com", requires_key: false, offline: false },
  { id: "robots", category: "Web & Security", name: "Robots & AI Crawler Audit", summary: "Parse robots.txt rules for GPTBot, ClaudeBot, PerplexityBot & Sitemaps", example: "exa.ai", requires_key: false, offline: false },
  { id: "sitemap", category: "Web & Security", name: "Sitemap.xml Inspector", summary: "Fetch /sitemap.xml and count indexed URLs or nested sitemap indexes", example: "blood-lang.org", requires_key: false, offline: false },
  { id: "llms", category: "Web & Security", name: "llms.txt AI-Readiness", summary: "Fetch and inspect /llms.txt & /llms-full.txt for AI agent discoverability", example: "exa.ai", requires_key: false, offline: false },
  { id: "security-txt", category: "Web & Security", name: "RFC 9116 security.txt", summary: "Parse /.well-known/security.txt Contact, Expires, Encryption & Policy", example: "cloudflare.com", requires_key: false, offline: false },
  { id: "well-known", category: "Web & Security", name: ".well-known Endpoint Probe", summary: "Concurrently probe 8 standard /.well-known endpoints (OIDC, MTA-STS, mobile)", example: "github.com", requires_key: false, offline: false },
  { id: "meta", category: "Web & Security", name: "SEO, OpenGraph & Feeds", summary: "Extract title, meta description, canonical URL, og:title, og:image & feeds", example: "exa.ai", requires_key: false, offline: false },
  { id: "tech", category: "Web & Security", name: "Tech Stack Fingerprinter", summary: "Detect CDN, framework, CMS & server signatures from headers and HTML", example: "exa.ai", requires_key: false, offline: false },

  // 6. Hosting, IP, ASN, BGP & Subnet Networking (12)
  { id: "hosting", category: "Hosting & Network", name: "Hosting & CDN Topology", summary: "CNAME > Header > Team Cymru ASN > Direct RIR RDAP + DNS & Email providers", example: "github.com", requires_key: false, offline: false },
  { id: "ip", category: "Hosting & Network", name: "IP, PTR & ASN Lookup", summary: "Resolve IPv4/IPv6, reverse PTR, Team Cymru ASN & BGP prefix", example: "1.1.1.1", requires_key: false, offline: false },
  { id: "ptr", category: "Hosting & Network", name: "Reverse PTR Lookup", summary: "Resolve IPv4 reverse DNS hostname via in-addr.arpa over DoH", example: "1.1.1.1", requires_key: false, offline: false },
  { id: "asn", category: "Hosting & Network", name: "ASN Organization Lookup", summary: "Query Team Cymru AS<n>.asn.cymru.com for ASN registry, country & org", example: "AS13335", requires_key: false, offline: false },
  { id: "bgp", category: "Hosting & Network", name: "BGP Prefix & RIR Lookup", summary: "Query Team Cymru origin prefix, country code & regional registry (ARIN/RIPE/APNIC)", example: "1.1.1.1", requires_key: false, offline: false },
  { id: "cdn", category: "Hosting & Network", name: "CDN & Origin-Mask Check", summary: "Detect edge proxy/WAF and whether origin server IP is masked", example: "blood-lang.org", requires_key: false, offline: false },
  { id: "ip-rdap", category: "Hosting & Network", name: "Direct RIR IP RDAP", summary: "Query ARIN/RIPE/APNIC/LACNIC/AFRINIC RDAP directly for IP ownership", example: "8.8.8.8", requires_key: false, offline: false },
  { id: "cidr", category: "Hosting & Network", name: "IPv4 CIDR Calculator", summary: "Calculate network, broadcast, netmask, wildcard, usable hosts & RFC scope", example: "192.168.10.42/24", requires_key: false, offline: true },
  { id: "cidr-split", category: "Hosting & Network", name: "CIDR Subnet Splitter", summary: "Split an IPv4 CIDR block into child subnets (e.g. 10.0.0.0/24 -> /26)", example: "10.0.0.0/24:26", requires_key: false, offline: true },
  { id: "cidr-contains", category: "Hosting & Network", name: "CIDR Membership Check", summary: "Check whether an IPv4 address falls inside a target CIDR range", example: "192.168.10.0/24:192.168.10.99", requires_key: false, offline: true },
  { id: "ip-range", category: "Hosting & Network", name: "IP Integer/Hex/Binary", summary: "Convert IPv4 to unsigned 32-bit integer, hex, dotted binary & ARPA name", example: "203.0.113.10", requires_key: false, offline: true },
  { id: "ipv6-expand", category: "Hosting & Network", name: "IPv6 Expander & ARPA", summary: "Expand compressed IPv6 into 32 hex nibbles + ip6.arpa reverse pointer", example: "2001:db8::1", requires_key: false, offline: true },

  // 7. Recon, Attack Surface & Brand Protection (10)
  { id: "subs", category: "Recon & Brand", name: "CT Subdomain Finder", summary: "Passive subdomain discovery via Certificate Transparency logs (crt.sh)", example: "blood-lang.org", requires_key: false, offline: false },
  { id: "ct-certs", category: "Recon & Brand", name: "CT Cert Issuer Audit", summary: "Inspect crt.sh issued certificates, CA breakdown & wildcard cert count", example: "blood-lang.org", requires_key: false, offline: false },
  { id: "sub-probe", category: "Recon & Brand", name: "48-Subdomain DoH Scanner", summary: "Concurrently probe 48 high-value hostnames (api, app, dev, admin, auth, etc.)", example: "exa.ai", requires_key: false, offline: false },
  { id: "takeover", category: "Recon & Brand", name: "Subdomain Takeover Check", summary: "Detect dangling CNAMEs pointing to unclaimed GitHub/S3/Heroku/Netlify/Azure", example: "blood-lang.org", requires_key: false, offline: false },
  { id: "archive", category: "Recon & Brand", name: "Wayback Spam & History", summary: "Wayback Machine CDX snapshot timeline & spam-keyword risk scoring", example: "open-domain.com", requires_key: false, offline: false },
  { id: "wayback-urls", category: "Recon & Brand", name: "Wayback URL Harvester", summary: "Extract historical paths, routes & documents from Wayback Machine CDX", example: "blood-lang.org", requires_key: false, offline: false },
  { id: "twist", category: "Recon & Brand", name: "Typosquat Permutator", summary: "Generate omissions, transpositions, adjacent keys, homoglyphs & TLD swaps", example: "blood-lang.org", requires_key: false, offline: true },
  { id: "homoglyphs", category: "Recon & Brand", name: "IDN Confusable Spoofs", summary: "Generate Cyrillic/Greek/Latin IDN homoglyph spoofs with xn-- Punycode", example: "open-domain.com", requires_key: false, offline: true },
  { id: "brand-watch", category: "Recon & Brand", name: "Brand Defense Coverage", summary: "Measure defensive registration coverage across 18 core brand TLDs", example: "santai", requires_key: false, offline: false },
  { id: "cookies", category: "Recon & Brand", name: "Cookie Security Auditor", summary: "Audit Set-Cookie headers for missing Secure, HttpOnly & SameSite flags", example: "github.com", requires_key: false, offline: false },

  // 8. Offline Parsers, Encoders & Text Hygiene (8)
  { id: "psl", category: "Parsers & Hygiene", name: "Public Suffix Splitter", summary: "Split subdomain, SLD, eTLD & apex accurately including multi-part ccTLDs", example: "api.v2.toko.co.id", requires_key: false, offline: true },
  { id: "punycode", category: "Parsers & Hygiene", name: "RFC 3492 Punycode/IDN", summary: "Pure-Blood Unicode <-> ASCII (xn--) internationalized domain converter", example: "münchen.de", requires_key: false, offline: true },
  { id: "url-parse", category: "Parsers & Hygiene", name: "URL Anatomy Parser", summary: "Break any URL into scheme, host, port, path, query pairs, fragment & apex", example: "https://api.open-domain.com:8443/v1/rdap?d=wafa.st#top", requires_key: false, offline: true },
  { id: "extract", category: "Parsers & Hygiene", name: "Domain Text Extractor", summary: "Extract, normalize & deduplicate domains from messy logs or text", example: "Visit https://docs.blood-lang.org and mail@open-domain.com", requires_key: false, offline: true },
  { id: "extract-ips", category: "Parsers & Hygiene", name: "IP & CIDR Extractor", summary: "Extract & deduplicate IPv4 addresses and CIDR blocks from raw text/logs", example: "Blocked 203.0.113.10 and 10.0.0.0/24 via 1.1.1.1", requires_key: false, offline: true },
  { id: "extract-emails", category: "Parsers & Hygiene", name: "Email Extractor & Hygiene", summary: "Extract email addresses, count domains & flag disposable inbox providers", example: "ops@exa.ai, test@mailinator.com, hi@open-domain.com", requires_key: false, offline: true },
  { id: "normalize", category: "Parsers & Hygiene", name: "Bulk Domain Cleaner", summary: "Strip schemes/ports/paths, lowercase, dedupe & sort comma/space lists", example: "HTTPS://Wafa.st/, open-domain.com:443, wafa.st", requires_key: false, offline: true },
  { id: "defang", category: "Parsers & Hygiene", name: "SOC IOC Defang/Refang", summary: "Defang or refang malicious URLs/domains/IPs safely for security reports", example: "https://evil-phish.com/login", requires_key: false, offline: true },

  // 9. DevOps, Local Servers & Monitoring (5)
  { id: "serve", category: "DevOps & Servers", name: "Blood HTTP Console", summary: "Serve the full Next.js visual console + /v1/* JSON API from one binary", example: "--port 4825", requires_key: false, offline: false },
  { id: "dev-dns", category: "DevOps & Servers", name: "Wildcard-IP UDP DNS", summary: "Stateless wildcard-IP UDP DNS server (203.0.113.10.a-i.st -> 203.0.113.10)", example: "--port 5353 --suffix a-i.st", requires_key: false, offline: false },
  { id: "watch", category: "DevOps & Servers", name: "Local Drift Monitor", summary: "Save local snapshots and diff registrar, expiry, A, NS & MX changes", example: "open-domain.com", requires_key: false, offline: false },
  { id: "mcp", category: "DevOps & Servers", name: "Native MCP Server", summary: "Native Blood pkg/mcp stdio server exposing all tools to AI coding agents", example: "mcp", requires_key: false, offline: false },
  { id: "catalog", category: "DevOps & Servers", name: "108-Tool JSON Catalog", summary: "Machine-readable registry of every Open-Domain command & capability", example: "all", requires_key: false, offline: true },

  // 10. Optional Layer 2: Exa Web Intelligence (3)
  { id: "intel", category: "Exa Web Intel", name: "Exa Brand Intelligence", summary: "Live company profile, product context & news mentions (EXA_API_KEY)", example: "blood-lang.org", requires_key: true, offline: false },
  { id: "history", category: "Exa Web Intel", name: "Exa Historical Mentions", summary: "Dated web mentions & historical coverage before a cutoff date (EXA_API_KEY)", example: "open-domain.com", requires_key: true, offline: false },
  { id: "buyers", category: "Exa Web Intel", name: "Exa End-User Buyers", summary: "Discover funded companies & startups matching a domain name (EXA_API_KEY)", example: "santai.ai", requires_key: true, offline: false },
];

export const STATIC_CATALOG_RESPONSE: ToolCatalogResponse = {
  version: "0.3.0",
  total_tools: STATIC_TOOL_CATALOG.length,
  zero_key_tools: STATIC_TOOL_CATALOG.filter((t) => !t.requires_key).length,
  exa_layer_tools: STATIC_TOOL_CATALOG.filter((t) => t.requires_key).length,
  categories: TOOL_CATEGORIES,
  tools: STATIC_TOOL_CATALOG,
};
