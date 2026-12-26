"use client";

import { useMemo, useState } from "react";
import { Check, Copy, Cpu, ExternalLink, Layers, Play, Search, Sparkles, Terminal } from "lucide-react";
import { STATIC_TOOL_CATALOG, TOOL_CATEGORIES } from "@/lib/tool-catalog";

const MCP_TOOLS: { name: string; desc: string; layer: "core" | "exa" }[] = [
  { name: "domain_tool_catalog", desc: "List all 108 Open-Domain tools across 10 categories with examples and key requirements", layer: "core" },
  { name: "domain_tool_run", desc: "Execute ANY of the 108 tools (appraise, dns-all, spf-tree, takeover, csp, cidr-split, ipv6-expand, defang, etc.)", layer: "core" },
  { name: "domain_audit", desc: "Full 360-degree A+..F security & health scorecard (RDAP + DNS + DNSSEC + Mail + Web)", layer: "core" },
  { name: "domain_rdap", desc: "Authoritative RDAP + anti-trap WHOIS + EPP lifecycle phase & gTLD drop window", layer: "core" },
  { name: "domain_phase", desc: "8-phase lifecycle classifier + ICANN gTLD drop window estimate", layer: "core" },
  { name: "domain_dns", desc: "DoH record lookup (A/AAAA/MX/NS/TXT/CNAME/SOA/CAA/DS/DNSKEY + DNSSEC AD)", layer: "core" },
  { name: "domain_propagation", desc: "Concurrent 6-resolver propagation with /24 IPv4 & /48 IPv6 pool matching", layer: "core" },
  { name: "domain_mail_audit", desc: "MX, SPF (10-lookup), DMARC, 14-selector DKIM, MTA-STS, TLS-RPT, BIMI, RBL", layer: "core" },
  { name: "domain_web_inspect", desc: "Redirects, TTFB, 6 security headers, tech signals, robots/sitemap/llms/security.txt", layer: "core" },
  { name: "domain_hosting", desc: "Hosting, CDN, origin masking, Team Cymru ASN, direct RIR RDAP, DNS & Email", layer: "core" },
  { name: "domain_site_status", desc: "Live site classification: active, parked, for-sale, or inactive + reason", layer: "core" },
  { name: "domain_aftermarket", desc: "Live Afternic/Sedo USD pricing + 15-marketplace passive footprint detector", layer: "core" },
  { name: "domain_dotdb", desc: "Calibrated ~2,519-TLD IANA + PSL cross-TLD check + Spec 5 reserved + domain hacks", layer: "core" },
  { name: "domain_reserved", desc: "Offline ICANN Spec 5 reserved-name check (country, 1/2-char, tagged, ICANN labels)", layer: "core" },
  { name: "domain_check_bulk", desc: "Bulk availability, registration & Spec 5 reservation scanner", layer: "core" },
  { name: "domain_subdomains", desc: "Passive Certificate Transparency subdomain discovery via crt.sh", layer: "core" },
  { name: "domain_archive", desc: "Wayback Machine CDX snapshot timeline & spam risk signals", layer: "core" },
  { name: "domain_ip_asn", desc: "IPv4 resolution, reverse PTR, Team Cymru ASN & BGP prefix", layer: "core" },
  { name: "domain_psl_punycode", desc: "Offline Public Suffix List eTLD+1 split & RFC 3492 IDN conversion", layer: "core" },
  { name: "domain_permutations", desc: "Offline dnstwist typosquatting & homoglyph generator", layer: "core" },
  { name: "domain_lookalike_check", desc: "Generate brand lookalikes & check live which ones are registered", layer: "core" },
  { name: "domain_hacks", desc: "Generate domain hacks across 80+ TLDs", layer: "core" },
  { name: "domain_cidr", desc: "Offline IPv4 CIDR / subnet calculator & RFC scope", layer: "core" },
  { name: "domain_intel_exa", desc: "Optional Layer 2 live web & brand intelligence via Exa (requires EXA_API_KEY)", layer: "exa" },
];

