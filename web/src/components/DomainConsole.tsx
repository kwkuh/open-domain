"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Copy,
  Check,
  Code2,
  LayoutGrid,
  Loader2,
  Play,
  Search,
  Terminal,
  Zap,
  Layers,
} from "lucide-react";
import {
  checkBloodHealth,
  fetchAftermarket,
  fetchCatalog,
  fetchDotDb,
  fetchFullAudit,
  fetchHosting,
  fetchMail,
  fetchPropagation,
  fetchRdap,
  fetchWebInspect,
  runUniversalTool,
  STATIC_CATALOG_RESPONSE,
  type DotDbResult,
  type RdapResult,
  type AftermarketResult,
  type HostingResult,
  type PropagationResult,
  type MailAuditResult,
  type FullAuditResult,
  type WebInspectResult,
  type ToolRunOutput,
  type ToolCatalogResponse,
  type ToolCatalogEntry,
} from "@/lib/domain-client";
import {
  AftermarketVisual,
  DnsPropVisual,
  DotDbVisual,
  ErrorBanner,
  FullAuditVisual,
  HostingVisual,
  MailAuditVisual,
  RdapPhaseVisual,
  UniversalToolVisual,
  WebInspectVisual,
} from "./ConsoleViews";

export type ConsoleTab =
  | "audit"
  | "runner"
  | "dns"
  | "rdap"
  | "mail"
  | "hosting"
  | "web"
  | "market"
  | "dotdb";

export interface ConsoleTrigger {
  tab: ConsoleTab;
  query: string;
  opt?: string;
  toolId?: string;
  nonce: number;
}

interface TabDef {
  id: ConsoleTab;
  label: string;
  defaultVal: string;
  placeholder: string;
  options?: { value: string; label: string }[];
  cli: (v: string, opt: string, toolId: string) => string;
}

const TAB_DEFS: TabDef[] = [
  {
    id: "audit",
    label: "360 Audit",
    defaultVal: "exa.ai",
    placeholder: "exa.ai (try: github.com, blood-lang.org, open-domain.com)",
    cli: (v) => `opendomain audit ${v || "exa.ai"} --json`,
  },
  {
    id: "runner",
    label: "All 108 Tools",
    defaultVal: "wafa.st",
    placeholder: "Enter domain, IP, CIDR, URL, keyword, or log text...",
    cli: (v, _opt, toolId) => `opendomain ${toolId || "appraise"} ${v || "wafa.st"} --json`,
  },
  {
    id: "dns",
    label: "DNS & Prop",
    defaultVal: "blood-lang.org",
    placeholder: "blood-lang.org",
    options: [
      { value: "A", label: "A" },
      { value: "AAAA", label: "AAAA" },
      { value: "MX", label: "MX" },
      { value: "NS", label: "NS" },
      { value: "TXT", label: "TXT" },
      { value: "CNAME", label: "CNAME" },
      { value: "SOA", label: "SOA" },
      { value: "CAA", label: "CAA" },
    ],
    cli: (v, opt) => `opendomain prop ${v || "blood-lang.org"} ${opt || "A"} --json`,
  },
  {
    id: "rdap",
    label: "RDAP + Phase",
    defaultVal: "wafa.st",
    placeholder: "wafa.st (try: santai.ai, open-domain.com)",
    cli: (v) => `opendomain rdap ${v || "wafa.st"} --json`,
  },
  {
    id: "mail",
    label: "Mail Security",
    defaultVal: "exa.ai",
    placeholder: "exa.ai (try: github.com, gmail.com)",
    cli: (v) => `opendomain mail ${v || "exa.ai"} --json`,
  },
  {
    id: "hosting",
    label: "Hosting & ASN",
    defaultVal: "github.com",
    placeholder: "github.com (try: blood-lang.org, exa.ai)",
    cli: (v) => `opendomain hosting ${v || "github.com"} --json`,
  },
  {
    id: "web",
    label: "Web & Headers",
    defaultVal: "exa.ai",
    placeholder: "exa.ai (try: github.com, cloudflare.com)",
    cli: (v) => `opendomain web ${v || "exa.ai"} --json`,
  },
  {
    id: "market",
    label: "Aftermarket",
    defaultVal: "wafast.com",
    placeholder: "wafast.com (try: santai.com, open-domain.com)",
    cli: (v) => `opendomain aftermarket ${v || "wafast.com"} --json`,
  },
  {
    id: "dotdb",
    label: "DotDB",
    defaultVal: "santai",
    placeholder: "santai (try: wafa, blood, opendomain)",
    options: [
      { value: "fast", label: "Fast (~148 TLDs)" },
      { value: "all", label: "Full (~2,519 TLDs)" },
    ],
    cli: (v, opt) => `opendomain dotdb ${v || "santai"} --${opt || "fast"}`,
  },
];

