"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  CheckCircle2,
  XCircle,
  Lock,
  ExternalLink,
  ShieldCheck,
  ShieldAlert,
  Globe,
  Server,
  Mail,
  Network,
  Sparkles,
  Copy,
  Check,
  Download,
  Search,
  AlertTriangle,
  Clock,
  Tag,
  ArrowRight,
  Radio,
  Shield,
  FileCode2,
  Cpu,
} from "lucide-react";
import type {
  DotDbResult,
  RdapResult,
  AftermarketResult,
  HostingResult,
  SiteStatusResult,
  PropagationResult,
  MailAuditResult,
  ReservedInfo,
  PslParts,
  CidrInfo,
  DomainPermutation,
  FullAuditResult,
  WebInspectResult,
  ToolRunOutput,
} from "@/lib/domain-client";

type JumpAction = (domain: string, tab: "rdap" | "market" | "hosting" | "web" | "mail" | "dns") => void;

const EPP_GLOSSARY: Record<string, string> = {
  "client transfer prohibited": "Registrar lock: cannot be transferred out.",
  "server transfer prohibited": "Registry lock on transfers.",
  "client delete prohibited": "Registrar lock against deletion.",
  "server delete prohibited": "Registry lock against deletion.",
  "client update prohibited": "Registrar lock against record updates.",
  "client hold": "Registrar suspended DNS resolution.",
  "server hold": "Registry suspended DNS resolution.",
  "redemption period": "Expired; owner can restore for a fee.",
  "pending delete": "Cannot be restored; about to drop.",
  ok: "Normal active state.",
  active: "Normal active state.",
};

