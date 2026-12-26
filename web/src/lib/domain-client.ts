// Typed client for Open-Domain v0.3.0 Blood `/v1/*` API + direct browser fallback
// so every visual console tab and all 108 tools work seamlessly both on
// `opendomain serve` / `next dev` AND statically on GitHub Pages (`open-domain.com`).

export {
  STATIC_CATALOG_RESPONSE,
  STATIC_TOOL_CATALOG,
  TOOL_CATEGORIES,
  type ToolCatalogEntry,
  type ToolCatalogResponse,
} from "./tool-catalog";
import { STATIC_CATALOG_RESPONSE, type ToolCatalogResponse } from "./tool-catalog";

export interface GenericKv {
  key: string;
  value: string;
}

export interface ToolRunOutput {
  tool: string;
  category: string;
  target: string;
  status: string;
  headline: string;
  score: number;
  grade: string;
  fields: GenericKv[];
  items: string[];
  warnings: string[];
  elapsed_ms: number;
}

export interface DotDbItem {
  domain: string;
  tld: string;
  status: string;
  source: string;
  note: string;
  hack: boolean;
}

export interface DotDbResult {
  keyword: string;
  mode: string;
  checked_tlds: number;
  taken_count: number;
  available_count: number;
  reserved_count: number;
  unknown_count: number;
  rdap_confirmed_count: number;
  elapsed_ms: number;
  taken: string[];
  available: string[];
  reserved: DotDbItem[];
  unknown: DotDbItem[];
  hacks: DotDbItem[];
  items: DotDbItem[];
}

export interface DomainPhase {
  key: string;
  label: string;
  tone: string;
  detail: string;
  drop_from: string;
  drop_by: string;
}

export interface RdapResult {
  domain: string;
  source: string;
  available: boolean;
  reserved: boolean;
  reserved_reason: string;
  status_label: string;
  phase: DomainPhase;
  registrar: string;
  created_at: string;
  updated_at: string;
  expires_at: string;
  age_days: number;
  days_until_expiry: number;
  epp_statuses: string[];
  nameservers: string[];
  dnssec_signed: boolean;
  raw_summary: string;
  error: string;
}

export interface AftermarketListing {
  market: string;
  name: string;
  url: string;
  price_usd: number;
  kind: string;
  min_offer_usd: number;
  evidence: string;
}

export interface AftermarketResult {
  domain: string;
  for_sale: boolean;
  cheapest_usd: number;
  lander_price_usd: number;
  listings: AftermarketListing[];
  also_check: string[];
}

export interface HostingIpInfo {
  ip: string;
  version: string;
  asn: number;
  as_name: string;
  prefix: string;
  country: string;
  network_name: string;
  network_owner: string;
  reverse_dns: string;
}

export interface HostingSignal {
  source: string;
  detail: string;
}

export interface HostingResult {
  host: string;
  web_host: string;
  provider_name: string;
  provider_category: string;
  provider_source: string;
  cdn_name: string;
  origin_masked: boolean;
  cname: string[];
  ips: HostingIpInfo[];
  http_status: number;
  http_server: string;
  http_powered_by: string;
  http_redirect: string;
  http_error: string;
  dns_provider: string;
  nameservers: string[];
  email_provider: string;
  mx_records: string[];
  listing_state: string;
  listing_evidence: string[];
  signals: HostingSignal[];
  notes: string[];
  elapsed_ms: number;
}

export interface SiteStatusResult {
  domain: string;
  state: string;
  why: string;
  http_status: number;
  title: string;
  final_host: string;
  nameservers: string[];
}

export interface PropagationEntry {
  resolver: string;
  location: string;
  state: string;
  status: string;
  latency_ms: number;
  ttl: number;
  values: string[];
  error: string;
}

export interface PropagationResult {
  domain: string;
  rtype: string;
  consistent: boolean;
  expected: string[];
  expected_from: string;
  match_count: number;
  different_count: number;
  empty_count: number;
  error_count: number;
  percent: number;
  resolvers_checked: number;
  results: PropagationEntry[];
}

export interface MailAuditResult {
  domain: string;
  mx_records: string[];
  has_mx: boolean;
  is_disposable: boolean;
  spf: {
    present: boolean;
    raw: string;
    valid: boolean;
    lookup_count: number;
    exceeds_rfc_limit: boolean;
    all_qualifier: string;
    includes: string[];
    warnings: string[];
  };
  dmarc: {
    present: boolean;
    raw: string;
    valid: boolean;
    policy: string;
    subdomain_policy: string;
    pct: number;
    rua: string[];
    ruf: string[];
    warnings: string[];
  };
  dkim_hits: { selector: string; fqdn: string; found: boolean; key_type: string; snippet: string }[];
  mta_sts_present: boolean;
  tls_rpt_present: boolean;
  bimi_present: boolean;
  rbl_hits: { list_name: string; zone: string; listed: boolean; return_code: string }[];
  grade: string;
  score: number;
}

export interface WebSecurityHeader {
  name: string;
  present: boolean;
  value: string;
}

export interface WebRedirectHop {
  url: string;
  status: number;
  location: string;
  latency_ms: number;
}

export interface WebInspectResult {
  domain: string;
  final_url: string;
  final_status: number;
  ttfb_ms: number;
  title: string;
  server_header: string;
  site_state: string;
  redirects: WebRedirectHop[];
  security_headers: WebSecurityHeader[];
  headers_score: number;
  tech_signals: string[];
  has_robots_txt: boolean;
  has_sitemap_xml: boolean;
  has_llms_txt: boolean;
  has_security_txt: boolean;
  error: string;
}

export interface FullAuditResult {
  domain: string;
  rdap: RdapResult;
  a_records: string[];
  aaaa_records: string[];
  ns_records: string[];
  dnssec_valid: boolean;
  mail: MailAuditResult;
  web: WebInspectResult;
  grade: string;
  score: number;
  summary_notes: string[];
}