const QUICK_PRESETS: { label: string; tab: ConsoleTab; query: string; opt?: string; toolId?: string }[] = [
  { label: "exa.ai (360 Audit)", tab: "audit", query: "exa.ai" },
  { label: "wafa.st (Appraise)", tab: "runner", toolId: "appraise", query: "wafa.st" },
  { label: "blood-lang.org (DNS-All)", tab: "runner", toolId: "dns-all", query: "blood-lang.org" },
  { label: "exa.ai (SPF-Tree)", tab: "runner", toolId: "spf-tree", query: "exa.ai" },
  { label: "github.com (CSP)", tab: "runner", toolId: "csp", query: "github.com" },
  { label: "10.0.0.0/24:26 (CIDR)", tab: "runner", toolId: "cidr-split", query: "10.0.0.0/24:26" },
  { label: "wafast.com (Price)", tab: "market", query: "wafast.com" },
  { label: "santai (DotDB)", tab: "dotdb", query: "santai", opt: "fast" },
];

export function DomainConsole({
  externalTrigger,
  onQueryPulse,
}: {
  externalTrigger?: ConsoleTrigger | null;
  onQueryPulse?: () => void;
}) {
  const [activeTab, setActiveTab] = useState<ConsoleTab>("audit");
  const [inputVal, setInputVal] = useState("exa.ai");
  const [optVal, setOptVal] = useState("");
  const [viewMode, setViewMode] = useState<"visual" | "json">("visual");
  const [bloodApi, setBloodApi] = useState<boolean>(false);
  const [engineVersion, setEngineVersion] = useState<string>("");
  const [catalog, setCatalog] = useState<ToolCatalogResponse>(STATIC_CATALOG_RESPONSE);
  const [booted, setBooted] = useState(false);

  // Universal 108-Tool Command Center state
  const [selectedToolId, setSelectedToolId] = useState<string>("appraise");
  const [runnerCat, setRunnerCat] = useState<string>("All");
  const [runnerSearch, setRunnerSearch] = useState<string>("");

  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string>("");
  const [result, setResult] = useState<{ tab: ConsoleTab; data: unknown } | null>(null);
  const [copiedCli, setCopiedCli] = useState(false);

  // Refs keep `execute` referentially stable and prevent stale responses or mount loops
  const catalogToolsRef = useRef<ToolCatalogEntry[]>(STATIC_CATALOG_RESPONSE.tools);
  const selectedToolIdRef = useRef<string>("appraise");
  const onQueryPulseRef = useRef(onQueryPulse);
  const reqSeqRef = useRef<number>(0);
  const mountedRef = useRef<boolean>(false);

  useEffect(() => {
    catalogToolsRef.current = catalog.tools;
  }, [catalog.tools]);
  useEffect(() => {
    selectedToolIdRef.current = selectedToolId;
  }, [selectedToolId]);
  useEffect(() => {
    onQueryPulseRef.current = onQueryPulse;
  }, [onQueryPulse]);

  const tabDef = TAB_DEFS.find((t) => t.id === activeTab) || TAB_DEFS[0];
  const selectedTool: ToolCatalogEntry = useMemo(
    () => catalog.tools.find((t) => t.id === selectedToolId) || catalog.tools[0],
    [catalog.tools, selectedToolId],
  );

  const filteredTools = useMemo(() => {
    const q = runnerSearch.trim().toLowerCase();
    return catalog.tools.filter((t) => {
      if (runnerCat !== "All" && t.category !== runnerCat) return false;
      if (!q) return true;
      return (
        t.id.toLowerCase().includes(q) ||
        t.name.toLowerCase().includes(q) ||
        t.summary.toLowerCase().includes(q) ||
        t.category.toLowerCase().includes(q)
      );
    });
  }, [catalog.tools, runnerCat, runnerSearch]);

  const cliCmd = tabDef.cli(inputVal.trim(), optVal, selectedToolId);

  const execute = useCallback(
    async (
      tab: ConsoleTab,
      rawInput: string,
      opt: string,
      useBlood: boolean,
      toolIdOverride?: string,
    ) => {
      const seq = ++reqSeqRef.current;
      const def = TAB_DEFS.find((t) => t.id === tab) || TAB_DEFS[0];
      const activeToolId = toolIdOverride || selectedToolIdRef.current;
      const toolMeta = catalogToolsRef.current.find((t) => t.id === activeToolId);
      const val =
        rawInput.trim() ||
        (tab === "runner" ? toolMeta?.example || "wafa.st" : def.defaultVal);
      setLoading(true);
      setErrorMsg("");
      onQueryPulseRef.current?.();

      try {
        let payload: unknown = null;
        if (tab === "audit") {
          payload = await fetchFullAudit(val, useBlood);
        } else if (tab === "runner") {
          payload = await runUniversalTool(activeToolId, val, opt, useBlood);
        } else if (tab === "dns") {
          payload = await fetchPropagation(val, opt || "A", useBlood);
        } else if (tab === "rdap") {
          payload = await fetchRdap(val, useBlood);
        } else if (tab === "mail") {
          payload = await fetchMail(val, useBlood);
        } else if (tab === "hosting") {
          payload = await fetchHosting(val, useBlood);
        } else if (tab === "web") {
          payload = await fetchWebInspect(val, useBlood);
        } else if (tab === "market") {
          payload = await fetchAftermarket(val, useBlood);
        } else if (tab === "dotdb") {
          payload = await fetchDotDb(val, opt || "fast", useBlood);
        }
        if (seq !== reqSeqRef.current) return;
        setResult({ tab, data: payload });
      } catch (err) {
        if (seq !== reqSeqRef.current) return;
        setResult(null);
        setErrorMsg(err instanceof Error ? err.message : String(err));
      } finally {
        if (seq === reqSeqRef.current) {
          setLoading(false);
        }
      }
    },
    [],
  );

  // Mount-only bootstrap: detect live Blood `/v1/health` + `/v1/catalog` ONCE, then run `360 Audit` on `exa.ai`
  useEffect(() => {
    if (mountedRef.current) return;
    mountedRef.current = true;
    let alive = true;
    (async () => {
      const health = await checkBloodHealth();
      if (!alive) return;
      const isLive = Boolean(health);
      setBloodApi(isLive);
      setEngineVersion(health?.version || "");
      const cat = await fetchCatalog(isLive);
      if (!alive) return;
      catalogToolsRef.current = cat.tools;
      setCatalog(cat);
      setBooted(true);
      await execute("audit", "exa.ai", "", isLive);
    })();
    return () => {
      alive = false;
    };
  }, [execute]);

  // Respond to external hero search or directory "Run Live" triggers
  useEffect(() => {
    if (!externalTrigger || !booted) return;
    const def = TAB_DEFS.find((t) => t.id === externalTrigger.tab) || TAB_DEFS[0];
    const nextOpt = externalTrigger.opt || def.options?.[0]?.value || "";
    const nextToolId = externalTrigger.toolId || selectedToolIdRef.current;
    if (externalTrigger.toolId) {
      setSelectedToolId(externalTrigger.toolId);
      selectedToolIdRef.current = externalTrigger.toolId;
      setRunnerSearch("");
      const found = catalogToolsRef.current.find((t) => t.id === externalTrigger.toolId);
      if (found) setRunnerCat(found.category);
    }
    setActiveTab(externalTrigger.tab);
    setInputVal(externalTrigger.query);
    setOptVal(nextOpt);
    setResult(null);
    setErrorMsg("");
    setViewMode("visual");
    void execute(externalTrigger.tab, externalTrigger.query, nextOpt, bloodApi, nextToolId);
  }, [externalTrigger, booted, bloodApi, execute]);

  const switchTab = (tab: ConsoleTab) => {
    const def = TAB_DEFS.find((t) => t.id === tab) || TAB_DEFS[0];
    const nextOpt = def.options?.[0]?.value || "";
    const nextInput = tab === "runner" ? selectedTool.example : def.defaultVal;
    setActiveTab(tab);
    setInputVal(nextInput);
    setOptVal(nextOpt);
    setResult(null);
    setErrorMsg("");
    void execute(tab, nextInput, nextOpt, bloodApi, tab === "runner" ? selectedTool.id : undefined);
  };

  const selectAndRunTool = (tool: ToolCatalogEntry) => {
    setSelectedToolId(tool.id);
    setInputVal(tool.example);
    setOptVal("");
    setViewMode("visual");
    void execute("runner", tool.example, "", bloodApi, tool.id);
  };

  const handleJump = (
    domain: string,
    tab: "rdap" | "market" | "hosting" | "web" | "mail" | "dns",
  ) => {
    const def = TAB_DEFS.find((t) => t.id === tab) || TAB_DEFS[0];
    const nextOpt = def.options?.[0]?.value || "";
    setActiveTab(tab);
    setInputVal(domain);
    setOptVal(nextOpt);
    setResult(null);
    setErrorMsg("");
    setViewMode("visual");
    void execute(tab, domain, nextOpt, bloodApi);
  };

  const handleCopyCli = () => {
    navigator.clipboard?.writeText(cliCmd);
    setCopiedCli(true);
    setTimeout(() => setCopiedCli(false), 1400);
  };

  return (
    <section id="workbench" className="od-arterial-glow border-b border-arterial/20">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-14 sm:py-20">
        {/* Section Intro Row */}
        <div className="flex flex-wrap items-end justify-between gap-6 mb-7">
          <div>
            <span className="od-stamp-crimson text-xs font-mono uppercase tracking-wider mb-3">
              Live 108-Tool Console
            </span>
            <h2 className="font-display text-4xl sm:text-5xl text-bone uppercase tracking-wide mt-2">
              Domain Intelligence Workbench
            </h2>
            <p className="text-sm sm:text-base text-serum max-w-2xl mt-2">
              Start with a 360-degree security audit, or open{" "}
              <strong className="text-bone">All {catalog.total_tools} Tools</strong> to execute any registration, DNS, email, HTTP security, hosting/BGP, subnet, recon, aftermarket, or parser command straight against the compiled Blood engine.
            </p>
          </div>

          {/* Quick One-Click Live Presets */}
          <div className="flex flex-wrap items-center gap-1.5">
            {QUICK_PRESETS.map((p) => (
              <button
                key={p.label}
                type="button"
                onClick={() => {
                  const def = TAB_DEFS.find((t) => t.id === p.tab) || TAB_DEFS[0];
                  const nextOpt = p.opt || def.options?.[0]?.value || "";
                  if (p.toolId) {
                    setSelectedToolId(p.toolId);
                    selectedToolIdRef.current = p.toolId;
                  }
                  setActiveTab(p.tab);
                  setInputVal(p.query);
                  setOptVal(nextOpt);
                  setResult(null);
                  setErrorMsg("");
                  setViewMode("visual");
                  void execute(p.tab, p.query, nextOpt, bloodApi, p.toolId);
                }}
                className="px-2.5 py-1 text-[11px] font-mono bg-vein border border-white/12 hover:border-arterial hover:text-bone text-serum rounded-xs transition cursor-pointer"
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>

        {/* Main Console Frame */}
        <div className="border-2 border-arterial/45 bg-clot shadow-[0_28px_70px_-20px_rgba(0,0,0,0.95),0_0_0_1px_rgba(229,22,44,0.16)] rounded-sm overflow-hidden">
          {/* Status Strip */}
          <div className="px-4 py-2.5 bg-[#17080b] border-b border-arterial/25 flex flex-wrap items-center justify-between gap-3 text-xs font-mono">
            <div className="flex items-center gap-2.5 text-bone font-semibold">
              <span className="w-2.5 h-2.5 rounded-full bg-arterial shadow-[0_0_10px_#e5162c] od-pulse-dot" />
              <span>
                {loading
                  ? bloodApi
                    ? "BLOOD NATIVE ENGINE · PUMPING..."
                    : "BROWSER ENGINE · PUMPING..."
                  : bloodApi
                  ? `BLOOD NATIVE ENGINE v${engineVersion || "0.3.0"} · ${catalog.total_tools} TOOLS LIVE`
                  : `DIRECT BROWSER ENGINE · ${catalog.total_tools} TOOL CATALOG`}
              </span>
            </div>
            <div className="flex items-center gap-3 text-serum">
              <span className="hidden sm:inline">
                {bloodApi
                  ? "Connected to local compiled Blood binary (/v1/run + /v1/catalog)"
                  : "Static fallback · Run `opendomain serve` for all 108 live Blood tools"}
              </span>
              <div className="inline-flex border border-white/15 rounded-xs overflow-hidden">
                <button
                  type="button"
                  onClick={() => setViewMode("visual")}
                  className={`inline-flex items-center gap-1 px-2.5 py-1 text-[11px] cursor-pointer transition ${
                    viewMode === "visual" ? "bg-arterial text-clot font-bold" : "bg-clot text-serum hover:text-bone"
                  }`}
                >
                  <LayoutGrid className="w-3 h-3" /> Visual
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode("json")}
                  className={`inline-flex items-center gap-1 px-2.5 py-1 text-[11px] cursor-pointer transition ${
                    viewMode === "json" ? "bg-arterial text-clot font-bold" : "bg-clot text-serum hover:text-bone"
                  }`}
                >
                  <Code2 className="w-3 h-3" /> JSON
                </button>
              </div>
            </div>
          </div>

          {/* 9 Single-Row Tabs */}
          <div className="flex flex-nowrap overflow-x-auto no-scrollbar border-b border-arterial/25 bg-[#0e0608]" role="tablist">
            {TAB_DEFS.map((t) => {
              const selected = activeTab === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => switchTab(t.id)}
                  className={`flex-1 shrink-0 whitespace-nowrap px-3 py-3 text-xs font-mono border-r border-arterial/20 last:border-r-0 transition cursor-pointer ${
                    selected
                      ? "bg-arterial text-clot font-bold"
                      : "text-serum hover:text-bone hover:bg-vein"
                  }`}
                >
                  {t.id === "runner" ? `All ${catalog.total_tools} Tools` : t.label}
                </button>
              );
            })}
          </div>

          {/* Universal 108-Tool Picker Strip (shown when `All 108 Tools` tab is active) */}
          {activeTab === "runner" && (
            <div className="p-4 bg-[#12070a] border-b border-arterial/25 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2.5">
                <div className="flex flex-wrap items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setRunnerCat("All")}
                    className={`px-2.5 py-1 text-[11px] font-mono border rounded-xs transition cursor-pointer ${
                      runnerCat === "All"
                        ? "bg-arterial text-clot border-arterial font-bold"
                        : "bg-clot text-serum border-white/12 hover:text-bone"
                    }`}
                  >
                    All ({catalog.total_tools})
                  </button>
                  {catalog.categories.map((catName) => {
                    const count = catalog.tools.filter((t) => t.category === catName).length;
                    return (
                      <button
                        key={catName}
                        type="button"
                        onClick={() => setRunnerCat(catName)}
                        className={`px-2.5 py-1 text-[11px] font-mono border rounded-xs transition cursor-pointer ${
                          runnerCat === catName
                            ? "bg-arterial text-clot border-arterial font-bold"
                            : "bg-clot text-serum border-white/12 hover:text-bone"
                        }`}
                      >
                        {catName} ({count})
                      </button>
                    );
                  })}
                </div>

                <div className="relative">
                  <Search className="w-3.5 h-3.5 text-serum absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="text"
                    value={runnerSearch}
                    onChange={(e) => setRunnerSearch(e.target.value)}
                    placeholder="Filter 108 tools (csp, spf, cidr...)"
                    className="bg-clot border border-white/15 pl-8 pr-3 py-1 text-xs font-mono text-bone placeholder:text-serum/60 focus:outline-none focus:border-arterial rounded-xs w-full sm:w-80"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 gap-1.5 max-h-[168px] overflow-y-auto pr-1">
                {filteredTools.map((t) => {
                  const isSel = t.id === selectedToolId;
                  return (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => selectAndRunTool(t)}
                      title={`${t.name}: ${t.summary}`}
                      className={`px-2.5 py-1.5 text-left rounded-xs border font-mono transition cursor-pointer ${
                        isSel
                          ? "bg-arterial text-clot border-arterial font-bold"
                          : "bg-clot border-white/10 hover:border-arterial/60 text-bone"
                      }`}
                    >
                      <div className="text-xs truncate flex items-center justify-between gap-1">
                        <span>{t.id}</span>
                        {t.requires_key && (
                          <span className={`text-[9px] px-1 rounded-xs ${isSel ? "bg-clot text-arterial" : "bg-amber-500/20 text-amber-300"}`}>
                            EXA
                          </span>
                        )}
                      </div>
                      <div className={`text-[10px] truncate ${isSel ? "text-clot/85" : "text-serum"}`}>
                        {t.name}
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-serum pt-1 border-t border-white/8">
                <span className="flex items-center gap-2">
                  <Layers className="w-3.5 h-3.5 text-arterial shrink-0" />
                  <strong className="text-bone">{selectedTool.name}</strong>
                  <span className="hidden sm:inline">{selectedTool.summary}</span>
                </span>
                <span className="text-[11px] text-arterial-bright">
                  {selectedTool.offline ? "Offline Pure-Blood" : selectedTool.requires_key ? "Layer 2 (EXA_API_KEY)" : "Live Network · Zero Key"}
                </span>
              </div>
            </div>
          )}

          {/* Input Controls Bar */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              void execute(activeTab, inputVal, optVal, bloodApi);
            }}
            className="p-4 bg-vein border-b border-arterial/20 flex flex-wrap items-center gap-2.5"
          >
            {activeTab === "runner" && (
              <span className="px-3 py-2.5 bg-clot border border-arterial/40 text-arterial-bright font-mono text-xs sm:text-sm font-bold rounded-xs shrink-0">
                {selectedToolId}
              </span>
            )}
            <input
              type="text"
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
              placeholder={activeTab === "runner" ? selectedTool.example : tabDef.placeholder}
              aria-label="Domain, IP, CIDR, or keyword query"
              className="flex-1 min-w-[220px] bg-clot border border-arterial/35 focus:border-arterial focus:outline-none px-3.5 py-2.5 text-sm font-mono text-bone placeholder:text-serum/60 rounded-xs"
            />
            {tabDef.options && (
              <select
                value={optVal}
                onChange={(e) => {
                  const nv = e.target.value;
                  setOptVal(nv);
                  void execute(activeTab, inputVal, nv, bloodApi);
                }}
                aria-label="Mode or record type"
                className="bg-clot border border-white/15 focus:border-arterial focus:outline-none px-3 py-2.5 text-sm font-mono text-bone rounded-xs cursor-pointer"
              >
                {tabDef.options.map((o) => (
                  <option key={o.value} value={o.value}>
                    {o.label}
                  </option>
                ))}
              </select>
            )}
            <button
              type="submit"
              disabled={loading}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-arterial hover:bg-arterial-bright disabled:opacity-60 text-clot font-mono text-sm font-bold rounded-xs transition cursor-pointer"
            >
              {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Play className="w-3.5 h-3.5 fill-current" />}
              {activeTab === "runner" ? "Run Tool" : "Run Query"}
            </button>
          </form>

          {/* CLI Command Echo Bar */}
          <div className="px-4 py-2 bg-[#0b0406] border-b border-white/8 flex items-center justify-between gap-3 text-xs font-mono">
            <div className="flex items-center gap-2 min-w-0 overflow-x-auto no-scrollbar">
              <Terminal className="w-3.5 h-3.5 text-arterial shrink-0" />
              <code className="text-arterial-bright whitespace-nowrap">$ {cliCmd}</code>
            </div>
            <button
              type="button"
              onClick={handleCopyCli}
              className="shrink-0 inline-flex items-center gap-1.5 px-2.5 py-1 bg-vein border border-white/15 hover:border-arterial text-bone rounded-xs text-[11px] cursor-pointer transition"
            >
              {copiedCli ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
              {copiedCli ? "Copied" : "Copy CLI"}
            </button>
          </div>

          {/* Rich Visual Output Stage */}
          <div className="p-5 min-h-[340px] bg-[#090507]">
            {loading ? (
              <div className="py-16 flex flex-col items-center justify-center gap-3 text-center">
                <div className="w-10 h-10 rounded-full border-2 border-arterial/30 border-t-arterial animate-spin" />
                <div className="font-mono text-sm text-bone">
                  Running {activeTab === "runner" ? selectedToolId : activeTab} on {inputVal || tabDef.defaultVal}...
                </div>
                <div className="font-mono text-xs text-serum flex items-center gap-1.5">
                  <Zap className="w-3.5 h-3.5 text-arterial" /> Native Blood concurrent Reactor engine active
                </div>
              </div>
            ) : errorMsg ? (
              <ErrorBanner message={errorMsg} cli={cliCmd} />
            ) : !result || result.tab !== activeTab ? (
              <div className="py-14 text-center font-mono text-xs text-serum">
                Enter a domain, IP, CIDR, or keyword above and press Run Query.
              </div>
            ) : viewMode === "json" ? (
              <pre className="text-xs font-mono text-bone bg-clot border border-white/10 p-4 rounded-xs overflow-auto max-h-[480px] leading-relaxed">
                {JSON.stringify(result.data, null, 2)}
              </pre>
            ) : (
              <AnimatePresence mode="wait">
                <motion.div
                  key={`${activeTab}-${optVal}-${selectedToolId}`}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.18 }}
                >
                  {result.tab === "audit" && <FullAuditVisual data={result.data as FullAuditResult} onJump={handleJump} />}
                  {result.tab === "runner" && <UniversalToolVisual data={result.data as ToolRunOutput} />}
                  {result.tab === "dns" && <DnsPropVisual data={result.data as PropagationResult} />}
                  {result.tab === "rdap" && <RdapPhaseVisual data={result.data as RdapResult} onJump={handleJump} />}
                  {result.tab === "mail" && <MailAuditVisual data={result.data as MailAuditResult} />}
                  {result.tab === "hosting" && <HostingVisual data={result.data as HostingResult} />}
                  {result.tab === "web" && <WebInspectVisual data={result.data as WebInspectResult} />}
                  {result.tab === "market" && <AftermarketVisual data={result.data as AftermarketResult} />}
                  {result.tab === "dotdb" && <DotDbVisual data={result.data as DotDbResult} onJump={handleJump} />}
                </motion.div>
              </AnimatePresence>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