// =========================================================================
// 1. DOTDB VISUAL MATRIX VIEW
// =========================================================================
export function DotDbVisual({
  data,
  onJump,
}: {
  data: DotDbResult;
  onJump: JumpAction;
}) {
  const [filterStatus, setFilterStatus] = useState<"taken" | "available" | "reserved" | "all">("taken");
  const [tldSearch, setTldSearch] = useState("");
  const [copied, setCopied] = useState(false);

  const total = Math.max(1, data.checked_tlds);
  const takenPct = (data.taken_count / total) * 100;
  const resPct = (data.reserved_count / total) * 100;
  const openPct = Math.max(0, 100 - takenPct - resPct);

  const visibleItems = useMemo(() => {
    const q = tldSearch.trim().toLowerCase().replace(/^\./, "");
    const base =
      filterStatus === "all"
        ? data.items
        : data.items.filter((i) => i.status === filterStatus);
    const filtered = q
      ? base.filter((i) => i.domain.includes(q) || i.tld.includes(q))
      : base;
    return filtered.slice(0, 240);
  }, [data.items, filterStatus, tldSearch]);

  const copyTaken = () => {
    navigator.clipboard?.writeText(data.taken.join("\n"));
    setCopied(true);
    setTimeout(() => setCopied(false), 1400);
  };

  const exportCsv = () => {
    const rows = ["domain,tld,status,source,note", ...data.items.map((i) => `${i.domain},${i.tld},${i.status},${i.source},"${i.note.replace(/"/g, "'")}"`)];
    const blob = new Blob([rows.join("\n")], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `opendomain-dotdb-${data.keyword}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-5">
      {/* Top KPI Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="bg-vein border border-arterial/40 p-3.5 rounded-sm">
          <div className="text-xs font-mono text-serum mb-1">Taken Extensions</div>
          <div className="flex items-baseline gap-2">
            <span className="font-display text-4xl text-arterial-bright tracking-wide">{data.taken_count}</span>
            <span className="text-xs font-mono text-serum">/ {data.checked_tlds.toLocaleString()}</span>
          </div>
          {data.rdap_confirmed_count > 0 && (
            <div className="mt-1 text-[11px] font-mono text-arterial-bright/90">
              +{data.rdap_confirmed_count} caught via RDAP (no NS)
            </div>
          )}
        </div>

        <div className="bg-vein border border-emerald-500/25 p-3.5 rounded-sm">
          <div className="text-xs font-mono text-serum mb-1">Open / Available</div>
          <div className="font-display text-4xl text-emerald-400 tracking-wide">
            {data.available_count.toLocaleString()}
          </div>
          <div className="mt-1 text-[11px] font-mono text-serum">
            {(openPct).toFixed(1)}% of scanned zone
          </div>
        </div>

        <div className="bg-vein border border-amber-500/25 p-3.5 rounded-sm">
          <div className="text-xs font-mono text-serum mb-1">ICANN Spec 5 Locked</div>
          <div className="font-display text-4xl text-amber-400 tracking-wide">{data.reserved_count}</div>
          <div className="mt-1 text-[11px] font-mono text-serum">Filtered before open list</div>
        </div>

        <div className="bg-vein border border-white/10 p-3.5 rounded-sm">
          <div className="text-xs font-mono text-serum mb-1">Scan Mode &amp; Speed</div>
          <div className="font-display text-2xl text-bone tracking-wide uppercase mt-1">
            {data.mode === "all" ? "Full IANA+PSL" : data.mode === "fast" ? "Priority Fast" : "Browser Preview"}
          </div>
          <div className="mt-1 text-[11px] font-mono text-serum">
            {(data.elapsed_ms / 1000).toFixed(2)}s · {data.unknown_count} unconfirmed
          </div>
        </div>
      </div>

      {/* Proportional Arterial Distribution Bar */}
      <div className="space-y-1.5">
        <div className="h-2.5 w-full bg-clot border border-white/10 overflow-hidden flex rounded-xs">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${Math.max(takenPct, data.taken_count > 0 ? 1.5 : 0)}%` }}
            transition={{ duration: 0.45 }}
            className="bg-arterial h-full"
            title={`Taken: ${data.taken_count}`}
          />
          {data.reserved_count > 0 && (
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${Math.max(resPct, 1)}%` }}
              transition={{ duration: 0.45 }}
              className="bg-amber-400 h-full"
              title={`Reserved: ${data.reserved_count}`}
            />
          )}
          <div className="bg-emerald-500/40 flex-1 h-full" title={`Open: ${data.available_count}`} />
        </div>
        <div className="flex flex-wrap items-center justify-between text-[11px] font-mono text-serum gap-2">
          <span className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5"><span className="w-2 h-2 bg-arterial inline-block" /> Taken</span>
            <span className="inline-flex items-center gap-1.5"><span className="w-2 h-2 bg-amber-400 inline-block" /> Spec 5 Reserved</span>
            <span className="inline-flex items-center gap-1.5"><span className="w-2 h-2 bg-emerald-500/70 inline-block" /> Available</span>
          </span>
          <span>Click any taken chip to inspect RDAP, Aftermarket, Hosting, or Site</span>
        </div>
      </div>

      {/* Domain Hacks Spotlight */}
      {data.hacks.length > 0 && (
        <div className="bg-gradient-to-r from-arterial/15 via-vein to-vein border border-arterial/40 p-3.5 rounded-sm flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <Sparkles className="w-4 h-4 text-arterial-bright shrink-0" />
            <span className="text-xs font-mono uppercase tracking-wider text-bone font-semibold">
              Domain Hacks Detected ({data.hacks.length})
            </span>
          </div>
          <div className="flex flex-wrap gap-2">
            {data.hacks.map((h) => (
              <button
                key={h.domain}
                type="button"
                onClick={() => onJump(h.domain, "rdap")}
                className={`inline-flex items-center gap-2 px-3 py-1.5 text-xs font-mono rounded-xs border transition cursor-pointer ${
                  h.status === "taken"
                    ? "bg-arterial/20 border-arterial text-bone hover:bg-arterial hover:text-clot"
                    : "bg-emerald-500/15 border-emerald-500/40 text-emerald-300 hover:bg-emerald-500 hover:text-clot"
                }`}
              >
                <span className="font-bold">{h.domain}</span>
                <span className="opacity-80 uppercase text-[10px]">{h.status}</span>
                <ArrowRight className="w-3 h-3" />
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Filter & Actions Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
        <div className="flex flex-wrap items-center gap-1.5">
          {(
            [
              ["taken", `Taken (${data.taken_count})`],
              ["available", `Open (${data.available_count})`],
              ["reserved", `Reserved (${data.reserved_count})`],
              ["all", `All (${data.checked_tlds})`],
            ] as const
          ).map(([key, label]) => (
            <button
              key={key}
              type="button"
              onClick={() => setFilterStatus(key)}
              className={`px-3 py-1.5 text-xs font-mono border rounded-xs transition cursor-pointer ${
                filterStatus === key
                  ? "bg-arterial text-clot border-arterial font-bold"
                  : "bg-vein text-serum border-white/10 hover:text-bone hover:border-arterial/40"
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-serum absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={tldSearch}
              onChange={(e) => setTldSearch(e.target.value)}
              placeholder="Filter TLD (.id, .ai...)"
              className="bg-clot border border-white/15 pl-8 pr-3 py-1.5 text-xs font-mono text-bone placeholder:text-serum/60 focus:outline-none focus:border-arterial rounded-xs w-44"
            />
          </div>
          <button
            type="button"
            onClick={copyTaken}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-mono bg-vein border border-white/15 hover:border-arterial text-bone rounded-xs cursor-pointer"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
            {copied ? "Copied" : "Copy Taken"}
          </button>
          <button
            type="button"
            onClick={exportCsv}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-mono bg-vein border border-white/15 hover:border-arterial text-bone rounded-xs cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" /> CSV
          </button>
        </div>
      </div>

      {/* Interactive TLD Matrix Chips */}
      {visibleItems.length === 0 ? (
        <div className="p-8 text-center border border-dashed border-white/15 text-sm text-serum font-mono">
          No matching extensions for current filter.
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-2 max-h-[340px] overflow-y-auto pr-1">
          {visibleItems.map((item) => {
            const isTaken = item.status === "taken";
            const isRes = item.status === "reserved";
            const isRdapCatch = item.source === "rdap" && isTaken;
            return (
              <div
                key={item.domain}
                className={`group relative px-2.5 py-2 rounded-xs border text-xs font-mono transition ${
                  isTaken
                    ? "bg-arterial/12 border-arterial/35 hover:border-arterial hover:bg-arterial/20 text-bone"
                    : isRes
                    ? "bg-amber-500/10 border-amber-500/30 text-amber-200"
                    : "bg-vein border-white/10 hover:border-emerald-500/40 text-serum hover:text-emerald-300"
                }`}
              >
                <div className="flex items-center justify-between gap-1.5">
                  <button
                    type="button"
                    onClick={() => onJump(item.domain, "rdap")}
                    className="truncate text-left font-semibold cursor-pointer"
                    title={`${item.domain} (${item.source}: ${item.note})`}
                  >
                    {item.domain}
                  </button>
                  {isRdapCatch && (
                    <span className="shrink-0 px-1 py-0.2 bg-arterial text-clot text-[9px] font-bold rounded-xs" title="Caught via RDAP with no NS">
                      RDAP
                    </span>
                  )}
                  {isRes && <Lock className="w-3 h-3 text-amber-400 shrink-0" />}
                </div>
                {isTaken && (
                  <div className="mt-1.5 flex items-center gap-1.5 opacity-70 group-hover:opacity-100 text-[10px]">
                    <button type="button" onClick={() => onJump(item.domain, "rdap")} className="underline hover:text-arterial-bright cursor-pointer">RDAP</button>
                    <span>·</span>
                    <button type="button" onClick={() => onJump(item.domain, "market")} className="underline hover:text-arterial-bright cursor-pointer">Price</button>
                    <span>·</span>
                    <button type="button" onClick={() => onJump(item.domain, "web")} className="underline hover:text-arterial-bright cursor-pointer">Web</button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

// =========================================================================
// 2. RDAP + 8-PHASE LIFECYCLE TIMELINE VIEW
// =========================================================================
const LIFECYCLE_STAGES = [
  { key: "active", label: "Active" },
  { key: "expiring", label: "Expiring <30d" },
  { key: "expired", label: "Expired / Grace" },
  { key: "redemption", label: "Redemption 30d" },
  { key: "pending-delete", label: "Pending Delete 5d" },
  { key: "available", label: "Available Drop" },
];

export function RdapPhaseVisual({
  data,
  onJump,
}: {
  data: RdapResult;
  onJump: JumpAction;
}) {
  const activeKey = data.phase?.key || (data.available ? "available" : "active");
  const activeIdx = LIFECYCLE_STAGES.findIndex((s) => s.key === activeKey);

  return (
    <div className="space-y-5">
      {/* Header Verdict Banner */}
      <div className="flex flex-wrap items-center justify-between gap-4 bg-vein border border-arterial/35 p-4 rounded-sm">
        <div>
          <div className="flex items-center gap-2.5 flex-wrap">
            <span className="font-mono text-xl font-bold text-bone">{data.domain}</span>
            <span
              className={`px-2.5 py-0.5 text-xs font-mono font-bold uppercase rounded-xs ${
                data.reserved
                  ? "bg-amber-500/20 text-amber-300 border border-amber-500/40"
                  : data.available
                  ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/40"
                  : "bg-arterial text-clot"
              }`}
            >
              {data.phase?.label || data.status_label}
            </span>
            <span className="text-xs font-mono text-serum">via {data.source}</span>
          </div>
          <p className="text-sm text-serum mt-1.5">{data.phase?.detail || data.reserved_reason || data.raw_summary}</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button type="button" onClick={() => onJump(data.domain, "market")} className="px-3 py-1.5 text-xs font-mono bg-clot border border-arterial/40 hover:bg-arterial hover:text-clot text-bone rounded-xs transition cursor-pointer">
            Check For-Sale Price
          </button>
          <button type="button" onClick={() => onJump(data.domain, "hosting")} className="px-3 py-1.5 text-xs font-mono bg-clot border border-white/15 hover:border-arterial text-bone rounded-xs transition cursor-pointer">
            Inspect Hosting
          </button>
        </div>
      </div>

      {/* Interactive 6-Stage ICANN Lifecycle Timeline */}
      <div className="bg-vein border border-white/10 p-4 rounded-sm">
        <div className="flex items-center justify-between mb-4">
          <span className="text-xs font-mono uppercase tracking-wider text-serum flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5 text-arterial" /> ICANN Domain Lifecycle Timeline
          </span>
          {data.phase?.drop_from && (
            <span className="text-xs font-mono text-arterial-bright font-semibold">
              Estimated gTLD Drop: {data.phase.drop_from} to {data.phase.drop_by}
            </span>
          )}
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-6 gap-2">
          {LIFECYCLE_STAGES.map((st, idx) => {
            const isCurrent = st.key === activeKey;
            const isPast = activeIdx >= 0 && idx < activeIdx;
            return (
              <div
                key={st.key}
                className={`p-2.5 rounded-xs border text-center transition ${
                  isCurrent
                    ? "bg-arterial/20 border-arterial text-bone shadow-[0_0_20px_-6px_rgba(229,22,44,0.8)]"
                    : isPast
                    ? "bg-clot/80 border-white/15 text-serum/70"
                    : "bg-clot/40 border-white/5 text-serum/50"
                }`}
              >
                <div className="flex justify-center mb-1.5">
                  <span
                    className={`w-2.5 h-2.5 rounded-full ${
                      isCurrent ? "bg-arterial od-pulse-dot" : isPast ? "bg-serum/60" : "bg-white/15"
                    }`}
                  />
                </div>
                <div className="text-[11px] font-mono font-semibold leading-tight">{st.label}</div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Telemetry Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        <div className="bg-vein border border-white/10 p-3.5 rounded-sm space-y-1">
          <div className="text-xs font-mono text-serum">Registrar</div>
          <div className="text-base font-semibold text-bone">{data.registrar || "Not disclosed"}</div>
          <div className="text-xs font-mono text-serum flex items-center gap-1.5 pt-1">
            {data.dnssec_signed ? (
              <><ShieldCheck className="w-3.5 h-3.5 text-emerald-400" /> <span className="text-emerald-400">DNSSEC Signed</span></>
            ) : (
              <><ShieldAlert className="w-3.5 h-3.5 text-serum" /> <span>DNSSEC Unsigned</span></>
            )}
          </div>
        </div>

        <div className="bg-vein border border-white/10 p-3.5 rounded-sm space-y-1">
          <div className="text-xs font-mono text-serum">Created &amp; Age</div>
          <div className="text-base font-mono text-bone">{data.created_at ? data.created_at.slice(0, 10) : "-"}</div>
          <div className="text-xs font-mono text-serum">
            {data.age_days >= 0 ? `${data.age_days.toLocaleString()} days old (${(data.age_days / 365.25).toFixed(1)} yrs)` : "Age unavailable"}
          </div>
        </div>

        <div className="bg-vein border border-white/10 p-3.5 rounded-sm space-y-1">
          <div className="text-xs font-mono text-serum">Expires</div>
          <div className="text-base font-mono text-bone">{data.expires_at ? data.expires_at.slice(0, 10) : "-"}</div>
          <div className={`text-xs font-mono ${data.days_until_expiry >= 0 && data.days_until_expiry < 30 ? "text-amber-400 font-semibold" : "text-serum"}`}>
            {data.days_until_expiry >= 0 ? `${data.days_until_expiry.toLocaleString()} days remaining` : "Expiry unavailable"}
          </div>
        </div>
      </div>

      {/* Nameservers + Normalized EPP Locks */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <div className="bg-vein border border-white/10 p-3.5 rounded-sm">
          <div className="text-xs font-mono text-serum mb-2">Authoritative Nameservers ({data.nameservers.length})</div>
          <div className="flex flex-wrap gap-1.5">
            {data.nameservers.length ? (
              data.nameservers.map((ns) => (
                <span key={ns} className="px-2.5 py-1 text-xs font-mono bg-clot border border-white/10 text-bone rounded-xs">
                  {ns}
                </span>
              ))
            ) : (
              <span className="text-xs font-mono text-serum">No nameservers reported</span>
            )}
          </div>
        </div>

        <div className="bg-vein border border-white/10 p-3.5 rounded-sm">
          <div className="text-xs font-mono text-serum mb-2">Normalized EPP Status Codes ({data.epp_statuses.length})</div>
          <div className="flex flex-wrap gap-1.5">
            {data.epp_statuses.length ? (
              data.epp_statuses.map((st) => (
                <span
                  key={st}
                  title={EPP_GLOSSARY[st] || st}
                  className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-mono bg-arterial/12 border border-arterial/30 text-bone rounded-xs"
                >
                  <Lock className="w-3 h-3 text-arterial-bright" />
                  {st}
                </span>
              ))
            ) : (
              <span className="text-xs font-mono text-serum">No EPP codes returned</span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// =========================================================================
// 3. AFTERMARKET / FOR-SALE PRICE VIEW
// =========================================================================
export function AftermarketVisual({ data }: { data: AftermarketResult }) {
  const activeIds = new Set(data.listings.map((l) => l.name.toLowerCase()));

  return (
    <div className="space-y-5">
      {data.for_sale ? (
        <div className="bg-gradient-to-br from-arterial/22 via-vein to-clot border-2 border-arterial p-5 rounded-sm flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-arterial-bright font-bold">
              <Tag className="w-3.5 h-3.5" /> Active Aftermarket Listing Found
            </div>
            <div className="font-mono text-2xl font-bold text-bone">{data.domain}</div>
            <div className="text-xs font-mono text-serum">
              {data.listings.length} listing signal(s) verified live across direct APIs &amp; passive footprints
            </div>
          </div>
          {data.cheapest_usd > 0 && (
            <div className="text-right">
              <div className="text-xs font-mono text-serum uppercase">Lowest Verified Price</div>
              <div className="font-display text-5xl text-bone tracking-wide">
                ${data.cheapest_usd.toLocaleString()}
              </div>
            </div>
          )}
        </div>
      ) : (
        <div className="bg-vein border border-white/15 p-5 rounded-sm flex items-center gap-3">
          <CheckCircle2 className="w-5 h-5 text-serum shrink-0" />
          <div>
            <div className="font-mono font-semibold text-bone">{data.domain} has no public aftermarket listing detected</div>
            <div className="text-xs text-serum mt-0.5">
              Checked Afternic (GoDaddy/Dan) &amp; Sedo directly plus nameserver, redirect, and lander footprints across 15 marketplaces.
            </div>
          </div>
        </div>
      )}

      {data.listings.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {data.listings.map((l) => (
            <div key={`${l.market}-${l.url}`} className="bg-vein border border-arterial/40 p-4 rounded-sm flex flex-col justify-between gap-3">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span className="px-2 py-0.5 text-[11px] font-mono uppercase font-bold bg-arterial text-clot rounded-xs">
                    {l.name}
                  </span>
                  <div className="text-xs font-mono text-serum mt-2">Evidence: {l.evidence}</div>
                </div>
                <div className="text-right">
                  <div className="font-display text-3xl text-bone">
                    {l.price_usd > 0 ? `$${l.price_usd.toLocaleString()}` : l.kind}
                  </div>
                  <div className="text-[11px] font-mono text-serum">
                    {l.price_usd > 0 ? l.kind : "listed"}
                    {l.min_offer_usd > 0 ? ` · min $${l.min_offer_usd.toLocaleString()}` : ""}
                  </div>
                </div>
              </div>
              <a
                href={l.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-mono font-semibold bg-clot border border-arterial/40 hover:bg-arterial hover:text-clot text-bone rounded-xs transition"
              >
                Open Listing on {l.name} <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          ))}
        </div>
      )}

      {/* 15-Marketplace Coverage Matrix */}
      <div className="bg-vein border border-white/10 p-4 rounded-sm">
        <div className="text-xs font-mono text-serum mb-2.5">15-Marketplace Radar (Direct API: Afternic, Sedo · Passive NS/Redirect/Lander: 13 others)</div>
        <div className="flex flex-wrap gap-1.5">
          {["Afternic", "Sedo", ...data.also_check].map((m) => {
            const hit = activeIds.has(m.toLowerCase());
            return (
              <span
                key={m}
                className={`px-2.5 py-1 text-xs font-mono rounded-xs border ${
                  hit
                    ? "bg-arterial text-clot border-arterial font-bold"
                    : "bg-clot text-serum/80 border-white/10"
                }`}
              >
                {m}
              </span>
            );
          })}
        </div>
      </div>
    </div>
  );
}

// =========================================================================
// 4. HOSTING / CDN / NETWORK TOPOLOGY VIEW
// =========================================================================
export function HostingVisual({ data }: { data: HostingResult }) {
  const firstIp = data.ips[0];

  return (
    <div className="space-y-5">
      {/* Visual Infrastructure Pipeline */}
      <div className="bg-vein border border-arterial/30 p-4 rounded-sm">
        <div className="text-xs font-mono uppercase tracking-wider text-serum mb-3.5 flex items-center justify-between">
          <span className="flex items-center gap-1.5"><Network className="w-3.5 h-3.5 text-arterial" /> Live Infrastructure Topology</span>
          <span>{data.elapsed_ms}ms</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 items-stretch">
          {/* Node 1: Edge / CDN */}
          <div className={`p-3.5 rounded-sm border ${data.cdn_name ? "bg-arterial/12 border-arterial/50" : "bg-clot border-white/10"}`}>
            <div className="text-[11px] font-mono text-serum mb-1 flex items-center justify-between">
              <span>EDGE / CDN PROXY</span>
              {data.origin_masked && <span className="px-1.5 py-0.5 bg-amber-500/20 text-amber-300 text-[10px] rounded-xs">Origin Masked</span>}
            </div>
            <div className="text-lg font-bold text-bone">{data.cdn_name || "Direct (No CDN detected)"}</div>
            <div className="text-xs font-mono text-serum mt-1">
              {data.http_status > 0 ? `HTTP ${data.http_status}${data.http_server ? ` · ${data.http_server}` : ""}` : "No HTTP response"}
            </div>
          </div>

          {/* Node 2: Hosting Platform */}
          <div className="p-3.5 rounded-sm border border-arterial/40 bg-clot">
            <div className="text-[11px] font-mono text-serum mb-1 flex items-center justify-between">
              <span>HOSTING / PLATFORM</span>
              {data.provider_source && <span className="text-arterial-bright">via {data.provider_source}</span>}
            </div>
            <div className="text-lg font-bold text-bone">{data.provider_name || "Masked / Unknown"}</div>
            <div className="text-xs font-mono text-serum mt-1">
              {data.provider_category || "Network"}{data.http_powered_by ? ` · ${data.http_powered_by}` : ""}
            </div>
          </div>

          {/* Node 3: Autonomous System & RIR RDAP */}
          <div className="p-3.5 rounded-sm border border-white/15 bg-clot">
            <div className="text-[11px] font-mono text-serum mb-1">ASN &amp; NETWORK (CYMRU + RIR RDAP)</div>
            <div className="text-lg font-bold font-mono text-bone">
              {firstIp && firstIp.asn > 0 ? `AS${firstIp.asn}` : "-"}
              {firstIp?.country ? <span className="ml-2 text-xs px-1.5 py-0.5 bg-vein border border-white/15">{firstIp.country}</span> : null}
            </div>
            <div className="text-xs font-mono text-serum mt-1 truncate" title={firstIp?.as_name || firstIp?.network_owner || ""}>
              {firstIp?.as_name || firstIp?.network_owner || "No BGP info"}
            </div>
          </div>
        </div>
      </div>

      {/* DNS & Email Providers */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <div className="bg-vein border border-white/10 p-3.5 rounded-sm">
          <div className="flex items-center gap-2 text-xs font-mono text-serum mb-1.5">
            <Globe className="w-3.5 h-3.5 text-arterial" /> DNS Provider
          </div>
          <div className="text-base font-bold text-bone mb-2">{data.dns_provider || "Unknown"}</div>
          <div className="flex flex-wrap gap-1.5">
            {data.nameservers.slice(0, 6).map((ns) => (
              <span key={ns} className="px-2 py-0.5 text-[11px] font-mono bg-clot border border-white/10 text-serum rounded-xs">{ns}</span>
            ))}
          </div>
        </div>

        <div className="bg-vein border border-white/10 p-3.5 rounded-sm">
          <div className="flex items-center gap-2 text-xs font-mono text-serum mb-1.5">
            <Mail className="w-3.5 h-3.5 text-arterial" /> Email Provider
          </div>
          <div className="text-base font-bold text-bone mb-2">{data.email_provider || "No MX configured"}</div>
          <div className="flex flex-wrap gap-1.5">
            {data.mx_records.slice(0, 4).map((mx) => (
              <span key={mx} className="px-2 py-0.5 text-[11px] font-mono bg-clot border border-white/10 text-serum rounded-xs">{mx}</span>
            ))}
          </div>
        </div>
      </div>

      {/* IP Table & Signals */}
      {data.ips.length > 0 && (
        <div className="bg-vein border border-white/10 p-3.5 rounded-sm overflow-x-auto">
          <div className="text-xs font-mono text-serum mb-2">Resolved Addresses &amp; BGP Prefixes</div>
          <table className="w-full text-left text-xs font-mono">
            <thead>
              <tr className="border-b border-white/10 text-serum">
                <th className="py-1.5 pr-3">IP</th>
                <th className="py-1.5 pr-3">ASN</th>
                <th className="py-1.5 pr-3">Prefix</th>
                <th className="py-1.5 pr-3">Country</th>
                <th className="py-1.5">Network Owner (RIR RDAP)</th>
              </tr>
            </thead>
            <tbody>
              {data.ips.map((ip) => (
                <tr key={ip.ip} className="border-b border-white/5 text-bone">
                  <td className="py-1.5 pr-3 font-semibold">{ip.ip}</td>
                  <td className="py-1.5 pr-3 text-arterial-bright">{ip.asn > 0 ? `AS${ip.asn}` : "-"}</td>
                  <td className="py-1.5 pr-3">{ip.prefix || "-"}</td>
                  <td className="py-1.5 pr-3">{ip.country || "-"}</td>
                  <td className="py-1.5 text-serum">{ip.network_owner || ip.as_name || "-"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {data.signals.length > 0 && (
        <div className="flex flex-wrap gap-1.5">
          {data.signals.map((sig, i) => (
            <span key={`${sig.source}-${i}`} className="px-2.5 py-1 text-[11px] font-mono bg-clot border border-white/10 text-serum rounded-xs">
              <strong className="text-arterial-bright">{sig.source}:</strong> {sig.detail}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}

// =========================================================================
// 5. SITE STATUS VIEW
// =========================================================================
export function SiteStatusVisual({ data }: { data: SiteStatusResult }) {
  const palette: Record<string, string> = {
    active: "border-emerald-500/50 bg-emerald-500/12 text-emerald-300",
    "for-sale": "border-arterial bg-arterial/18 text-arterial-bright",
    parked: "border-amber-500/50 bg-amber-500/12 text-amber-300",
    inactive: "border-white/20 bg-vein text-serum",
  };
  const cls = palette[data.state] || palette.inactive;

  return (
    <div className="space-y-4">
      <div className={`border-2 p-5 rounded-sm flex flex-wrap items-center justify-between gap-4 ${cls}`}>
        <div>
          <div className="text-xs font-mono uppercase tracking-wider opacity-80">Live Site Classification</div>
          <div className="font-display text-4xl uppercase tracking-wide mt-1">{data.state}</div>
          <div className="text-sm font-mono text-bone mt-1.5">Reason: {data.why}</div>
        </div>
        <div className="text-right font-mono">
          <div className="text-xs opacity-80">HTTP Status</div>
          <div className="font-display text-4xl text-bone">{data.http_status || "-"}</div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <div className="bg-vein border border-white/10 p-3.5 rounded-sm">
          <div className="text-xs font-mono text-serum mb-1">Extracted Page Title</div>
          <div className="text-sm font-semibold text-bone">{data.title || "(no title extracted)"}</div>
          {data.final_host && data.final_host !== data.domain && (
            <div className="text-xs font-mono text-arterial-bright mt-2">Final redirect host: {data.final_host}</div>
          )}
        </div>
        <div className="bg-vein border border-white/10 p-3.5 rounded-sm">
          <div className="text-xs font-mono text-serum mb-1.5">Authoritative Nameservers</div>
          <div className="flex flex-wrap gap-1.5">
            {data.nameservers.length ? (
              data.nameservers.map((ns) => (
                <span key={ns} className="px-2 py-0.5 text-xs font-mono bg-clot border border-white/10 text-bone rounded-xs">{ns}</span>
              ))
            ) : (
              <span className="text-xs font-mono text-serum">None</span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// =========================================================================
// 6. DNS GLOBAL PROPAGATION VIEW (/24 POOL AWARE)
// =========================================================================
export function DnsPropVisual({ data }: { data: PropagationResult }) {
  return (
    <div className="space-y-4">
      <div className="bg-vein border border-arterial/35 p-4 rounded-sm flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-full border-4 border-arterial flex items-center justify-center bg-clot shrink-0">
            <span className="font-display text-2xl text-bone">{data.percent}%</span>
          </div>
          <div>
            <div className="font-mono text-lg font-bold text-bone">
              {data.domain} <span className="text-arterial-bright">{data.rtype}</span>
            </div>
            <div className="text-xs font-mono text-serum mt-0.5">
              {data.match_count}/{data.resolvers_checked} resolvers agree · /24 IPv4 &amp; /48 IPv6 load-balancer pool aware
            </div>
          </div>
        </div>
        {data.expected.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {data.expected.map((v) => (
              <span key={v} className="px-2.5 py-1 text-xs font-mono bg-clot border border-arterial/40 text-bone rounded-xs">
                {v}
              </span>
            ))}
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
        {data.results.map((r) => {
          const isOk = r.state === "match";
          const isDiff = r.state === "different";
          return (
            <div
              key={r.resolver}
              className={`p-3 rounded-sm border font-mono text-xs ${
                isOk
                  ? "bg-vein border-emerald-500/30"
                  : isDiff
                  ? "bg-amber-500/10 border-amber-500/40"
                  : "bg-clot border-white/10 opacity-75"
              }`}
            >
              <div className="flex items-center justify-between gap-2 mb-1.5">
                <span className="font-bold text-bone flex items-center gap-1.5">
                  <Radio className={`w-3.5 h-3.5 ${isOk ? "text-emerald-400" : isDiff ? "text-amber-400" : "text-serum"}`} />
                  {r.resolver}
                </span>
                <span className={`uppercase text-[10px] font-bold ${isOk ? "text-emerald-400" : isDiff ? "text-amber-400" : "text-serum"}`}>
                  {r.state}
                </span>
              </div>
              <div className="text-[11px] text-serum mb-2">{r.location} · TTL {r.ttl}s</div>
              <div className="space-y-1">
                {r.values.length ? (
                  r.values.map((v) => (
                    <div key={v} className="px-2 py-0.5 bg-clot border border-white/10 text-bone truncate" title={v}>
                      {v}
                    </div>
                  ))
                ) : (
                  <div className="text-serum italic">{r.error || "(no records)"}</div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// =========================================================================
// 7. MAIL SECURITY & DELIVERABILITY SCORECARD VIEW
// =========================================================================
export function MailAuditVisual({ data }: { data: MailAuditResult }) {
  const spfPct = Math.min(100, (data.spf.lookup_count / 10) * 100);

  return (
    <div className="space-y-4">
      {/* Grade Stamp Header */}
      <div className="bg-vein border border-arterial/40 p-4 rounded-sm flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="od-stamp-crimson font-display text-5xl px-4 py-1 leading-none">
            {data.grade}
          </div>
          <div>
            <div className="font-mono text-lg font-bold text-bone">{data.domain}</div>
            <div className="text-xs font-mono text-serum">
              Email Deliverability &amp; Auth Score: <strong className="text-bone">{data.score} / 100</strong>
            </div>
          </div>
        </div>
        <div className="flex flex-wrap gap-2 text-xs font-mono">
          <span className={`px-2.5 py-1 border rounded-xs ${data.mta_sts_present ? "border-emerald-500/40 text-emerald-300 bg-emerald-500/10" : "border-white/10 text-serum"}`}>
            MTA-STS {data.mta_sts_present ? "ON" : "OFF"}
          </span>
          <span className={`px-2.5 py-1 border rounded-xs ${data.tls_rpt_present ? "border-emerald-500/40 text-emerald-300 bg-emerald-500/10" : "border-white/10 text-serum"}`}>
            TLS-RPT {data.tls_rpt_present ? "ON" : "OFF"}
          </span>
          <span className={`px-2.5 py-1 border rounded-xs ${data.bimi_present ? "border-emerald-500/40 text-emerald-300 bg-emerald-500/10" : "border-white/10 text-serum"}`}>
            BIMI {data.bimi_present ? "ON" : "OFF"}
          </span>
        </div>
      </div>

      {/* SPF 10-Lookup Meter + DMARC */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <div className="bg-vein border border-white/10 p-4 rounded-sm space-y-2.5">
          <div className="flex items-center justify-between text-xs font-mono">
            <span className="font-bold text-bone">SPF (RFC 7208 10-Lookup Limit)</span>
            <span className={data.spf.exceeds_rfc_limit ? "text-arterial-bright font-bold" : "text-emerald-400 font-bold"}>
              {data.spf.lookup_count} / 10 lookups · {data.spf.all_qualifier}
            </span>
          </div>
          <div className="h-2.5 w-full bg-clot border border-white/10 rounded-xs overflow-hidden">
            <div
              className={`h-full transition-all ${data.spf.exceeds_rfc_limit ? "bg-arterial" : "bg-emerald-500"}`}
              style={{ width: `${spfPct}%` }}
            />
          </div>
          <div className="text-[11px] font-mono text-serum break-all bg-clot p-2 border border-white/5 rounded-xs">
            {data.spf.raw || "(missing SPF TXT record)"}
          </div>
        </div>

        <div className="bg-vein border border-white/10 p-4 rounded-sm space-y-2.5">
          <div className="flex items-center justify-between text-xs font-mono">
            <span className="font-bold text-bone">DMARC Enforcement</span>
            <span className={data.dmarc.policy === "reject" ? "text-emerald-400 font-bold" : "text-amber-400 font-bold"}>
              p={data.dmarc.policy || "missing"} · {data.dmarc.pct}%
            </span>
          </div>
          <div className="text-[11px] font-mono text-serum break-all bg-clot p-2 border border-white/5 rounded-xs">
            {data.dmarc.raw || "(missing _dmarc TXT record)"}
          </div>
          {data.dkim_hits.length > 0 && (
            <div className="flex flex-wrap gap-1.5 pt-1">
              {data.dkim_hits.map((h) => (
                <span key={h.selector} className="px-2 py-0.5 text-[11px] font-mono bg-emerald-500/15 border border-emerald-500/35 text-emerald-300 rounded-xs">
                  DKIM: {h.selector} ({h.key_type})
                </span>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* MX & RBL */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <div className="bg-vein border border-white/10 p-3.5 rounded-sm">
          <div className="text-xs font-mono text-serum mb-2">MX Records ({data.mx_records.length})</div>
          <div className="space-y-1">
            {data.mx_records.length ? (
              data.mx_records.map((m) => (
                <div key={m} className="text-xs font-mono text-bone bg-clot px-2.5 py-1 border border-white/5">{m}</div>
              ))
            ) : (
              <div className="text-xs font-mono text-serum">No MX records found</div>
            )}
          </div>
        </div>
        <div className="bg-vein border border-white/10 p-3.5 rounded-sm">
          <div className="text-xs font-mono text-serum mb-2">DNSBL / RBL Reputation</div>
          <div className="flex flex-wrap gap-1.5">
            {data.rbl_hits.length ? (
              data.rbl_hits.map((r) => (
                <span
                  key={r.zone}
                  className={`px-2 py-1 text-xs font-mono rounded-xs border ${
                    r.listed
                      ? "bg-arterial/20 border-arterial text-arterial-bright font-bold"
                      : "bg-clot border-emerald-500/25 text-emerald-300"
                  }`}
                >
                  {r.list_name}: {r.listed ? r.return_code : "clean"}
                </span>
              ))
            ) : (
              <span className="text-xs font-mono text-emerald-400">Clean across public blacklists</span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// =========================================================================
// 8. UTILS VISUAL (SPEC 5 / PSL / TYPOSQUAT / HACKS / CIDR)
// =========================================================================
export function UtilsVisual({
  mode,
  data,
  onJump,
}: {
  mode: string;
  data: unknown;
  onJump: JumpAction;
}) {
  if (mode === "reserved") {
    const r = data as ReservedInfo;
    return (
      <div className={`p-5 rounded-sm border-2 flex flex-wrap items-center justify-between gap-4 ${r.reserved ? "border-amber-500 bg-amber-500/12" : "border-emerald-500/50 bg-emerald-500/10"}`}>
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            {r.reserved ? <Lock className="w-5 h-5 text-amber-400" /> : <CheckCircle2 className="w-5 h-5 text-emerald-400" />}
            <span className="font-mono text-xl font-bold text-bone">{r.domain}</span>
            <span className={`px-2 py-0.5 text-xs font-mono font-bold uppercase rounded-xs ${r.reserved ? "bg-amber-500 text-clot" : "bg-emerald-500 text-clot"}`}>
              {r.reserved ? "Reserved by ICANN Spec 5" : "Not Spec 5 Reserved"}
            </span>
          </div>
          <p className="text-sm text-serum mt-1">
            {r.reserved ? `${r.rule}: ${r.reason}` : "Does not trigger ICANN Specification 5 operational, tagged, length, or country-name locks."}
          </p>
        </div>
        <div className="font-mono text-xs text-serum">
          SLD: <strong className="text-bone">{r.sld}</strong> · TLD: <strong className="text-bone">.{r.tld}</strong>
        </div>
      </div>
    );
  }

  if (mode === "psl") {
    const p = data as PslParts;
    return (
      <div className="space-y-4">
        <div className="bg-vein border border-arterial/35 p-4 rounded-sm">
          <div className="text-xs font-mono text-serum mb-3">Domain Anatomy (Public Suffix List + RFC 3492 IDN)</div>
          <div className="flex flex-wrap items-center gap-2 font-mono">
            {p.subdomain && (
              <div className="px-3 py-2 bg-clot border border-white/15 rounded-xs">
                <div className="text-[10px] text-serum uppercase">Subdomain</div>
                <div className="text-base font-bold text-bone">{p.subdomain}</div>
              </div>
            )}
            <div className="px-3 py-2 bg-arterial/18 border border-arterial rounded-xs">
              <div className="text-[10px] text-arterial-bright uppercase">SLD (Registrable Label)</div>
              <div className="text-base font-bold text-bone">{p.sld}</div>
            </div>
            <div className="px-3 py-2 bg-clot border border-emerald-500/40 rounded-xs">
              <div className="text-[10px] text-emerald-400 uppercase">Public Suffix (eTLD)</div>
              <div className="text-base font-bold text-bone">.{p.tld}</div>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 font-mono text-xs">
          <div className="bg-vein border border-white/10 p-3 rounded-sm">
            <div className="text-serum mb-1">Apex (eTLD+1)</div>
            <div className="text-bone font-bold text-sm">{p.apex}</div>
          </div>
          <div className="bg-vein border border-white/10 p-3 rounded-sm">
            <div className="text-serum mb-1">ASCII (Punycode)</div>
            <div className="text-bone font-bold text-sm">{p.ascii}</div>
          </div>
          <div className="bg-vein border border-white/10 p-3 rounded-sm">
            <div className="text-serum mb-1">IDN / Unicode</div>
            <div className="text-bone font-bold text-sm">{p.is_idn ? p.unicode || p.normalized : "Pure ASCII"}</div>
          </div>
        </div>
      </div>
    );
  }

  if (mode === "cidr") {
    const c = data as CidrInfo;
    return (
      <div className="space-y-3">
        <div className="bg-vein border border-arterial/35 p-4 rounded-sm flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="text-xs font-mono text-serum">IPv4 Subnet Block</div>
            <div className="font-mono text-2xl font-bold text-bone">{c.ip}/{c.prefix}</div>
          </div>
          <div className="flex gap-2 font-mono text-xs">
            <span className="px-2.5 py-1 bg-arterial text-clot font-bold rounded-xs">{c.scope}</span>
            <span className="px-2.5 py-1 bg-clot border border-white/15 text-bone rounded-xs">{c.ip_class}</span>
          </div>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 font-mono text-xs">
          <div className="bg-vein border border-white/10 p-3 rounded-sm"><div className="text-serum">Network</div><div className="text-bone font-bold mt-0.5">{c.network}</div></div>
          <div className="bg-vein border border-white/10 p-3 rounded-sm"><div className="text-serum">Broadcast</div><div className="text-bone font-bold mt-0.5">{c.broadcast}</div></div>
          <div className="bg-vein border border-white/10 p-3 rounded-sm"><div className="text-serum">Netmask</div><div className="text-bone font-bold mt-0.5">{c.netmask}</div></div>
          <div className="bg-vein border border-white/10 p-3 rounded-sm"><div className="text-serum">Usable Hosts</div><div className="text-emerald-400 font-bold mt-0.5">{c.usable_hosts.toLocaleString()}</div></div>
        </div>
        <div className="bg-vein border border-white/10 p-3 rounded-sm font-mono text-xs text-serum">
          Host Range: <strong className="text-bone">{c.first_host}</strong> to <strong className="text-bone">{c.last_host}</strong> ({c.total_addresses.toLocaleString()} total addresses · wildcard {c.wildcard})
        </div>
      </div>
    );
  }

  if (mode === "twist") {
    const perms = data as DomainPermutation[];
    return (
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2 max-h-[320px] overflow-y-auto">
        {perms.map((p) => (
          <button
            key={p.domain}
            type="button"
            onClick={() => onJump(p.domain, "rdap")}
            className="text-left p-2.5 bg-vein border border-white/10 hover:border-arterial rounded-xs font-mono text-xs transition cursor-pointer"
          >
            <div className="text-bone font-semibold truncate">{p.domain}</div>
            <div className="text-[10px] text-arterial-bright uppercase mt-0.5">{p.fuzzer}</div>
          </button>
        ))}
      </div>
    );
  }

  // Domain hacks
  const hacks = data as { domain: string; tld: string }[];
  return hacks.length ? (
    <div className="flex flex-wrap gap-2">
      {hacks.map((h) => (
        <button
          key={h.domain}
          type="button"
          onClick={() => onJump(h.domain, "rdap")}
          className="px-3.5 py-2 bg-vein border border-arterial/40 hover:bg-arterial hover:text-clot font-mono text-sm font-bold text-bone rounded-xs transition cursor-pointer"
        >
          {h.domain}
        </button>
      ))}
    </div>
  ) : (
    <div className="p-5 bg-vein border border-white/10 text-xs font-mono text-serum rounded-sm">
      No exact TLD suffix hack matched. Try keywords ending in ai, io, sh, st, id, ly, me, gg, dev, app, or cloud (e.g. santai, wafast, fastai).
    </div>
  );
}

export function ErrorBanner({ message, cli }: { message: string; cli: string }) {
  return (
    <div className="bg-arterial/10 border border-arterial/40 p-4 rounded-sm space-y-2">
      <div className="flex items-center gap-2 text-arterial-bright font-mono text-xs font-bold">
        <AlertTriangle className="w-4 h-4 shrink-0" /> {message}
      </div>
      <div className="text-xs font-mono text-serum">
        Run directly in your terminal or start the local Blood server (<code className="text-bone">opendomain serve --port 4825</code>):
      </div>
      <pre className="text-xs font-mono bg-clot border border-white/10 p-2.5 text-bone overflow-x-auto">{cli}</pre>
    </div>
  );
}

// =========================================================================
// 9. 360 FULL DOMAIN AUDIT VISUAL (DEFAULT LANDING VIEW!)
// =========================================================================
export function FullAuditVisual({
  data,
  onJump,
}: {
  data: FullAuditResult;
  onJump: JumpAction;
}) {
  const aRecs = data.a_records || [];
  const aaaaRecs = data.aaaa_records || [];
  const nsRecs = data.ns_records || [];
  const secHeaders = data.web?.security_headers || [];
  const techSignals = data.web?.tech_signals || [];
  const summaryNotes = data.summary_notes || [];
  const rdapNs = data.rdap?.nameservers || [];
  const dkimHits = data.mail?.dkim_hits || [];
  const secPassed = secHeaders.filter((h) => h.present).length;
  const secTotal = secHeaders.length || 6;

  return (
    <div className="space-y-5">
      {/* Top 360 Grade Stamp + Executive Telemetry */}
      <div className="bg-gradient-to-r from-arterial/18 via-vein to-clot border-2 border-arterial/55 p-5 rounded-sm flex flex-wrap items-center justify-between gap-5">
        <div className="flex items-center gap-4">
          <div className="od-stamp-crimson font-display text-5xl sm:text-6xl px-4 py-1 leading-none shrink-0">
            {data.grade || "-"}
          </div>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <span className="font-mono text-xl sm:text-2xl font-bold text-bone">{data.domain}</span>
              <span className="px-2 py-0.5 text-xs font-mono bg-clot border border-arterial/40 text-arterial-bright font-bold rounded-xs">
                {data.score} / 100
              </span>
              {data.web.final_status > 0 && (
                <span className="px-2 py-0.5 text-xs font-mono bg-emerald-500/15 border border-emerald-500/40 text-emerald-300 rounded-xs">
                  HTTP {data.web.final_status} · {data.web.ttfb_ms}ms
                </span>
              )}
            </div>
            <p className="text-xs sm:text-sm text-serum mt-1">
              360-degree audit across authoritative RDAP, DNS &amp; DNSSEC, email authentication (SPF/DMARC/DKIM/RBL), and live HTTP security headers.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          <button type="button" onClick={() => onJump(data.domain, "web")} className="px-3 py-1.5 text-xs font-mono bg-clot border border-arterial/40 hover:bg-arterial hover:text-clot text-bone rounded-xs transition cursor-pointer">
            Web &amp; Headers
          </button>
          <button type="button" onClick={() => onJump(data.domain, "mail")} className="px-3 py-1.5 text-xs font-mono bg-clot border border-white/15 hover:border-arterial text-bone rounded-xs transition cursor-pointer">
            Mail Auth
          </button>
          <button type="button" onClick={() => onJump(data.domain, "hosting")} className="px-3 py-1.5 text-xs font-mono bg-clot border border-white/15 hover:border-arterial text-bone rounded-xs transition cursor-pointer">
            Hosting &amp; ASN
          </button>
          <button type="button" onClick={() => onJump(data.domain, "rdap")} className="px-3 py-1.5 text-xs font-mono bg-clot border border-white/15 hover:border-arterial text-bone rounded-xs transition cursor-pointer">
            RDAP Lifecycle
          </button>
        </div>
      </div>

      {/* 4 Security & Infrastructure Pillars */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {/* Pillar 1: Registration */}
        <button
          type="button"
          onClick={() => onJump(data.domain, "rdap")}
          className="text-left bg-vein border border-white/12 hover:border-arterial p-4 rounded-sm space-y-2 transition cursor-pointer"
        >
          <div className="flex items-center justify-between text-xs font-mono text-serum">
            <span className="flex items-center gap-1.5"><Clock className="w-3.5 h-3.5 text-arterial" /> Registration</span>
            <span className="text-emerald-400 font-bold uppercase">{data.rdap.phase?.label || data.rdap.status_label}</span>
          </div>
          <div className="text-base font-bold text-bone truncate" title={data.rdap.registrar}>
            {data.rdap.registrar || "RDAP Protected / Private"}
          </div>
          <div className="text-xs font-mono text-serum">
            {data.rdap.days_until_expiry >= 0
              ? `Expires in ${data.rdap.days_until_expiry.toLocaleString()}d`
              : data.rdap.expires_at
              ? `Expires ${data.rdap.expires_at.slice(0, 10)}`
              : `${rdapNs.length} nameservers`}
          </div>
        </button>

        {/* Pillar 2: DNS & DNSSEC */}
        <button
          type="button"
          onClick={() => onJump(data.domain, "dns")}
          className="text-left bg-vein border border-white/12 hover:border-arterial p-4 rounded-sm space-y-2 transition cursor-pointer"
        >
          <div className="flex items-center justify-between text-xs font-mono text-serum">
            <span className="flex items-center gap-1.5"><Globe className="w-3.5 h-3.5 text-arterial" /> DNS &amp; DNSSEC</span>
            <span className={data.dnssec_valid ? "text-emerald-400 font-bold" : "text-amber-400 font-bold"}>
              {data.dnssec_valid ? "SIGNED" : "UNSIGNED"}
            </span>
          </div>
          <div className="text-base font-mono font-bold text-bone">
            {aRecs.length} A · {aaaaRecs.length} AAAA · {nsRecs.length} NS
          </div>
          <div className="text-xs font-mono text-serum truncate">
            {aRecs[0] || nsRecs[0] || "No apex A record"}
          </div>
        </button>

        {/* Pillar 3: Email Security */}
        <button
          type="button"
          onClick={() => onJump(data.domain, "mail")}
          className="text-left bg-vein border border-white/12 hover:border-arterial p-4 rounded-sm space-y-2 transition cursor-pointer"
        >
          <div className="flex items-center justify-between text-xs font-mono text-serum">
            <span className="flex items-center gap-1.5"><Mail className="w-3.5 h-3.5 text-arterial" /> Email Auth</span>
            <span className="px-1.5 py-0.5 bg-arterial text-clot font-bold rounded-xs">{data.mail.grade}</span>
          </div>
          <div className="text-base font-mono font-bold text-bone">
            {data.mail.score} / 100
          </div>
          <div className="text-xs font-mono text-serum">
            SPF {data.mail.spf.lookup_count}/10 · DMARC p={data.mail.dmarc.policy || "none"} · {dkimHits.length} DKIM
          </div>
        </button>

        {/* Pillar 4: Web & Headers */}
        <button
          type="button"
          onClick={() => onJump(data.domain, "web")}
          className="text-left bg-vein border border-white/12 hover:border-arterial p-4 rounded-sm space-y-2 transition cursor-pointer"
        >
          <div className="flex items-center justify-between text-xs font-mono text-serum">
            <span className="flex items-center gap-1.5"><Shield className="w-3.5 h-3.5 text-arterial" /> Web Headers</span>
            <span className={data.web.headers_score >= 66 ? "text-emerald-400 font-bold" : "text-amber-400 font-bold"}>
              {secPassed}/{secTotal} PASS
            </span>
          </div>
          <div className="text-base font-mono font-bold text-bone">
            {data.web.headers_score} / 100
          </div>
          <div className="text-xs font-mono text-serum truncate">
            {techSignals.length ? techSignals.join(", ") : data.web.server_header || data.web.site_state}
          </div>
        </button>
      </div>

      {/* Security Headers Strip + AI Crawler Readiness */}
      {secHeaders.length > 0 && (
        <div className="grid grid-cols-1 lg:grid-cols-[1.4fr_0.6fr] gap-3">
          <div className="bg-vein border border-white/10 p-4 rounded-sm">
            <div className="text-xs font-mono text-serum mb-2.5">HTTP Security Headers Matrix</div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {secHeaders.map((h) => (
                <div
                  key={h.name}
                  title={h.value || "Header missing"}
                  className={`px-2.5 py-2 rounded-xs border text-xs font-mono flex items-center justify-between gap-2 ${
                    h.present
                      ? "bg-emerald-500/10 border-emerald-500/35 text-emerald-300"
                      : "bg-arterial/10 border-arterial/35 text-arterial-bright"
                  }`}
                >
                  <span className="truncate">{h.name}</span>
                  {h.present ? <CheckCircle2 className="w-3.5 h-3.5 shrink-0" /> : <XCircle className="w-3.5 h-3.5 shrink-0" />}
                </div>
              ))}
            </div>
          </div>

          <div className="bg-vein border border-white/10 p-4 rounded-sm">
            <div className="text-xs font-mono text-serum mb-2.5">AI &amp; Crawler Endpoints</div>
            <div className="grid grid-cols-2 gap-2 text-xs font-mono">
              {[
                ["robots.txt", data.web.has_robots_txt],
                ["sitemap.xml", data.web.has_sitemap_xml],
                ["llms.txt", data.web.has_llms_txt],
                ["security.txt", data.web.has_security_txt],
              ].map(([name, ok]) => (
                <div
                  key={String(name)}
                  className={`px-2.5 py-2 rounded-xs border flex items-center justify-between ${
                    ok ? "bg-emerald-500/10 border-emerald-500/35 text-emerald-300" : "bg-clot border-white/10 text-serum"
                  }`}
                >
                  <span>{String(name)}</span>
                  <span className="font-bold">{ok ? "LIVE" : "NO"}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Audit Findings & Recommendations */}
      {summaryNotes.length > 0 && (
        <div className="bg-vein border border-white/10 p-4 rounded-sm">
          <div className="text-xs font-mono text-serum mb-2">Audit Findings &amp; Action Notes</div>
          <div className="space-y-1.5">
            {summaryNotes.map((n, i) => (
              <div key={i} className="text-xs font-mono text-bone bg-clot border border-white/8 px-3 py-2 rounded-xs">
                {n}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

// =========================================================================
// 10. WEB & HTTP SECURITY HEADERS VISUAL VIEW
// =========================================================================
export function WebInspectVisual({ data }: { data: WebInspectResult }) {
  const secHeaders = data.security_headers || [];
  const techSignals = data.tech_signals || [];
  const redirects = data.redirects || [];
  const passed = secHeaders.filter((h) => h.present).length;

  return (
    <div className="space-y-5">
      <div className="bg-vein border border-arterial/40 p-4 rounded-sm flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-1 min-w-0">
          <div className="flex items-center gap-2.5 flex-wrap">
            <span className="font-mono text-xl font-bold text-bone">{data.domain}</span>
            <span className="px-2 py-0.5 text-xs font-mono font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 rounded-xs">
              HTTP {data.final_status || "-"}
            </span>
            <span className="px-2 py-0.5 text-xs font-mono bg-clot border border-white/15 text-serum rounded-xs">
              TTFB {data.ttfb_ms}ms
            </span>
            <span className="px-2 py-0.5 text-xs font-mono bg-arterial/15 border border-arterial/40 text-arterial-bright rounded-xs uppercase">
              {data.site_state}
            </span>
          </div>
          <div className="text-xs font-mono text-serum truncate">{data.final_url || `https://${data.domain}/`}</div>
          {data.title && <div className="text-sm text-bone pt-1 font-medium">{data.title}</div>}
        </div>

        <div className="text-right font-mono">
          <div className="text-[11px] text-serum uppercase">Security Headers</div>
          <div className="font-display text-4xl text-bone">{data.headers_score}/100</div>
          <div className="text-[11px] text-serum">{passed} of {secHeaders.length} active</div>
        </div>
      </div>

      {/* 6 Security Header Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
        {secHeaders.map((h) => (
          <div
            key={h.name}
            className={`p-3.5 rounded-sm border font-mono text-xs space-y-1.5 ${
              h.present
                ? "bg-vein border-emerald-500/35"
                : "bg-arterial/8 border-arterial/35"
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <span className="font-bold text-bone">{h.name}</span>
              <span className={`px-1.5 py-0.5 text-[10px] font-bold rounded-xs ${h.present ? "bg-emerald-500/20 text-emerald-300" : "bg-arterial text-clot"}`}>
                {h.present ? "PASS" : "MISS"}
              </span>
            </div>
            <div className="text-[11px] text-serum break-all line-clamp-2" title={h.value}>
              {h.present ? h.value : "Header not returned on final HTTPS response."}
            </div>
          </div>
        ))}
      </div>

      {/* Stack + AI/Crawler Endpoints + Redirect Chain */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <div className="bg-vein border border-white/10 p-4 rounded-sm space-y-3">
          <div className="text-xs font-mono text-serum flex items-center gap-1.5">
            <FileCode2 className="w-3.5 h-3.5 text-arterial" /> Discovery &amp; AI-Readiness Endpoints
          </div>
          <div className="grid grid-cols-2 gap-2 font-mono text-xs">
            {[
              ["/robots.txt", data.has_robots_txt],
              ["/sitemap.xml", data.has_sitemap_xml],
              ["/llms.txt", data.has_llms_txt],
              ["/.well-known/security.txt", data.has_security_txt],
            ].map(([ep, ok]) => (
              <div
                key={String(ep)}
                className={`px-2.5 py-2 rounded-xs border flex items-center justify-between gap-2 ${
                  ok ? "bg-emerald-500/10 border-emerald-500/35 text-emerald-300" : "bg-clot border-white/10 text-serum"
                }`}
              >
                <span className="truncate">{String(ep)}</span>
                <span className="font-bold shrink-0">{ok ? "200" : "NO"}</span>
              </div>
            ))}
          </div>
          {(techSignals.length > 0 || data.server_header) && (
            <div className="pt-2 border-t border-white/8 flex flex-wrap gap-1.5">
              {data.server_header && (
                <span className="px-2 py-0.5 text-[11px] font-mono bg-clot border border-white/15 text-bone rounded-xs">
                  Server: {data.server_header}
                </span>
              )}
              {techSignals.map((sig) => (
                <span key={sig} className="px-2 py-0.5 text-[11px] font-mono bg-arterial/15 border border-arterial/35 text-bone rounded-xs">
                  {sig}
                </span>
              ))}
            </div>
          )}
        </div>

        <div className="bg-vein border border-white/10 p-4 rounded-sm space-y-2.5">
          <div className="text-xs font-mono text-serum flex items-center gap-1.5">
            <Server className="w-3.5 h-3.5 text-arterial" /> Redirect Hops ({redirects.length})
          </div>
          {redirects.length > 0 ? (
            <div className="space-y-1.5 font-mono text-xs">
              {redirects.map((hop, idx) => (
                <div key={idx} className="p-2 bg-clot border border-white/10 rounded-xs space-y-0.5">
                  <div className="flex items-center justify-between text-arterial-bright font-bold">
                    <span>HTTP {hop.status}</span>
                    <span className="text-serum font-normal">{hop.latency_ms}ms</span>
                  </div>
                  <div className="text-serum truncate">{hop.url}</div>
                  {hop.location && <div className="text-bone truncate">to {hop.location}</div>}
                </div>
              ))}
            </div>
          ) : (
            <div className="text-xs font-mono text-serum bg-clot p-3 border border-white/8 rounded-xs">
              Direct 200 response with zero redirect hops.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// =========================================================================
// 11. UNIVERSAL 108-TOOL VISUAL RESULT RENDERER (`/v1/run`)
// =========================================================================
export function UniversalToolVisual({ data }: { data: ToolRunOutput }) {
  const [copiedItems, setCopiedItems] = useState(false);
  const fields = data.fields || [];
  const items = data.items || [];
  const warnings = data.warnings || [];
  const statusStr = data.status || "ok";

  const statusStyle = (st: string) => {
    const low = (st || "ok").toLowerCase();
    if (["ok", "clean", "signed", "valid", "protected", "healthy", "ready", "consistent", "identical", "match", "eligible", "active"].includes(low)) {
      return "bg-emerald-500/20 text-emerald-300 border-emerald-500/40";
    }
    if (["warning", "for-sale", "reserved", "disposable", "high-ttl", "diff", "propagating", "optional-layer-2"].includes(low)) {
      return "bg-amber-500/20 text-amber-300 border-amber-500/40";
    }
    if (["error", "missing", "invalid", "unsigned"].includes(low)) {
      return "bg-arterial/20 text-arterial-bright border-arterial/50";
    }
    return "bg-clot text-bone border-white/20";
  };

  const itemStyle = (line: string) => {
    if (line.startsWith("[PASS]") || line.startsWith("[FOUND") || line.startsWith("[OPEN]") || line.startsWith("[OK]") || line.startsWith("[match]")) {
      return "bg-emerald-500/10 border-emerald-500/30 text-emerald-200";
    }
    if (line.startsWith("[HIGH RISK]") || line.startsWith("[MISS]") || line.startsWith("[TAKEN]") || line.includes("[DISPOSABLE]")) {
      return "bg-arterial/12 border-arterial/35 text-bone";
    }
    if (line.startsWith("[HACK") || line.startsWith("[DANGLING]") || line.startsWith("[RESERVED]") || line.startsWith("[diff]")) {
      return "bg-amber-500/12 border-amber-500/35 text-amber-200";
    }
    return "bg-clot border-white/10 text-bone";
  };

  return (
    <div className="space-y-4">
      {/* Tool Headline Banner */}
      <div className="bg-vein border border-arterial/40 p-4 rounded-sm flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-4 min-w-0">
          {data.grade && (
            <div className="od-stamp-crimson font-display text-4xl px-3.5 py-1 leading-none shrink-0">
              {data.grade}
            </div>
          )}
          <div className="min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="inline-flex items-center gap-1.5 px-2 py-0.5 text-xs font-mono font-bold bg-arterial text-clot rounded-xs">
                <Cpu className="w-3 h-3" /> {data.tool}
              </span>
              <span className="text-xs font-mono text-serum">{data.category}</span>
              <span className={`px-2 py-0.5 text-[11px] font-mono font-bold uppercase border rounded-xs ${statusStyle(statusStr)}`}>
                {statusStr}
              </span>
              {data.elapsed_ms > 0 && (
                <span className="text-[11px] font-mono text-serum">{data.elapsed_ms}ms</span>
              )}
            </div>
            <div className="font-mono text-sm sm:text-base font-bold text-bone mt-1.5 break-words">
              {data.headline}
            </div>
          </div>
        </div>

        {data.score >= 0 && (
          <div className="text-right font-mono shrink-0">
            <div className="text-[11px] text-serum uppercase">Score</div>
            <div className="font-display text-3xl text-bone">{data.score}/100</div>
          </div>
        )}
      </div>

      {/* Warnings Banner */}
      {warnings.length > 0 && (
        <div className="bg-arterial/12 border border-arterial/45 p-3.5 rounded-sm space-y-1.5">
          {warnings.map((w, i) => (
            <div key={i} className="flex items-start gap-2 text-xs font-mono text-arterial-bright">
              <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{w}</span>
            </div>
          ))}
        </div>
      )}

      {/* Key-Value Telemetry Grid */}
      {fields.length > 0 && (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2.5">
          {fields.map((f) => (
            <div key={f.key} className="bg-vein border border-white/10 p-3 rounded-sm font-mono">
              <div className="text-[10px] uppercase tracking-wider text-serum">{f.key.replace(/_/g, " ")}</div>
              <div className="text-xs sm:text-sm font-bold text-bone mt-1 break-all">{f.value || "-"}</div>
            </div>
          ))}
        </div>
      )}

      {/* Output Items List */}
      {items.length > 0 && (
        <div className="bg-vein border border-white/10 p-4 rounded-sm space-y-2.5">
          <div className="flex items-center justify-between gap-2 text-xs font-mono text-serum">
            <span>Structured Output ({items.length} entries)</span>
            <button
              type="button"
              onClick={() => {
                navigator.clipboard?.writeText(items.join("\n"));
                setCopiedItems(true);
                setTimeout(() => setCopiedItems(false), 1400);
              }}
              className="inline-flex items-center gap-1 px-2.5 py-1 bg-clot border border-white/15 hover:border-arterial text-bone rounded-xs text-[11px] cursor-pointer transition"
            >
              {copiedItems ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
              {copiedItems ? "Copied" : "Copy Output"}
            </button>
          </div>
          <div className="space-y-1.5 max-h-[340px] overflow-y-auto pr-1">
            {items.map((item, idx) => (
              <div key={idx} className={`px-3 py-1.5 border rounded-xs font-mono text-xs break-all ${itemStyle(item)}`}>
                {item}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