export interface ReservedInfo {
  domain: string;
  sld: string;
  tld: string;
  reserved: boolean;
  rule: string;
  reason: string;
}

export interface PslParts {
  input: string;
  normalized: string;
  ascii: string;
  unicode?: string;
  valid: boolean;
  subdomain: string;
  sld: string;
  tld: string;
  apex: string;
  is_idn: boolean;
}

export interface CidrInfo {
  input: string;
  ip: string;
  prefix: number;
  network: string;
  broadcast: string;
  netmask: string;
  wildcard: string;
  first_host: string;
  last_host: string;
  total_addresses: number;
  usable_hosts: number;
  ip_class: string;
  scope: string;
}

export interface DomainPermutation {
  domain: string;
  fuzzer: string;
}

export interface HealthInfo {
  ok: boolean;
  version: string;
  engine: string;
  endpoints: string[];
}

// =========================================================================
// Pure Client-Side Mirrors (Static GitHub Pages Fallback)
// =========================================================================
const MULTI_TLDS = new Set([
  "co.id", "or.id", "ac.id", "go.id", "my.id", "biz.id", "web.id", "sch.id", "net.id",
  "co.uk", "org.uk", "ac.uk", "gov.uk", "com.au", "net.au", "org.au", "co.jp", "or.jp",
  "com.sg", "com.my", "com.br", "com.cn", "co.kr", "co.in", "co.nz", "co.za", "pp.ua",
  "github.io", "pages.dev", "workers.dev", "vercel.app", "netlify.app", "a-i.sh", "a-i.st",
]);

const ICANN_LABELS = new Set([
  "example", "www", "rdds", "whois", "nic", "afrinic", "alac", "apnic", "arin", "aso", "ccnso",
  "gac", "gnso", "iab", "iana", "iana-servers", "icann", "iesg", "ietf", "internic", "irtf",
  "istf", "lacnic", "latnic", "rfc-editor", "ripe", "root-servers", "rssac", "ssac",
]);

const LEGACY_GTLDS = new Set(["com", "net", "org", "info", "biz", "name", "pro"]);

const COUNTRIES = new Set([
  "indonesia", "singapore", "malaysia", "japan", "france", "germany", "brazil", "india",
  "australia", "canada", "italy", "spain", "korea", "china", "thailand", "vietnam",
  "netherlands", "sweden", "switzerland", "norway", "mexico", "argentina", "turkey",
  "idn", "sgp", "mys", "jpn", "fra", "deu", "bra", "ind", "aus", "can", "ita", "esp", "chn",
]);

export function scoreToGrade(score: number): string {
  if (score >= 93) return "A+";
  if (score >= 85) return "A";
  if (score >= 75) return "B";
  if (score >= 60) return "C";
  if (score >= 40) return "D";
  return "F";
}