function CopyButton({ text, label = "Copy" }: { text: string; label?: string }) {
  const [done, setDone] = useState(false);
  return (
    <button
      type="button"
      onClick={() => {
        navigator.clipboard?.writeText(text);
        setDone(true);
        setTimeout(() => setDone(false), 1400);
      }}
      className="inline-flex items-center gap-1.5 px-2.5 py-1 text-[11px] font-mono bg-clot border border-white/15 hover:border-arterial text-bone rounded-xs transition cursor-pointer shrink-0"
    >
      {done ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
      {done ? "Copied" : label}
    </button>
  );
}

export function SpeedBenchSection() {
  return (
    <section id="speed" className="bg-[#0b0608] border-b border-arterial/20">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-16 sm:py-20 grid grid-cols-1 lg:grid-cols-[260px_minmax(0,1fr)] gap-10">
        <div>
          <span className="od-stamp-crimson text-xs font-mono uppercase tracking-wider mb-3">
            Verified
          </span>
          <h2 className="font-display text-4xl text-bone uppercase tracking-wide mt-2">
            Blood-Native Speed
          </h2>
          <p className="text-sm text-serum mt-3 leading-relaxed">
            Measured directly on the compiled Apple Silicon{" "}
            <code className="px-1.5 py-0.5 bg-arterial/15 border border-arterial/30 text-bone text-xs font-mono rounded-xs">
              ./opendomain
            </code>{" "}
            binary. Concurrent keep-alive DoH &amp; HTTP via{" "}
            <code className="px-1.5 py-0.5 bg-arterial/15 border border-arterial/30 text-bone text-xs font-mono rounded-xs">
              http.Client.Reactor
            </code>{" "}
            with zero JVM, Node.js, or Python runtime tax.
          </p>
        </div>

        <div className="space-y-4">
          <div className="bg-vein border border-arterial/40 p-4 rounded-sm space-y-2">
            <div className="flex flex-wrap justify-between gap-2 text-sm font-mono">
              <span className="font-bold text-bone">opendomain v0.3.0 (Blood 0.0.23 native binary)</span>
              <span className="text-arterial-bright font-bold">~5 ms cold CLI · 3.7 MB</span>
            </div>
            <div className="h-3 bg-clot border border-white/10 rounded-xs overflow-hidden">
              <div className="h-full bg-arterial w-[6%]" />
            </div>
            <p className="text-xs font-mono text-serum">
              One binary ships all 108 domain, DNS, RDAP, email, web security, hosting/BGP, subnet, recon, aftermarket, parser, HTTP console, UDP dev-dns &amp; 24-tool MCP capabilities.
            </p>
          </div>

          <div className="bg-vein border border-white/10 p-4 rounded-sm space-y-2">
            <div className="flex flex-wrap justify-between gap-2 text-sm font-mono">
              <span className="text-bone">Node.js / npx MCP + CLI domain wrappers</span>
              <span className="text-serum">140 to 420 ms boot · 95+ MB runtime</span>
            </div>
            <div className="h-3 bg-clot border border-white/10 rounded-xs overflow-hidden">
              <div className="h-full bg-white/25 w-[60%]" />
            </div>
          </div>

          <div className="bg-vein border border-white/10 p-4 rounded-sm space-y-2">
            <div className="flex flex-wrap justify-between gap-2 text-sm font-mono">
              <span className="text-bone">Python recon scripts (dnstwist / checkdmarc)</span>
              <span className="text-serum">180 to 650 ms boot · multi-package venv</span>
            </div>
            <div className="h-3 bg-clot border border-white/10 rounded-xs overflow-hidden">
              <div className="h-full bg-white/20 w-[90%]" />
            </div>
          </div>

          {/* Live Calibration Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
            <div className="bg-clot border border-arterial/30 p-3.5 rounded-sm font-mono">
              <div className="text-[11px] text-serum">Complete Coverage</div>
              <div className="font-display text-3xl text-arterial-bright mt-0.5">108 TOOLS</div>
              <div className="text-[11px] text-serum mt-1">10 categories · 105 zero-key + 3 Exa</div>
            </div>
            <div className="bg-clot border border-arterial/30 p-3.5 rounded-sm font-mono">
              <div className="text-[11px] text-serum">Live Cross-TLD Calibration</div>
              <div className="font-display text-3xl text-arterial-bright mt-0.5">2,519 TLDs</div>
              <div className="text-[11px] text-serum mt-1">santai: 89 taken · wafa: 111 taken</div>
            </div>
            <div className="bg-clot border border-emerald-500/30 p-3.5 rounded-sm font-mono">
              <div className="text-[11px] text-serum">Deterministic CI Suite</div>
              <div className="font-display text-3xl text-emerald-400 mt-0.5">18 / 18 PASS</div>
              <div className="text-[11px] text-serum mt-1">100% offline via http.Client.Stub + MemFs</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function ToolCatalogSection({
  onRunTool,
}: {
  onRunTool?: (toolId: string, example: string) => void;
}) {
  const [cat, setCat] = useState<string>("All");
  const [search, setSearch] = useState<string>("");

  const visible = useMemo(() => {
    const q = search.trim().toLowerCase();
    return STATIC_TOOL_CATALOG.filter((t) => {
      if (cat !== "All" && t.category !== cat) return false;
      if (!q) return true;
      return (
        t.id.toLowerCase().includes(q) ||
        t.name.toLowerCase().includes(q) ||
        t.summary.toLowerCase().includes(q) ||
        t.category.toLowerCase().includes(q)
      );
    });
  }, [cat, search]);

  return (
    <section id="tools" className="od-arterial-glow border-b border-arterial/20">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-16 sm:py-20 space-y-12">
        <div className="space-y-5">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <span className="od-stamp-crimson text-xs font-mono uppercase tracking-wider mb-3">
                Complete 108-Tool Arsenal
              </span>
              <h2 className="font-display text-4xl sm:text-5xl text-bone uppercase tracking-wide mt-2">
                All 108 Open-Source Tools
              </h2>
              <p className="text-sm sm:text-base text-serum max-w-2xl mt-2">
                Every registration, DNS, email, web security, BGP/subnet, recon, takeover, aftermarket, valuation, and text-hygiene tool in one unified CLI, HTTP API, and MCP binary. Click{" "}
                <strong className="text-bone">Run Live</strong> on any card to execute it in the workbench above.
              </p>
            </div>

            <div className="relative">
              <Search className="w-4 h-4 text-serum absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search 108 tools (spf, takeover, bgp...)"
                className="bg-vein border border-arterial/35 pl-9 pr-3 py-2 text-xs sm:text-sm font-mono text-bone placeholder:text-serum/60 focus:outline-none focus:border-arterial rounded-xs w-72"
              />
            </div>
          </div>

          {/* 10 Category Filter Tabs */}
          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => setCat("All")}
              className={`px-3 py-1.5 text-xs font-mono border rounded-xs transition cursor-pointer ${
                cat === "All"
                  ? "bg-arterial text-clot border-arterial font-bold"
                  : "bg-vein text-serum border-white/10 hover:text-bone hover:border-arterial/40"
              }`}
            >
              All ({STATIC_TOOL_CATALOG.length})
            </button>
            {TOOL_CATEGORIES.map((c) => {
              const count = STATIC_TOOL_CATALOG.filter((t) => t.category === c).length;
              return (
                <button
                  key={c}
                  type="button"
                  onClick={() => setCat(c)}
                  className={`px-3 py-1.5 text-xs font-mono border rounded-xs transition cursor-pointer ${
                    cat === c
                      ? "bg-arterial text-clot border-arterial font-bold"
                      : "bg-vein text-serum border-white/10 hover:text-bone hover:border-arterial/40"
                  }`}
                >
                  {c} ({count})
                </button>
              );
            })}
          </div>
        </div>

        {/* Full Interactive 108-Tool Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {visible.map((t) => {
            const exampleCmd = `opendomain ${t.id} ${t.example}`;
            return (
              <div
                key={t.id}
                className="bg-vein border border-white/10 hover:border-arterial/55 p-4 rounded-sm flex flex-col justify-between gap-3 transition"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <code className="text-xs font-mono font-bold text-arterial-bright">
                          {t.id}
                        </code>
                        <span className="text-[10px] font-mono px-1.5 py-0.5 bg-clot border border-white/10 text-serum rounded-xs">
                          {t.category}
                        </span>
                      </div>
                      <h3 className="text-sm font-bold text-bone mt-1.5">{t.name}</h3>
                    </div>
                    <span
                      className={`shrink-0 px-1.5 py-0.5 text-[10px] font-mono font-bold rounded-xs border ${
                        t.requires_key
                          ? "bg-amber-500/15 border-amber-500/40 text-amber-300"
                          : t.offline
                          ? "bg-emerald-500/12 border-emerald-500/35 text-emerald-300"
                          : "bg-clot border-white/15 text-serum"
                      }`}
                    >
                      {t.requires_key ? "EXA KEY" : t.offline ? "OFFLINE" : "ZERO KEY"}
                    </span>
                  </div>
                  <p className="text-xs text-serum mt-2 leading-relaxed">{t.summary}</p>
                </div>

                <div className="pt-2.5 border-t border-white/8 flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => onRunTool?.(t.id, t.example)}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 text-[11px] font-mono font-bold bg-arterial/15 hover:bg-arterial text-arterial-bright hover:text-clot border border-arterial/40 rounded-xs transition cursor-pointer"
                  >
                    <Play className="w-3 h-3 fill-current" /> Run Live
                  </button>
                  <CopyButton text={exampleCmd} label="CLI" />
                </div>
              </div>
            );
          })}
        </div>

        {/* Paid SaaS Replaced Table */}
        <div id="replaces" className="pt-4">
          <h3 className="font-display text-3xl text-bone uppercase tracking-wide mb-4">
            Paid Domain &amp; Security SaaS Replaced ($500+/mo to $0)
          </h3>
          <div className="border border-arterial/30 bg-vein rounded-sm overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead>
                <tr className="bg-[#17080b] border-b border-arterial/30 font-mono text-xs text-serum uppercase">
                  <th className="py-3 px-4">Paid Tool / SaaS Category</th>
                  <th className="py-3 px-4">Typical Cost</th>
                  <th className="py-3 px-4">Open-Domain Commands</th>
                  <th className="py-3 px-4">Open Protocol / Native Engine</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/8 font-mono text-xs">
                {[
                  ["WhoisXML / DomainIQ / WHOIS APIs", "$30 to $2,999/mo", "rdap, whois, phase, drop, epp, reserved", "Cached IANA RDAP + anti-trap port-43 WHOIS + ICANN Spec 5"],
                  ["MXToolbox / dmarcian / EasyDMARC", "$50 to $129/mo", "mail, spf-tree, dmarc, dkim, mta-sts, bimi, dane, rbl", "DoH TXT + recursive RFC 7208 SPF + 14 DKIM selectors + DNSBLs"],
                  ["Hardenize / SecurityHeaders / Web-Check", "$100+/mo", "audit, web, csp, headers, cors, well-known, cookies", "Native Blood HTTPS client + CSP/CORS/cookie/header grading"],
                  ["SecurityTrails / Subfinder / SpamZilla", "$37/mo to $11k/yr", "subs, sub-probe, takeover, archive, homoglyphs, twist", "crt.sh CT logs + 48-host DoH probe + dangling CNAME + Wayback CDX"],
                  ["DNSChecker / WhatsMyDNS / DNSPerf", "$19 to $99/mo", "dns-all, prop, diff, dnssec, https-rr, zone-gen, doh-bench", "6-resolver concurrent DoH with /24 & /48 pool awareness"],
                  ["DotDB / EstiBot / Aftermarket Trackers", "$13 to $100/mo", "dotdb, aftermarket, afternic, sedo, appraise, pronounce", "~2,519 IANA+PSL TLDs + live Afternic/Sedo API + CVCV scorer"],
                  ["WhoIsHostingThis / IPInfo / BGP Tools", "Usage quotas", "hosting, ip, asn, bgp, ip-rdap, cidr-split, ipv6-expand", "CNAME + Headers + Team Cymru DoH ASN + direct RIR IP RDAP"],
                  ["ViewDNS Monitor / CyberChef / sslip.io", "$49+/mo", "watch, defang, extract-ips, extract-emails, dev-dns, serve", "Local drift snapshots + SOC IOC hygiene + Blood UDP wildcard DNS"],
                ].map(([saas, price, cmd, src]) => (
                  <tr key={saas} className="hover:bg-arterial/6">
                    <td className="py-3 px-4 font-sans font-semibold text-bone">{saas}</td>
                    <td className="py-3 px-4 text-arterial-bright font-semibold whitespace-nowrap">{price}</td>
                    <td className="py-3 px-4 text-bone">{cmd}</td>
                    <td className="py-3 px-4 text-serum font-sans">{src}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}

export function McpExplorerSection() {
  const [selected, setSelected] = useState(MCP_TOOLS[0]);

  const mcpJson = `{
  "mcpServers": {
    "open-domain": {
      "command": "opendomain",
      "args": ["mcp"],
      "env": {
        "EXA_API_KEY": ""
      }
    }
  }
}`;

  return (
    <section id="mcp" className="bg-[#0b0608] border-b border-arterial/20">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-16 sm:py-20 grid grid-cols-1 lg:grid-cols-[260px_minmax(0,1fr)] gap-10">
        <div>
          <span className="od-stamp-crimson text-xs font-mono uppercase tracking-wider mb-3">
            Agent-Native
          </span>
          <h2 className="font-display text-4xl text-bone uppercase tracking-wide mt-2">
            24 Native MCP Tools
          </h2>
          <p className="text-sm text-serum mt-3 leading-relaxed">
            Built on Blood&apos;s first-party{" "}
            <code className="px-1.5 py-0.5 bg-arterial/15 border border-arterial/30 text-bone text-xs font-mono rounded-xs">
              pkg/mcp
            </code>{" "}
            over stdio with zero Node.js or Python overhead. Includes{" "}
            <code className="text-xs font-mono text-bone">domain_tool_catalog</code> and{" "}
            <code className="text-xs font-mono text-bone">domain_tool_run</code> so any AI agent can invoke all 108 tools natively.
          </p>
        </div>

        <div className="space-y-5">
          {/* Interactive 24-Tool Pill Grid */}
          <div className="bg-vein border border-arterial/30 p-4 rounded-sm space-y-4">
            <div className="flex flex-wrap gap-1.5">
              {MCP_TOOLS.map((t) => {
                const active = selected.name === t.name;
                return (
                  <button
                    key={t.name}
                    type="button"
                    onClick={() => setSelected(t)}
                    className={`px-2.5 py-1.5 text-xs font-mono rounded-xs border transition cursor-pointer ${
                      active
                        ? "bg-arterial text-clot border-arterial font-bold"
                        : t.layer === "exa"
                        ? "bg-clot border-amber-500/40 text-amber-300 hover:border-amber-400"
                        : "bg-clot border-white/12 text-bone/85 hover:border-arterial/50"
                    }`}
                  >
                    {t.name}
                  </button>
                );
              })}
            </div>

            <div className="bg-clot border border-white/10 p-4 rounded-xs flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="flex items-center gap-2 flex-wrap">
                  <Cpu className="w-4 h-4 text-arterial" />
                  <span className="font-mono font-bold text-sm text-bone">{selected.name}</span>
                  <span
                    className={`px-2 py-0.5 text-[10px] font-mono uppercase font-bold rounded-xs ${
                      selected.layer === "exa"
                        ? "bg-amber-500/20 text-amber-300 border border-amber-500/40"
                        : "bg-emerald-500/15 text-emerald-300 border border-emerald-500/35"
                    }`}
                  >
                    {selected.layer === "exa" ? "Layer 2 · EXA_API_KEY" : "Layer 1 · Zero API Key"}
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-serum mt-1.5">{selected.desc}</p>
              </div>
            </div>
          </div>

          {/* Drop-in MCP Config Card */}
          <div className="bg-vein border border-white/15 rounded-sm overflow-hidden">
            <div className="px-4 py-2.5 bg-[#17080b] border-b border-white/10 flex items-center justify-between text-xs font-mono text-serum">
              <span className="flex items-center gap-2">
                <Terminal className="w-3.5 h-3.5 text-arterial" />
                mcp.json (OpenCode / Claude Code / Antigravity / Cursor)
              </span>
              <CopyButton text={mcpJson} label="Copy JSON" />
            </div>
            <pre className="p-4 text-xs font-mono text-bone overflow-x-auto leading-relaxed">{mcpJson}</pre>
          </div>
        </div>
      </div>
    </section>
  );
}

export function ExaLayersSection() {
  return (
    <section id="exa" className="od-arterial-glow border-b border-arterial/20">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-16 sm:py-20 grid grid-cols-1 lg:grid-cols-[260px_minmax(0,1fr)] gap-10">
        <div>
          <span className="od-stamp-crimson text-xs font-mono uppercase tracking-wider mb-3">
            Two-Layer Design
          </span>
          <h2 className="font-display text-4xl text-bone uppercase tracking-wide mt-2">
            Zero Lock-In + Exa Power-Up
          </h2>
          <p className="text-sm text-serum mt-3 leading-relaxed">
            Core domain tools stay 100% open-source and free forever. When you want live web research layered on top of RDAP, DNS, security audits, and aftermarket data, Exa is built in as our default search provider.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-vein border border-white/15 p-6 rounded-sm space-y-3">
            <div className="inline-flex items-center gap-1.5 text-xs font-mono uppercase text-emerald-400 font-bold">
              <Layers className="w-3.5 h-3.5" /> Layer 1 · Core (Always Free)
            </div>
            <h3 className="font-display text-3xl text-bone uppercase tracking-wide">
              105 Standalone Zero-Key Tools
            </h3>
            <ul className="space-y-2 text-sm text-serum">
              <li>All 105 Registration, DNS, Email Security, Web/CSP, Hosting/BGP/Subnet, Recon/Takeover, Aftermarket, Valuation, Cross-TLD, Parser &amp; DevOps tools work with <strong className="text-bone">zero API keys</strong>.</li>
              <li>23 standalone native MCP tools (including the universal 108-tool runner) run locally with zero telemetry.</li>
              <li>Ships as a clean Blood package (<code className="text-xs font-mono text-bone">package.blood</code>) + <code className="text-xs font-mono text-bone">SKILL.md</code>.</li>
            </ul>
          </div>

          <div className="bg-gradient-to-br from-arterial/16 via-vein to-clot border-2 border-arterial/60 p-6 rounded-sm space-y-3">
            <div className="inline-flex items-center gap-1.5 text-xs font-mono uppercase text-arterial-bright font-bold">
              <Sparkles className="w-3.5 h-3.5" /> Layer 2 · Default Web Search
            </div>
            <h3 className="font-display text-3xl text-bone uppercase tracking-wide">
              Web Intelligence by{" "}
              <a href="https://exa.ai/oss" target="_blank" rel="noopener noreferrer" className="underline decoration-arterial underline-offset-4 hover:text-arterial-bright">
                Exa
              </a>
            </h3>
            <ul className="space-y-2 text-sm text-serum">
              <li>Set <code className="text-xs font-mono text-bone">EXA_API_KEY</code> to unlock <code className="text-xs font-mono text-bone">intel</code>, <code className="text-xs font-mono text-bone">history</code>, and <code className="text-xs font-mono text-bone">buyers</code>.</li>
              <li>Unlocks the 24th MCP tool (<code className="text-xs font-mono text-bone">domain_intel_exa</code>) for autonomous brand &amp; end-user buyer research.</li>
              <li>
                Built for the{" "}
                <a href="https://exa.ai/oss" target="_blank" rel="noopener noreferrer" className="text-arterial-bright font-semibold inline-flex items-center gap-1 hover:underline">
                  Exa for Open Source <ExternalLink className="w-3 h-3" />
                </a>{" "}
                ecosystem.
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
