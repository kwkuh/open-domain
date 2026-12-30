"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Check, Copy, Search, ArrowDownRight } from "lucide-react";
import {
  ArterialHeroCanvas,
  ArterialVeinDivider,
  BloodDripsCanvas,
} from "@/components/ArterialCanvases";
import {
  DomainConsole,
  type ConsoleTab,
  type ConsoleTrigger,
} from "@/components/DomainConsole";
import {
  ExaLayersSection,
  McpExplorerSection,
  SpeedBenchSection,
  ToolCatalogSection,
} from "@/components/EcosystemSections";

export default function HomePage() {
  const heroRef = useRef<HTMLElement | null>(null);
  const [darkNav, setDarkNav] = useState(false);
  const [heroQuery, setHeroQuery] = useState("exa.ai");
  const [copiedClone, setCopiedClone] = useState(false);
  const [surgeKey, setSurgeKey] = useState(0);
  const [trigger, setTrigger] = useState<ConsoleTrigger | null>(null);
  const handleQueryPulse = useCallback(() => setSurgeKey((k) => k + 1), []);

  useEffect(() => {
    const sync = () => {
      if (!heroRef.current) return;
      setDarkNav(heroRef.current.getBoundingClientRect().bottom < 72);
    };
    window.addEventListener("scroll", sync, { passive: true });
    sync();
    return () => window.removeEventListener("scroll", sync);
  }, []);

  const launchFromHero = (
    raw: string,
    explicitTab?: ConsoleTab,
    opt?: string,
    toolId?: string,
  ) => {
    const q = raw.trim() || "exa.ai";
    let inferredTab: ConsoleTab = explicitTab || "audit";
    let inferredToolId = toolId;
    if (!explicitTab) {
      if (q.includes("/") && q.includes(":")) {
        inferredTab = "runner";
        inferredToolId = "cidr-split";
      } else if (q.includes("/")) {
        inferredTab = "runner";
        inferredToolId = "cidr";
      } else if (/^\d{1,3}(\.\d{1,3}){3}$/.test(q)) {
        inferredTab = "runner";
        inferredToolId = "ip";
      } else if (q.includes(".")) {
        inferredTab = "audit";
      } else {
        inferredTab = "dotdb";
      }
    }
    setTrigger({ tab: inferredTab, query: q, opt, toolId: inferredToolId, nonce: Date.now() });
    document.getElementById("workbench")?.scrollIntoView({ behavior: "smooth" });
  };

  const launchToolFromDirectory = (toolId: string, example: string) => {
    setTrigger({
      tab: "runner",
      query: example,
      toolId,
      nonce: Date.now(),
    });
    document.getElementById("workbench")?.scrollIntoView({ behavior: "smooth" });
  };

  const cloneCmd =
    "git clone https://github.com/kwkuh/open-domain && cd open-domain && blood build -o opendomain";

  return (
    <div id="top" className="min-h-screen flex flex-col">
      {/* Sticky Topbar: Flips smoothly from Arterial Crimson to Clot-Black */}
      <header
        className={`fixed top-0 inset-x-0 z-50 border-b transition-colors duration-200 ${
          darkNav
            ? "bg-clot/95 backdrop-blur-md border-arterial/30 text-bone"
            : "bg-arterial/95 backdrop-blur-sm border-clot/20 text-clot"
        }`}
      >
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 h-14 flex items-center justify-between gap-3">
          <div className="inline-flex items-center gap-2.5 sm:gap-3.5 min-w-0">
            <a href="#top" className="inline-flex items-center gap-2 font-display text-xl tracking-wide uppercase shrink-0">
              <svg className="w-4 h-5 shrink-0" viewBox="0 0 18 24" fill="currentColor" aria-hidden="true">
                <path d="M9 1C9 1 2 10.2 2 15.2C2 19.3 5.1 22.5 9 22.5C12.9 22.5 16 19.3 16 15.2C16 10.2 9 1 9 1Z" />
              </svg>
              <span>OPEN-DOMAIN</span>
            </a>

            <a
              href="https://opendomain.id"
              target="_blank"
              rel="noopener noreferrer"
              className={`hidden sm:inline-flex items-center gap-1.5 text-[11px] font-mono font-semibold px-2 py-0.5 border transition shrink-0 ${
                darkNav
                  ? "border-bone/25 text-bone/80 hover:border-arterial hover:text-bone"
                  : "border-clot/30 text-clot/85 hover:border-clot hover:text-clot"
              }`}
            >
              <svg className="w-3 h-3 shrink-0" viewBox="0 0 32 32" fill="none" aria-hidden="true">
                <path d="M4 4H13.5V9H9V13.5H4V4Z" fill="currentColor" />
                <path d="M28 4V13.5H23V9H18.5V4H28Z" fill="currentColor" />
                <path d="M28 28H18.5V23H23V18.5H28V28Z" fill="currentColor" />
                <path d="M4 28V18.5H9V23H13.5V28H4Z" fill="currentColor" />
                <rect x="13" y="13" width="6" height="6" fill="currentColor" />
              </svg>
              <span>powered by</span>
              <span className="underline underline-offset-2 font-bold">opendomain.id</span>
              <span aria-hidden="true">↗</span>
            </a>
          </div>

          <nav className="flex items-center gap-4 sm:gap-6 text-xs sm:text-sm font-mono font-semibold" aria-label="Primary">
            <a href="#workbench" className="hover:opacity-75 transition">Workbench</a>
            <a href="#tools" className="hover:opacity-75 transition">108 Tools</a>
            <a href="#replaces" className="hidden md:inline hover:opacity-75 transition">Replaces</a>
            <a href="#speed" className="hidden sm:inline hover:opacity-75 transition">Speed</a>
            <a href="#mcp" className="hover:opacity-75 transition">24 MCP</a>
            <a href="#exa" className="hidden md:inline hover:opacity-75 transition">Exa</a>
            <a
              href="https://github.com/kwkuh/open-domain"
              target="_blank"
              rel="noopener noreferrer"
              className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition ${
                darkNav
                  ? "bg-arterial text-clot hover:bg-arterial-bright"
                  : "bg-clot text-bone hover:bg-clot/85"
              }`}
            >
              GitHub
            </a>
          </nav>
        </div>
      </header>

      <main className="flex-1">
        {/* ============================================================
            FULL-BLEED ARTERIAL CRIMSON MONUMENTAL HERO
           ============================================================ */}
        <section
          ref={heroRef}
          className="relative bg-arterial text-clot pt-24 pb-10 overflow-hidden"
        >
          <ArterialHeroCanvas />

          <div className="relative z-10 max-w-[1280px] mx-auto px-5 sm:px-8">
            <div className="flex flex-wrap items-center gap-3 text-xs font-mono font-bold tracking-wider uppercase mb-5">
              <span className="bg-clot text-bone px-2.5 py-1">BUILT IN BLOOD 0.0.23</span>
              <a
                href="https://opendomain.id"
                target="_blank"
                rel="noopener noreferrer"
                className="sm:hidden inline-flex items-center gap-1.5 border border-clot/40 px-2 py-0.5 text-[11px] normal-case tracking-normal text-clot hover:bg-clot hover:text-bone transition"
              >
                <svg className="w-3 h-3 shrink-0" viewBox="0 0 32 32" fill="none" aria-hidden="true">
                  <path d="M4 4H13.5V9H9V13.5H4V4Z" fill="currentColor" />
                  <path d="M28 4V13.5H23V9H18.5V4H28Z" fill="currentColor" />
                  <path d="M28 28H18.5V23H23V18.5H28V28Z" fill="currentColor" />
                  <path d="M4 28V18.5H9V23H13.5V28H4Z" fill="currentColor" />
                  <rect x="13" y="13" width="6" height="6" fill="currentColor" />
                </svg>
                <span>powered by</span>
                <span className="underline underline-offset-2 font-bold">opendomain.id</span>
                <span aria-hidden="true">↗</span>
              </a>
              <span className="text-clot/90">108 OPEN-SOURCE TOOLS · 105 ZERO-KEY · MIT LICENSE</span>
            </div>

            {/* Monumental Anton Wordmark + Viscous Gravity Blood Drips */}
            <div className="mb-6">
              <h1 className="font-display text-[clamp(56px,12.2vw,166px)] leading-[0.87] tracking-[0.01em] uppercase text-clot drop-shadow-[0_12px_0_rgba(8,6,8,0.14)] select-none">
                OPEN
                <span className="text-bone [text-shadow:4px_4px_0_#080608]">-</span>
                DOMAIN
              </h1>
              <BloodDripsCanvas />
            </div>

            {/* Split Value Prop + Instant Hero Domain Command Bar */}
            <div className="grid grid-cols-1 lg:grid-cols-[1.12fr_0.88fr] gap-8 items-end mb-9">
              <div className="space-y-5">
                <p className="text-base sm:text-lg font-medium leading-relaxed text-[#140507] max-w-[58ch]">
                  The <strong className="text-clot font-bold">108-tool open-source domain intelligence engine</strong> in one{" "}
                  <strong className="text-clot font-bold">3.7 MB native Blood binary</strong>. Authoritative RDAP/WHOIS, global DNS &amp; DNSSEC, email security, HTTP/CSP headers, hosting/ASN/BGP/subnets, takeover recon, aftermarket pricing, valuation, and cross-TLD scans that fragmented SaaS tools charge{" "}
                  <mark className="od-stamp-dark bg-transparent">$500+/mo</mark> for.
                </p>

                {/* Instant Hero Command Search -> Launches Visual Workbench */}
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    launchFromHero(heroQuery);
                  }}
                  className="bg-clot border-2 border-clot p-1.5 flex items-center gap-2 shadow-[7px_7px_0_rgba(8,6,8,0.34)] max-w-xl"
                >
                  <Search className="w-4 h-4 text-arterial ml-2.5 shrink-0" />
                  <input
                    type="text"
                    value={heroQuery}
                    onChange={(e) => setHeroQuery(e.target.value)}
                    placeholder="Inspect any domain (exa.ai), IP/CIDR (10.0.0.0/24), or keyword..."
                    className="flex-1 bg-transparent text-bone font-mono text-sm placeholder:text-serum/70 focus:outline-none py-2 px-1 min-w-0"
                  />
                  <button
                    type="submit"
                    className="inline-flex items-center gap-1.5 bg-arterial hover:bg-arterial-bright text-clot font-mono text-xs sm:text-sm font-bold px-4 py-2 transition cursor-pointer shrink-0"
                  >
                    Inspect <ArrowDownRight className="w-4 h-4" />
                  </button>
                </form>

                <div className="flex flex-wrap items-center gap-1.5 text-xs font-mono font-bold text-clot/90">
                  <span>Try live:</span>
                  {(
                    [
                      ["exa.ai", "audit", undefined, undefined],
                      ["github.com", "hosting", undefined, undefined],
                      ["wafa.st", "rdap", undefined, undefined],
                      ["wafast.com", "market", undefined, undefined],
                      ["blood-lang.org", "dns", "A", undefined],
                      ["santai", "dotdb", "fast", undefined],
                    ] as [string, ConsoleTab, string | undefined, string | undefined][]
                  ).map(([q, tab, opt, tid]) => (
                    <button
                      key={`${q}-${tab}`}
                      type="button"
                      onClick={() => {
                        setHeroQuery(q);
                        launchFromHero(q, tab, opt, tid);
                      }}
                      className="px-2 py-0.5 bg-clot/12 hover:bg-clot hover:text-bone border border-clot/30 transition cursor-pointer"
                    >
                      {q}
                    </button>
                  ))}
                </div>
              </div>

              {/* Right Column: Install Command + CTAs */}
              <div className="space-y-3">
                <div className="bg-clot text-bone border-2 border-clot px-3.5 py-3 flex items-center justify-between gap-3 shadow-[6px_6px_0_rgba(8,6,8,0.34)]">
                  <div className="flex items-center gap-2 min-w-0 overflow-x-auto no-scrollbar font-mono text-xs">
                    <span className="text-arterial-bright font-bold shrink-0">$</span>
                    <code className="whitespace-nowrap">git clone github.com/kwkuh/open-domain &amp;&amp; blood build</code>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      navigator.clipboard?.writeText(cloneCmd);
                      setCopiedClone(true);
                      setTimeout(() => setCopiedClone(false), 1400);
                    }}
                    className="shrink-0 inline-flex items-center gap-1 px-2.5 py-1 bg-vein border border-white/20 hover:border-arterial text-bone font-mono text-[11px] cursor-pointer transition"
                  >
                    {copiedClone ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                    {copiedClone ? "Copied" : "Copy"}
                  </button>
                </div>

                <div className="flex flex-wrap gap-3">
                  <a
                    href="#workbench"
                    className="px-5 py-2.5 bg-clot text-bone hover:bg-clot/90 font-mono text-xs sm:text-sm font-bold border-2 border-clot transition"
                  >
                    Open 108-Tool Workbench
                  </a>
                  <a
                    href="https://github.com/kwkuh/open-domain"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-5 py-2.5 bg-transparent text-clot hover:bg-clot/10 font-mono text-xs sm:text-sm font-bold border-2 border-clot transition"
                  >
                    View Source on GitHub
                  </a>
                </div>
              </div>
            </div>

            {/* 4 Hard Fact Blocks */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 pt-4 border-t-2 border-clot/25 font-mono">
              <div>
                <div className="text-[11px] uppercase font-bold text-clot/75">Verified Binary</div>
                <div className="text-base sm:text-lg font-bold text-clot">3.7 MB Native</div>
              </div>
              <div>
                <div className="text-[11px] uppercase font-bold text-clot/75">Complete Suite</div>
                <div className="text-base sm:text-lg font-bold text-clot">108 Real Tools</div>
              </div>
              <div>
                <div className="text-[11px] uppercase font-bold text-clot/75">Zero Lock-In</div>
                <div className="text-base sm:text-lg font-bold text-clot">105 Zero-Key + 3 Exa</div>
              </div>
              <div>
                <div className="text-[11px] uppercase font-bold text-clot/75">Agent Surface</div>
                <div className="text-base sm:text-lg font-bold text-clot">24 Native MCP Tools</div>
              </div>
            </div>
          </div>
        </section>

        {/* Organic Dripping Arterial Edge into Clot-Black */}
        <div className="w-full h-[64px] bg-clot overflow-hidden leading-none" aria-hidden="true">
          <svg viewBox="0 0 1440 72" preserveAspectRatio="none" className="w-full h-full block">
            <path
              fill="#e5162c"
              d="M0,0 L1440,0 L1440,12 C1390,12 1378,52 1356,52 C1334,52 1330,14 1280,14 C1218,14 1212,42 1196,42 C1180,42 1176,10 1110,10 C1050,10 1044,64 1022,64 C1000,64 996,15 930,15 C875,15 868,36 854,36 C840,36 832,12 764,12 C704,12 696,58 676,58 C656,58 652,14 590,14 C536,14 528,44 514,44 C500,44 494,11 428,11 C364,11 358,68 336,68 C314,68 308,15 244,15 C192,15 184,38 170,38 C156,38 150,12 96,12 C54,12 46,50 28,50 C14,50 10,18 0,18 Z"
            />
          </svg>
        </div>

        {/* Interactive 108-Tool Visual Workbench */}
        <DomainConsole
          externalTrigger={trigger}
          onQueryPulse={handleQueryPulse}
        />

        {/* Animated Branching Arterial Vein Divider */}
        <ArterialVeinDivider surgeKey={surgeKey} />

        {/* Interactive 108-Tool Directory + Paid SaaS Replaced */}
        <ToolCatalogSection onRunTool={launchToolFromDirectory} />

        {/* Verified Speed + Calibration */}
        <SpeedBenchSection />

        {/* Interactive 24-Tool MCP Explorer */}
        <McpExplorerSection />

        {/* Two-Layer Zero Lock-In + Exa */}
        <ExaLayersSection />
      </main>

      <footer className="bg-clot border-t border-arterial/20 py-8">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 flex flex-wrap items-center justify-between gap-4 text-xs font-mono text-serum">
          <div>
            <strong className="text-bone">OPEN-DOMAIN</strong> · MIT License · Built in{" "}
            <a href="https://blood-lang.org" target="_blank" rel="noopener noreferrer" className="text-bone hover:text-arterial-bright underline underline-offset-2">
              Blood
            </a>{" "}
            by{" "}
            <a href="https://github.com/kwkuh" target="_blank" rel="noopener noreferrer" className="text-bone hover:text-arterial-bright underline underline-offset-2">
              Kukuh Laksana
            </a>
          </div>
          <div className="flex flex-wrap items-center gap-5">
            <a href="https://github.com/kwkuh/open-domain" target="_blank" rel="noopener noreferrer" className="hover:text-bone transition">GitHub</a>
            <a href="https://github.com/kwkuh/open-domain/blob/main/SKILL.md" target="_blank" rel="noopener noreferrer" className="hover:text-bone transition">SKILL.md</a>
            <a href="/llms.txt" className="hover:text-bone transition">llms.txt</a>
            <a href="https://exa.ai/oss" target="_blank" rel="noopener noreferrer" className="hover:text-bone transition">Exa OSS</a>
            <a href="https://blood-lang.org" target="_blank" rel="noopener noreferrer" className="hover:text-bone transition">Blood Lang</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