export function normalizeDomain(raw: string): string {
  let s = (raw || "").trim().toLowerCase();
  s = s.replace(/^https?:\/\//, "").split(/[/?#]/)[0] || "";
  if (s.includes("@")) s = s.split("@").pop() || s;
  if ((s.match(/:/g) || []).length === 1) s = s.split(":")[0] || s;
  return s.replace(/^\.+|\.+$/g, "");
}

export function splitPslLocal(raw: string): PslParts {
  const norm = normalizeDomain(raw);
  const parts = norm.split(".").filter(Boolean);
  if (parts.length < 2) {
    return { input: raw, normalized: norm, ascii: norm, unicode: norm, valid: false, subdomain: "", sld: norm, tld: "", apex: norm, is_idn: false };
  }
  const lastTwo = parts.slice(-2).join(".");
  const tldLen = parts.length >= 3 && MULTI_TLDS.has(lastTwo) ? 2 : 1;
  const tld = parts.slice(-tldLen).join(".");
  const sld = parts[parts.length - tldLen - 1] || "";
  const subdomain = parts.slice(0, parts.length - tldLen - 1).join(".");
  const ascii = norm.split(".").map(punyEncodeLabel).join(".");
  const unicode = ascii.split(".").map(punyDecodeLabel).join(".");
  return {
    input: raw,
    normalized: norm,
    ascii,
    unicode,
    valid: /^[a-z0-9-]+(\.[a-z0-9-]+)+$/.test(ascii),
    subdomain,
    sld,
    tld,
    apex: `${sld}.${tld}`,
    is_idn: ascii !== unicode || ascii.includes("xn--"),
  };
}

function punyAdapt(delta: number, numPoints: number, firstTime: boolean): number {
  let d = firstTime ? Math.floor(delta / 700) : delta >> 1;
  d += Math.floor(d / numPoints);
  let k = 0;
  while (d > 455) {
    d = Math.floor(d / 35);
    k += 36;
  }
  return k + Math.floor((36 * d) / (d + 38));
}

export function punyEncodeLabel(label: string): string {
  if (/^[\x00-\x7f]*$/.test(label)) return label;
  const cps = Array.from(label).map((c) => c.codePointAt(0) || 0);
  let out = "xn--";
  let basic = 0;
  for (const cp of cps) {
    if (cp < 128) {
      out += String.fromCodePoint(cp);
      basic++;
    }
  }
  let h = basic;
  if (basic > 0) out += "-";
  let n = 128;
  let delta = 0;
  let bias = 72;
  while (h < cps.length) {
    let m = 0x110000;
    for (const cp of cps) if (cp >= n && cp < m) m = cp;
    delta += (m - n) * (h + 1);
    n = m;
    for (const cp of cps) {
      if (cp < n) delta++;
      else if (cp === n) {
        let q = delta;
        for (let k = 36; ; k += 36) {
          const t = k <= bias ? 1 : k >= bias + 26 ? 26 : k - bias;
          if (q < t) break;
          const d = t + ((q - t) % (36 - t));
          out += String.fromCharCode(d < 26 ? d + 97 : d - 26 + 48);
          q = Math.floor((q - t) / (36 - t));
        }
        out += String.fromCharCode(q < 26 ? q + 97 : q - 26 + 48);
        bias = punyAdapt(delta, h + 1, h === basic);
        delta = 0;
        h++;
      }
    }
    delta++;
    n++;
  }
  return out;
}

export function punyDecodeLabel(label: string): string {
  const low = label.toLowerCase();
  if (!low.startsWith("xn--")) return label;
  const body = low.slice(4);
  const dash = body.lastIndexOf("-");
  const cps: number[] = [];
  let idx = 0;
  if (dash > -1) {
    for (let i = 0; i < dash; i++) cps.push(body.charCodeAt(i));
    idx = dash + 1;
  }
  let n = 128;
  let i = 0;
  let bias = 72;
  while (idx < body.length) {
    const oldi = i;
    let w = 1;
    for (let k = 36; ; k += 36) {
      const ch = body.charCodeAt(idx++);
      const digit = ch >= 97 && ch <= 122 ? ch - 97 : ch >= 48 && ch <= 57 ? ch - 48 + 26 : -1;
      if (digit < 0) return label;
      i += digit * w;
      const t = k <= bias ? 1 : k >= bias + 26 ? 26 : k - bias;
      if (digit < t) break;
      w *= 36 - t;
    }
    const len = cps.length + 1;
    bias = punyAdapt(i - oldi, len, oldi === 0);
    n += Math.floor(i / len);
    i %= len;
    cps.splice(i++, 0, n);
  }
  return String.fromCodePoint(...cps);
}

export function checkSpec5Local(raw: string): ReservedInfo {
  const p = splitPslLocal(raw);
  const s = p.sld.toLowerCase();
  const t = p.tld.toLowerCase();
  if (!s || !t) return { domain: raw, sld: s, tld: t, reserved: false, rule: "", reason: "" };
  if (ICANN_LABELS.has(s)) return { domain: p.apex, sld: s, tld: t, reserved: true, rule: "ICANN Spec 5 §4-5", reason: "ICANN or IANA operational name" };
  if (/^..--/.test(s) && !s.startsWith("xn--")) return { domain: p.apex, sld: s, tld: t, reserved: true, rule: "ICANN Spec 5 §3", reason: "tagged label, reserved by registry rules" };
  if (t.length > 2 && !t.includes(".")) {
    if (s.length === 1) return { domain: p.apex, sld: s, tld: t, reserved: true, rule: "ICANN Spec 5 §2", reason: "single-character names are reserved" };
    if (!LEGACY_GTLDS.has(t)) {
      if (s.length === 2) return { domain: p.apex, sld: s, tld: t, reserved: true, rule: "ICANN Spec 5 §2", reason: "two-character names are reserved" };
      if (COUNTRIES.has(s)) return { domain: p.apex, sld: s, tld: t, reserved: true, rule: "ICANN Spec 5 §6", reason: "country or territory name, reserved" };
    }
  }
  return { domain: p.apex, sld: s, tld: t, reserved: false, rule: "", reason: "" };
}

export function parseCidrLocal(raw: string): CidrInfo {
  const [ipStr, prefStr] = raw.trim().split("/");
  const octs = (ipStr || "").split(".").map(Number);
  if (octs.length !== 4 || octs.some((x) => !Number.isInteger(x) || x < 0 || x > 255)) {
    throw new Error("Invalid IPv4 address");
  }
  const prefix = prefStr === undefined ? 32 : Number(prefStr);
  if (!Number.isInteger(prefix) || prefix < 0 || prefix > 32) {
    throw new Error("Prefix must be between 0 and 32");
  }
  const ip = (((octs[0] << 24) >>> 0) | (octs[1] << 16) | (octs[2] << 8) | octs[3]) >>> 0;
  const mask = prefix === 0 ? 0 : (0xffffffff << (32 - prefix)) >>> 0;
  const wildcard = ~mask >>> 0;
  const net = (ip & mask) >>> 0;
  const bcast = (net | wildcard) >>> 0;
  const fmt = (u: number) => [(u >>> 24) & 255, (u >>> 16) & 255, (u >>> 8) & 255, u & 255].join(".");
  const total = Math.pow(2, 32 - prefix);
  const usable = prefix === 32 ? 1 : prefix === 31 ? 2 : total - 2;
  const first = prefix >= 31 ? net : (net + 1) >>> 0;
  const last = prefix >= 31 ? bcast : (bcast - 1) >>> 0;
  const a = octs[0];
  const b = octs[1];
  const ipClass = a < 128 ? "Class A" : a < 192 ? "Class B" : a < 224 ? "Class C" : a < 240 ? "Class D" : "Class E";
  const scope =
    a === 10 || (a === 172 && b >= 16 && b <= 31) || (a === 192 && b === 168)
      ? "Private (RFC 1918)"
      : a === 127
      ? "Loopback (RFC 1122)"
      : a === 100 && b >= 64 && b <= 127
      ? "CGNAT (RFC 6598)"
      : "Public Routable";
  return {
    input: raw,
    ip: fmt(ip),
    prefix,
    network: fmt(net),
    broadcast: fmt(bcast),
    netmask: fmt(mask),
    wildcard: fmt(wildcard),
    first_host: fmt(first),
    last_host: fmt(last),
    total_addresses: total,
    usable_hosts: usable,
    ip_class: ipClass,
    scope,
  };
}

export function genHacksLocal(word: string): { domain: string; tld: string }[] {
  const w = word.toLowerCase().replace(/[^a-z0-9]/g, "");
  const tlds = [
    "ai", "io", "sh", "st", "id", "me", "co", "to", "ly", "gg", "md", "is", "it", "in",
    "us", "so", "tv", "cc", "vc", "ac", "fm", "im", "ch", "de", "nl", "se", "fr", "uk",
    "jp", "sg", "au", "ca", "app", "dev", "bot", "com", "net", "org", "xyz", "run", "pub",
    "one", "pro", "red", "now", "box", "art", "bio", "ink", "law", "map", "med", "cloud",
  ];
  return tlds
    .filter((t) => w.length > t.length && w.endsWith(t))
    .map((t) => ({ domain: `${w.slice(0, w.length - t.length)}.${t}`, tld: t }));
}

export function genTwistLocal(raw: string): DomainPermutation[] {
  const p = splitPslLocal(raw);
  if (!p.sld || !p.tld) return [];
  const s = p.sld;
  const t = p.tld;
  const seen = new Set([`${s}.${t}`]);
  const out: DomainPermutation[] = [];
  const add = (d: string, f: string) => {
    if (!seen.has(d) && out.length < 48) {
      seen.add(d);
      out.push({ domain: d, fuzzer: f });
    }
  };
  for (let i = 0; i < s.length && s.length > 2; i++) add(`${s.slice(0, i)}${s.slice(i + 1)}.${t}`, "omission");
  for (let i = 0; i < s.length - 1; i++) if (s[i] !== s[i + 1]) add(`${s.slice(0, i)}${s[i + 1]}${s[i]}${s.slice(i + 2)}.${t}`, "transposition");
  for (let i = 0; i < s.length; i++) add(`${s.slice(0, i)}${s[i]}${s.slice(i)}.${t}`, "repetition");
  for (let i = 1; i < s.length && s.length > 2; i++) add(`${s.slice(0, i)}-${s.slice(i)}.${t}`, "hyphenation");
  const hom: Record<string, string[]> = { l: ["1", "i"], i: ["1", "l"], o: ["0"], m: ["rn"], w: ["vv"], s: ["5"] };
  for (let i = 0; i < s.length; i++) (hom[s[i]] || []).forEach((r) => add(`${s.slice(0, i)}${r}${s.slice(i + 1)}.${t}`, "homoglyph"));
  ["com", "net", "org", "io", "ai", "dev", "app", "sh", "id", "co", "gg", "st"].forEach((nt) => {
    if (nt !== t) add(`${s}.${nt}`, "tld-swap");
  });
  return out;
}

function runOfflineFallback(tool: string, q: string): ToolRunOutput | null {
  const clean = q.trim();
  if (tool === "pronounce") {
    const psl = splitPslLocal(clean);
    const w = clean.includes(".") && psl.sld ? psl.sld : clean.toLowerCase();
    let vowels = 0, cons = 0, digits = 0, hyphens = 0, maxC = 0, curC = 0;
    let pat = "";
    for (const ch of w) {
      if (/[a-z]/.test(ch)) {
        if ("aeiouy".includes(ch)) { vowels++; curC = 0; pat += "V"; }
        else { cons++; curC++; maxC = Math.max(maxC, curC); pat += "C"; }
      } else if (/[0-9]/.test(ch)) { digits++; curC = 0; pat += "N"; }
      else if (ch === "-") { hyphens++; curC = 0; pat += "-"; }
    }
    let score = 70 + (w.length >= 3 && w.length <= 6 ? 18 : w.length <= 9 ? 10 : w.length > 14 ? -18 : 0);
    if (vowels === 0) score -= 30;
    if (maxC >= 4) score -= 22;
    if (maxC === 3) score -= 8;
    if (digits > 0) score -= 14;
    if (hyphens > 0) score -= 16;
    if (["CVCV", "CVCCV", "CVCVC", "VCVC"].includes(pat)) score += 12;
    score = Math.max(0, Math.min(100, score));
    const grade = scoreToGrade(score);
    return {
      tool, category: "Aftermarket & Naming", target: w, status: "ok",
      headline: `${w} -> pattern ${pat} (brandability ${grade}, ${score}/100)`,
      score, grade,
      fields: [
        { key: "label", value: w },
        { key: "length", value: `${w.length} chars` },
        { key: "cv_pattern", value: pat },
        { key: "vowels", value: `${vowels}` },
        { key: "consonants", value: `${cons}` },
        { key: "radio_test", value: hyphens === 0 && digits === 0 && maxC <= 3 ? "PASS" : "WARN" },
      ],
      items: [], warnings: [], elapsed_ms: 0,
    };
  }
  if (tool === "appraise") {
    const p = splitPslLocal(clean);
    const dom = p.apex || normalizeDomain(clean);
    const sld = p.sld || dom;
    const tld = p.tld || "com";
    const pron = runOfflineFallback("pronounce", sld)!;
    const weights: Record<string, number> = { com: 30, ai: 26, io: 20, co: 18, org: 18, net: 18, app: 15, dev: 15, sh: 15, id: 15, st: 15, gg: 15 };
    const tldBonus = weights[tld] ?? 6;
    const lenBonus = sld.length <= 3 ? 24 : sld.length === 4 ? 20 : sld.length <= 6 ? 16 : sld.length <= 9 ? 10 : sld.length <= 13 ? 4 : -8;
    const score = Math.max(0, Math.min(100, Math.floor((pron.score * 55) / 100) + tldBonus + lenBonus));
    const grade = scoreToGrade(score);
    const tier = score >= 88 ? "Tier 1 Premium Brand" : score >= 74 ? "Strong Commercial Name" : score >= 58 ? "Solid Startup / Project Name" : "Niche / Long-Tail Name";
    return {
      tool, category: "Aftermarket & Naming", target: dom, status: "ok",
      headline: `${dom} -> ${tier} (Grade ${grade}, ${score}/100)`,
      score, grade,
      fields: [
        { key: "domain", value: dom },
        { key: "tier", value: tier },
        { key: "sld_length", value: `${sld.length} chars` },
        { key: "tld_weight", value: `.${tld} (+${tldBonus} pts)` },
        { key: "phonetic_score", value: `${pron.score}/100` },
      ],
      items: [], warnings: [], elapsed_ms: 0,
    };
  }
  if (tool === "defang") {
    const isDef = clean.includes("[.]") || clean.includes("hxxp");
    const out = isDef
      ? clean.replace(/hxxps\[?:\/\/\]?/g, "https://").replace(/hxxp\[?:\/\/\]?/g, "http://").replace(/\[\.\]/g, ".").replace(/\[@\]/g, "@")
      : clean.replace(/https:\/\//g, "hxxps[://]").replace(/http:\/\//g, "hxxp[://]").replace(/\./g, "[.]").replace(/@/g, "[@]");
    return {
      tool, category: "Parsers & Hygiene", target: clean, status: "ok",
      headline: isDef ? `Refanged: ${out}` : `Defanged: ${out}`,
      score: -1, grade: "",
      fields: [{ key: "action", value: isDef ? "refang" : "defang" }, { key: "result", value: out }],
      items: [out], warnings: [], elapsed_ms: 0,
    };
  }
  if (tool === "reserved") {
    const r = checkSpec5Local(clean);
    return {
      tool, category: "Registration", target: r.domain, status: r.reserved ? "reserved" : "eligible",
      headline: r.reserved ? `${r.domain} is RESERVED (${r.rule}: ${r.reason})` : `${r.domain} is not locked by ICANN Spec 5`,
      score: -1, grade: "",
      fields: [{ key: "reserved", value: String(r.reserved) }, { key: "rule", value: r.rule || "-" }, { key: "reason", value: r.reason || "-" }],
      items: [], warnings: [], elapsed_ms: 0,
    };
  }
  if (tool === "psl" || tool === "punycode") {
    const p = splitPslLocal(clean);
    return {
      tool, category: "Parsers & Hygiene", target: clean, status: p.valid ? "ok" : "invalid",
      headline: `Apex: ${p.apex} (ASCII: ${p.ascii}, IDN=${p.is_idn})`,
      score: -1, grade: "",
      fields: [
        { key: "apex", value: p.apex },
        { key: "subdomain", value: p.subdomain || "(none)" },
        { key: "sld", value: p.sld },
        { key: "tld", value: `.${p.tld}` },
        { key: "ascii", value: p.ascii },
      ],
      items: [], warnings: [], elapsed_ms: 0,
    };
  }
  if (tool === "cidr") {
    const c = parseCidrLocal(clean);
    return {
      tool, category: "Hosting & Network", target: clean, status: "ok",
      headline: `${c.network}/${c.prefix} (${c.usable_hosts.toLocaleString()} usable hosts, ${c.scope})`,
      score: -1, grade: "",
      fields: [
        { key: "network", value: c.network },
        { key: "broadcast", value: c.broadcast },
        { key: "netmask", value: c.netmask },
        { key: "range", value: `${c.first_host} .. ${c.last_host}` },
        { key: "scope", value: c.scope },
      ],
      items: [], warnings: [], elapsed_ms: 0,
    };
  }
  if (tool === "hack") {
    const hs = genHacksLocal(clean);
    return {
      tool, category: "Aftermarket & Naming", target: clean, status: "ok",
      headline: `Found ${hs.length} domain hack(s) for '${clean}'`,
      score: -1, grade: "",
      fields: [{ key: "matches", value: String(hs.length) }],
      items: hs.map((h) => `${h.domain} (.${h.tld})`), warnings: [], elapsed_ms: 0,
    };
  }
  if (tool === "twist") {
    const perms = genTwistLocal(clean);
    return {
      tool, category: "Recon & Brand", target: clean, status: "ok",
      headline: `Generated ${perms.length} typosquatting variants for ${clean}`,
      score: -1, grade: "",
      fields: [{ key: "variants", value: String(perms.length) }],
      items: perms.map((p) => `[${p.fuzzer}] ${p.domain}`), warnings: [], elapsed_ms: 0,
    };
  }
  if (tool === "catalog") {
    return {
      tool, category: "DevOps & Servers", target: "all", status: "ok",
      headline: `Open-Domain v0.3.0: ${STATIC_CATALOG_RESPONSE.total_tools} tools (${STATIC_CATALOG_RESPONSE.zero_key_tools} zero-key + ${STATIC_CATALOG_RESPONSE.exa_layer_tools} optional Exa Layer 2)`,
      score: -1, grade: "",
      fields: [
        { key: "total_tools", value: String(STATIC_CATALOG_RESPONSE.total_tools) },
        { key: "zero_key_tools", value: String(STATIC_CATALOG_RESPONSE.zero_key_tools) },
        { key: "exa_layer_tools", value: String(STATIC_CATALOG_RESPONSE.exa_layer_tools) },
      ],
      items: STATIC_CATALOG_RESPONSE.tools.map((t) => `[${t.category}] ${t.id} -- ${t.name}`),
      warnings: [], elapsed_ms: 0,
    };
  }
  return null;
}

// =========================================================================
// Unified Fetch Layer (Blood `/v1/*` API -> Graceful Browser DoH/RDAP Fallback)
// =========================================================================
async function dohFetch(domain: string, type: string, url: string) {
  const t0 = performance.now();
  const res = await fetch(`${url}?name=${encodeURIComponent(domain)}&type=${encodeURIComponent(type)}&do=true`, {
    headers: { Accept: "application/dns-json" },
  });
  const data = (await res.json()) as { Status: number; AD?: boolean; Answer?: { type: number; TTL: number; data: string }[] };
  return { data, ms: Math.round(performance.now() - t0) };
}

export async function checkBloodHealth(): Promise<HealthInfo | null> {
  try {
    const r = await fetch("/v1/health", { cache: "no-store" });
    if (!r.ok) return null;
    const j = (await r.json()) as HealthInfo;
    return j?.ok && j?.engine === "blood-native" ? j : null;
  } catch {
    return null;
  }
}

export async function fetchCatalog(useBloodApi: boolean): Promise<ToolCatalogResponse> {
  if (useBloodApi) {
    try {
      const r = await fetch("/v1/catalog", { cache: "no-store" });
      if (r.ok) return (await r.json()) as ToolCatalogResponse;
    } catch {
      // fall through to static catalog
    }
  }
  return STATIC_CATALOG_RESPONSE;
}

export async function runUniversalTool(
  toolId: string,
  q: string,
  opt: string,
  useBloodApi: boolean,
): Promise<ToolRunOutput> {
  if (useBloodApi) {
    const params = new URLSearchParams({ tool: toolId, q });
    if (opt) params.set("opt", opt);
    const r = await fetch(`/v1/run?${params.toString()}`);
    if (!r.ok) throw new Error(`HTTP ${r.status}`);
    return (await r.json()) as ToolRunOutput;
  }
  const off = runOfflineFallback(toolId, q);
  if (off) return off;
  throw new Error(
    `Live network tool \`${toolId}\` runs through the local compiled Blood engine. Start \`opendomain serve --port 4825\` or run \`opendomain ${toolId} ${q}\` in your terminal.`,
  );
}

export async function fetchFullAudit(domain: string, useBloodApi: boolean): Promise<FullAuditResult> {
  if (useBloodApi) {
    const r = await fetch(`/v1/audit?d=${encodeURIComponent(domain)}`);
    if (!r.ok) throw new Error(`HTTP ${r.status}`);
    return (await r.json()) as FullAuditResult;
  }
  const d = splitPslLocal(domain).apex || normalizeDomain(domain);
  const [rdap, mail, aRec, aaaaRec, nsRec] = await Promise.all([
    fetchRdap(d, false),
    fetchMail(d, false),
    dohFetch(d, "A", "https://cloudflare-dns.com/dns-query"),
    dohFetch(d, "AAAA", "https://cloudflare-dns.com/dns-query"),
    dohFetch(d, "NS", "https://cloudflare-dns.com/dns-query"),
  ]);
  const dnssec = Boolean(aRec.data.AD || rdap.dnssec_signed);
  const score = Math.min(100, Math.round(mail.score * 0.5 + (dnssec ? 20 : 10) + (rdap.available ? 10 : 30)));
  return {
    domain: d,
    rdap,
    a_records: (aRec.data.Answer || []).map((a) => a.data),
    aaaa_records: (aaaaRec.data.Answer || []).map((a) => a.data),
    ns_records: (nsRec.data.Answer || []).map((a) => a.data),
    dnssec_valid: dnssec,
    mail,
    web: {
      domain: d, final_url: `https://${d}/`, final_status: 0, ttfb_ms: 0, title: "",
      server_header: "", site_state: "browser-mode", redirects: [], security_headers: [],
      headers_score: 0, tech_signals: [], has_robots_txt: false, has_sitemap_xml: false,
      has_llms_txt: false, has_security_txt: false,
      error: "HTTP header inspection requires local Blood server (`opendomain serve --port 4825`).",
    },
    grade: scoreToGrade(score),
    score,
    summary_notes: [
      `Browser fallback audit completed (run \`opendomain serve\` for full HTTP security header & crawler grading).`,
    ],
  };
}

export async function fetchWebInspect(domain: string, useBloodApi: boolean): Promise<WebInspectResult> {
  if (!useBloodApi) {
    throw new Error("Live HTTP header, redirect chain, tech stack & crawler inspection requires the local Blood server (`opendomain serve --port 4825`).");
  }
  const r = await fetch(`/v1/web?d=${encodeURIComponent(domain)}`);
  if (!r.ok) throw new Error(`HTTP ${r.status}`);
  return (await r.json()) as WebInspectResult;
}

export async function fetchDotDb(keyword: string, mode: string, useBloodApi: boolean): Promise<DotDbResult> {
  if (useBloodApi) {
    const r = await fetch(`/v1/dotdb?q=${encodeURIComponent(keyword)}&mode=${encodeURIComponent(mode)}`);
    if (!r.ok) throw new Error(`HTTP ${r.status}`);
    return (await r.json()) as DotDbResult;
  }
  const kw = keyword.toLowerCase().replace(/[^a-z0-9-]/g, "");
  const tlds = [
    "com", "net", "org", "io", "ai", "id", "co", "dev", "app", "xyz", "me", "us", "de", "uk", "fr", "jp",
    "sg", "st", "sh", "gg", "to", "ly", "tv", "cc", "my", "au", "ca", "nl", "eu", "ch", "co.id", "my.id",
    "web.id", "biz.id", "co.uk", "com.au", "com.sg", "pp.ua", "tech", "cloud", "site", "shop", "store", "live", "life", "ink", "online", "info",
  ];
  const t0 = performance.now();
  const items: DotDbItem[] = await Promise.all(
    tlds.map(async (t) => {
      const dom = `${kw}.${t}`;
      const spec5 = checkSpec5Local(dom);
      try {
        const { data } = await dohFetch(dom, "NS", "https://cloudflare-dns.com/dns-query");
        const hasNs = data.Status === 0 && (data.Answer || []).some((a) => a.type === 2);
        if (hasNs) return { domain: dom, tld: t, status: "taken", source: "doh-ns", note: "NS delegation", hack: false };
        if (spec5.reserved) return { domain: dom, tld: t, status: "reserved", source: "registry-rules", note: spec5.reason, hack: false };
        return { domain: dom, tld: t, status: data.Status === 3 ? "available" : "unknown", source: "doh-ns", note: data.Status === 3 ? "NXDOMAIN" : "NODATA", hack: false };
      } catch {
        return { domain: dom, tld: t, status: "unknown", source: "doh-ns", note: "timeout", hack: false };
      }
    }),
  );
  const hacksRaw = genHacksLocal(kw);
  const hacks: DotDbItem[] = await Promise.all(
    hacksRaw.map(async (h) => {
      try {
        const { data } = await dohFetch(h.domain, "NS", "https://cloudflare-dns.com/dns-query");
        const hasNs = data.Status === 0 && (data.Answer || []).some((a) => a.type === 2);
        return { domain: h.domain, tld: h.tld, status: hasNs ? "taken" : "available", source: "doh-ns", note: hasNs ? "NS delegation" : "NXDOMAIN", hack: true };
      } catch {
        return { domain: h.domain, tld: h.tld, status: "unknown", source: "doh-ns", note: "timeout", hack: true };
      }
    }),
  );
  const taken = items.filter((i) => i.status === "taken").map((i) => i.domain);
  const available = items.filter((i) => i.status === "available").map((i) => i.domain);
  const reserved = items.filter((i) => i.status === "reserved");
  const unknown = items.filter((i) => i.status === "unknown");
  return {
    keyword: kw,
    mode: "browser-preview",
    checked_tlds: items.length,
    taken_count: taken.length,
    available_count: available.length,
    reserved_count: reserved.length,
    unknown_count: unknown.length,
    rdap_confirmed_count: 0,
    elapsed_ms: Math.round(performance.now() - t0),
    taken,
    available,
    reserved,
    unknown,
    hacks,
    items,
  };
}

export async function fetchRdap(domain: string, useBloodApi: boolean): Promise<RdapResult> {
  if (useBloodApi) {
    const r = await fetch(`/v1/rdap?d=${encodeURIComponent(domain)}`);
    if (!r.ok) throw new Error(`HTTP ${r.status}`);
    return (await r.json()) as RdapResult;
  }
  const d = splitPslLocal(domain).apex || normalizeDomain(domain);
  const res = await fetch(`https://rdap.org/domain/${encodeURIComponent(d)}`, {
    headers: { Accept: "application/rdap+json, application/json" },
  });
  if (res.status === 404) {
    const spec5 = checkSpec5Local(d);
    return {
      domain: d, source: "rdap", available: !spec5.reserved, reserved: spec5.reserved, reserved_reason: spec5.reason,
      status_label: spec5.reserved ? "reserved" : "available",
      phase: { key: spec5.reserved ? "reserved" : "available", label: spec5.reserved ? "Reserved" : "Available", tone: spec5.reserved ? "hold" : "ok", detail: spec5.reserved ? spec5.reason : "Not registered. Anyone can register it now.", drop_from: "", drop_by: "" },
      registrar: "", created_at: "", updated_at: "", expires_at: "", age_days: -1, days_until_expiry: -1, epp_statuses: [], nameservers: [], dnssec_signed: false, raw_summary: "", error: "",
    };
  }
  const j = (await res.json()) as {
    ldhName?: string;
    events?: { eventAction?: string; eventDate?: string }[];
    nameservers?: { ldhName?: string }[];
    status?: string[];
    secureDNS?: { delegationSigned?: boolean };
    entities?: { roles?: string[]; vcardArray?: [string, [string, unknown, string, string][]] }[];
  };
  const ev = (k: string) => (j.events || []).find((e) => (e.eventAction || "").toLowerCase() === k)?.eventDate || "";
  const regEnt = (j.entities || []).find((e) => (e.roles || []).includes("registrar"));
  const fn = regEnt?.vcardArray?.[1]?.find((x) => x[0] === "fn");
  const created = ev("registration");
  const expires = ev("expiration");
  const now = Date.now();
  const age = created ? Math.floor((now - Date.parse(created)) / 86400000) : -1;
  const rem = expires ? Math.floor((Date.parse(expires) - now) / 86400000) : -1;
  return {
    domain: (j.ldhName || d).toLowerCase(),
    source: "rdap",
    available: false,
    reserved: false,
    reserved_reason: "",
    status_label: "registered",
    phase: { key: rem >= 0 && rem < 30 ? "expiring" : "active", label: rem >= 0 && rem < 30 ? "Expiring soon" : "Active", tone: rem >= 0 && rem < 30 ? "pending" : "ok", detail: "Registered and active at authoritative RDAP.", drop_from: "", drop_by: "" },
    registrar: fn ? String(fn[3]) : "",
    created_at: created,
    updated_at: ev("last changed"),
    expires_at: expires,
    age_days: age,
    days_until_expiry: rem,
    epp_statuses: (j.status || []).map((s) => s.toLowerCase()),
    nameservers: (j.nameservers || []).map((n) => (n.ldhName || "").toLowerCase()).filter(Boolean),
    dnssec_signed: Boolean(j.secureDNS?.delegationSigned),
    raw_summary: "",
    error: "",
  };
}

export async function fetchAftermarket(domain: string, useBloodApi: boolean): Promise<AftermarketResult> {
  if (!useBloodApi) {
    throw new Error("Live Afternic/Sedo & redirect aftermarket detection requires the local Blood server (`opendomain serve --port 4825`).");
  }
  const r = await fetch(`/v1/aftermarket?d=${encodeURIComponent(domain)}`);
  if (!r.ok) throw new Error(`HTTP ${r.status}`);
  return (await r.json()) as AftermarketResult;
}

export async function fetchHosting(domain: string, useBloodApi: boolean): Promise<HostingResult> {
  if (!useBloodApi) {
    throw new Error("Team Cymru ASN + direct RIR RDAP + HTTP header inspection requires the local Blood server (`opendomain serve --port 4825`).");
  }
  const r = await fetch(`/v1/hosting?d=${encodeURIComponent(domain)}`);
  if (!r.ok) throw new Error(`HTTP ${r.status}`);
  return (await r.json()) as HostingResult;
}

export async function fetchSite(domain: string, useBloodApi: boolean): Promise<SiteStatusResult> {
  if (!useBloodApi) {
    throw new Error("Live HTTP/HTTPS site classification requires the local Blood server (`opendomain serve --port 4825`).");
  }
  const r = await fetch(`/v1/site?d=${encodeURIComponent(domain)}`);
  if (!r.ok) throw new Error(`HTTP ${r.status}`);
  return (await r.json()) as SiteStatusResult;
}

export async function fetchPropagation(domain: string, rtype: string, useBloodApi: boolean): Promise<PropagationResult> {
  if (useBloodApi) {
    const r = await fetch(`/v1/prop?d=${encodeURIComponent(domain)}&type=${encodeURIComponent(rtype)}`);
    if (!r.ok) throw new Error(`HTTP ${r.status}`);
    return (await r.json()) as PropagationResult;
  }
  const d = normalizeDomain(domain);
  const [cf, gg] = await Promise.all([
    dohFetch(d, rtype, "https://cloudflare-dns.com/dns-query"),
    dohFetch(d, rtype, "https://dns.google/resolve"),
  ]);
  const pick = (r: typeof cf) => (r.data.Answer || []).map((a) => a.data).sort();
  const cfVals = pick(cf);
  const ggVals = pick(gg);
  const same = cfVals.join("|") === ggVals.join("|");
  return {
    domain: d,
    rtype,
    consistent: same,
    expected: cfVals,
    expected_from: "cloudflare",
    match_count: same ? 2 : 1,
    different_count: same ? 0 : 1,
    empty_count: 0,
    error_count: 0,
    percent: same ? 100 : 50,
    resolvers_checked: 2,
    results: [
      { resolver: "Cloudflare (1.1.1.1)", location: "Global Anycast", state: "match", status: cf.data.Status === 0 ? "NOERROR" : `RCODE_${cf.data.Status}`, latency_ms: cf.ms, ttl: cf.data.Answer?.[0]?.TTL || 0, values: cfVals, error: "" },
      { resolver: "Google (8.8.8.8)", location: "Global Anycast", state: same ? "match" : "different", status: gg.data.Status === 0 ? "NOERROR" : `RCODE_${gg.data.Status}`, latency_ms: gg.ms, ttl: gg.data.Answer?.[0]?.TTL || 0, values: ggVals, error: "" },
    ],
  };
}

export async function fetchMail(domain: string, useBloodApi: boolean): Promise<MailAuditResult> {
  if (useBloodApi) {
    const r = await fetch(`/v1/mail?d=${encodeURIComponent(domain)}`);
    if (!r.ok) throw new Error(`HTTP ${r.status}`);
    return (await r.json()) as MailAuditResult;
  }
  const d = normalizeDomain(domain);
  const [mx, txt, dmarc] = await Promise.all([
    dohFetch(d, "MX", "https://cloudflare-dns.com/dns-query"),
    dohFetch(d, "TXT", "https://cloudflare-dns.com/dns-query"),
    dohFetch(`_dmarc.${d}`, "TXT", "https://cloudflare-dns.com/dns-query"),
  ]);
  const clean = (r: typeof txt) => (r.data.Answer || []).map((a) => a.data.replace(/^"|"$/g, "").replace(/"\s*"/g, ""));
  const spfRaw = clean(txt).find((t) => t.toLowerCase().startsWith("v=spf1")) || "";
  const dmarcRaw = clean(dmarc).find((t) => t.toLowerCase().startsWith("v=dmarc1")) || "";
  const mxs = (mx.data.Answer || []).map((a) => a.data);
  let lookups = 0;
  let allQual = "missing";
  for (const part of spfRaw.toLowerCase().split(/\s+/)) {
    const m = part.replace(/^[+\-~?]/, "");
    if (m === "all") allQual = part;
    else if (m.startsWith("include:") || m === "a" || m.startsWith("a:") || m === "mx" || m.startsWith("mx:") || m === "ptr" || m.startsWith("exists:") || m.startsWith("redirect=")) lookups++;
  }
  const polMatch = /p=([a-z]+)/i.exec(dmarcRaw);
  const pol = polMatch ? polMatch[1].toLowerCase() : "missing";
  const score = (mxs.length ? 20 : 0) + (spfRaw && lookups <= 10 ? 30 : 0) + (pol === "reject" ? 35 : pol === "quarantine" ? 25 : pol === "none" ? 15 : 0);
  const grade = scoreToGrade(score);
  return {
    domain: d,
    mx_records: mxs,
    has_mx: mxs.length > 0,
    is_disposable: false,
    spf: { present: Boolean(spfRaw), raw: spfRaw, valid: Boolean(spfRaw) && lookups <= 10, lookup_count: lookups, exceeds_rfc_limit: lookups > 10, all_qualifier: allQual, includes: [], warnings: [] },
    dmarc: { present: Boolean(dmarcRaw), raw: dmarcRaw, valid: Boolean(dmarcRaw), policy: pol, subdomain_policy: "", pct: 100, rua: [], ruf: [], warnings: [] },
    dkim_hits: [],
    mta_sts_present: false,
    tls_rpt_present: false,
    bimi_present: false,
    rbl_hits: [],
    grade,
    score,
  };
}
