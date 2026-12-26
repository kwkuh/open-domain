/* Open-Domain v0.2 | Arterial Blood Visuals + Live Blood /v1 Engine & Direct Browser Fallback */
(function () {
  "use strict";

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const topbar = document.getElementById("od-topbar");
  const heroEl = document.querySelector(".od-hero");

  if (topbar && heroEl) {
    const syncTopbar = () => {
      const rect = heroEl.getBoundingClientRect();
      topbar.classList.toggle("is-dark", rect.bottom < 72);
    };
    window.addEventListener("scroll", syncTopbar, { passive: true });
    syncTopbar();
  }

  // =========================================================================
  // 1. HERO BACKGROUND: ARTERIAL HALFTONE & CIRCULATING BLOOD STREAMS
  // =========================================================================
  const heroCanvas = document.getElementById("od-hero-canvas");
  if (heroCanvas && !reducedMotion) {
    const ctx = heroCanvas.getContext("2d");
    let w = 0, h = 0, t = 0;
    const mouse = { x: -999, y: -999 };
    const resizeHero = () => {
      const r = heroCanvas.parentElement.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = r.width; h = r.height;
      heroCanvas.width = Math.floor(w * dpr);
      heroCanvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resizeHero();
    window.addEventListener("resize", resizeHero);
    heroCanvas.parentElement.addEventListener("mousemove", (e) => {
      const r = heroCanvas.getBoundingClientRect();
      mouse.x = e.clientX - r.left;
      mouse.y = e.clientY - r.top;
    });
    heroCanvas.parentElement.addEventListener("mouseleave", () => { mouse.x = -999; mouse.y = -999; });

    const drawHero = () => {
      t += 0.014;
      ctx.clearRect(0, 0, w, h);
      const gap = 28;
      for (let row = 0, y = 12; y < h; row++, y += gap) {
        const offset = (row % 2) * (gap * 0.5);
        for (let x = offset; x < w; x += gap) {
          const wave = Math.sin(x * 0.008 + t) * Math.cos(y * 0.01 - t * 0.7);
          const dist = Math.hypot(x - mouse.x, y - mouse.y);
          const boost = dist < 170 ? (1 - dist / 170) * 3.8 : 0;
          const r = Math.max(0.8, 1.5 + wave * 1.1 + boost);
          ctx.fillStyle = boost > 0.6 ? "rgba(8, 7, 9, 0.42)" : "rgba(8, 7, 9, 0.16)";
          ctx.beginPath();
          ctx.arc(x, y, r, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.save();
      ctx.lineCap = "round";
      for (let i = 0; i < 6; i++) {
        const yBase = h * (0.14 + i * 0.15);
        ctx.beginPath();
        for (let x = 0; x <= w; x += 36) {
          const y = yBase + Math.sin(x * 0.0045 + t * (0.9 + i * 0.12) + i) * 18;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = i % 2 === 0 ? "rgba(8, 7, 9, 0.16)" : "rgba(255, 240, 238, 0.12)";
        ctx.lineWidth = i % 2 === 0 ? 2.4 : 1.2;
        ctx.stroke();
      }
      ctx.restore();
      requestAnimationFrame(drawHero);
    };
    requestAnimationFrame(drawHero);
  }

  // =========================================================================
  // 2. LIVE VISCOUS BLOOD DRIPS UNDER THE MONUMENTAL WORDMARK
  // =========================================================================
  const dripCanvas = document.getElementById("od-drip-canvas");
  if (dripCanvas && !reducedMotion) {
    const ctx = dripCanvas.getContext("2d");
    let w = 0, h = 76;
    const drops = [];
    const initDrips = () => {
      const r = dripCanvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = Math.max(320, r.width);
      h = 76;
      dripCanvas.width = Math.floor(w * dpr);
      dripCanvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      drops.length = 0;
      const count = Math.min(26, Math.max(10, Math.floor(w / 44)));
      for (let i = 0; i < count; i++) {
        const seed = Math.sin((i + 1) * 91.7) * 43758.5453;
        const frac = seed - Math.floor(seed);
        drops.push({
          x: (i + 0.35 + frac * 0.35) * (w / count),
          maxLen: 22 + frac * 44,
          len: 10 + frac * 22,
          radius: 3.4 + (i % 4) * 1.35,
          speed: 0.16 + frac * 0.32,
          phase: frac * Math.PI * 2,
          falling: null
        });
      }
    };
    initDrips();
    window.addEventListener("resize", initDrips);

    const drawDrips = () => {
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = "#080709";
      ctx.fillRect(0, 0, w, 6);
      for (let i = 0; i < drops.length; i++) {
        const d = drops[i];
        d.phase += 0.015;
        d.len += d.speed * (0.45 + 0.55 * Math.sin(d.phase));
        if (d.len > d.maxLen) {
          if (!d.falling) {
            d.falling = { y: d.len, vy: 0.8, r: d.radius * 0.85, alpha: 1 };
          }
          d.len = 10 + (i % 5) * 2.5;
        }
        const neckW = Math.max(1.8, d.radius * 0.55);
        ctx.fillStyle = "#080709";
        ctx.beginPath();
        ctx.moveTo(d.x - d.radius * 1.4, 4);
        ctx.quadraticCurveTo(d.x - neckW, d.len * 0.45, d.x - d.radius, d.len - d.radius * 0.4);
        ctx.arc(d.x, d.len, d.radius, Math.PI, 0, true);
        ctx.quadraticCurveTo(d.x + neckW, d.len * 0.45, d.x + d.radius * 1.4, 4);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = "rgba(255, 71, 92, 0.55)";
        ctx.beginPath();
        ctx.arc(d.x - d.radius * 0.28, d.len - d.radius * 0.15, d.radius * 0.28, 0, Math.PI * 2);
        ctx.fill();

        if (d.falling) {
          d.falling.vy += 0.18;
          d.falling.y += d.falling.vy;
          d.falling.alpha -= 0.035;
          if (d.falling.y > h + 10 || d.falling.alpha <= 0) {
            d.falling = null;
          } else {
            ctx.fillStyle = "rgba(8, 7, 9, " + d.falling.alpha.toFixed(2) + ")";
            ctx.beginPath();
            ctx.arc(d.x, d.falling.y, d.falling.r, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }
      requestAnimationFrame(drawDrips);
    };
    requestAnimationFrame(drawDrips);
  }

  // =========================================================================
  // 3. BRANCHING ARTERIAL VEIN STREAM
  // =========================================================================
  const veinCanvas = document.getElementById("od-vein-canvas");
  let veinSurge = 0;
  if (veinCanvas && !reducedMotion) {
    const ctx = veinCanvas.getContext("2d");
    const strands = 14;
    let vw = 0, vh = 92, vt = 0;
    const smoothstep = (a, b, x) => {
      const u = Math.max(0, Math.min(1, (x - a) / (b - a)));
      return u * u * (3 - 2 * u);
    };
    const resizeVein = () => {
      const r = veinCanvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      vw = Math.max(320, r.width);
      vh = 92;
      veinCanvas.width = Math.floor(vw * dpr);
      veinCanvas.height = Math.floor(vh * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.lineCap = "round";
    };
    resizeVein();
    window.addEventListener("resize", resizeVein);

    const drawVeins = () => {
      vt += 0.022 + veinSurge * 0.04;
      veinSurge *= 0.94;
      ctx.clearRect(0, 0, vw, vh);
      const pulseX = ((vt * 0.24) % 1.25) * vw;
      const pulseW = vw * 0.08;
      for (let s = 0; s < strands; s++) {
        const yAt = (x) => {
          const u = x / vw;
          let y = vh * 0.5 + (s - (strands - 1) / 2) * 3.8 + Math.sin(u * 6 + s * 0.4) * 5;
          const branch = ((s & 1) ? 1 : -1) * 18 * smoothstep(0.18, 0.52, u) +
                         ((s & 2) ? 1 : -1) * 10 * smoothstep(0.45, 0.85, u);
          return y + branch;
        };
        const segGap = 24;
        const dashLen = 10;
        const speed = 28 + (s % 5) * 9;
        const offset = (vt * speed + s * 17) % segGap;
        for (let x = offset - segGap; x < vw + segGap; x += segGap) {
          const nearPulse = Math.abs(x - pulseX) < pulseW;
          ctx.beginPath();
          ctx.moveTo(x, yAt(x));
          ctx.lineTo(x + dashLen, yAt(x + dashLen));
          if (nearPulse || veinSurge > 0.35) {
            ctx.strokeStyle = nearPulse ? "#f6f2eb" : "#ff475c";
            ctx.lineWidth = nearPulse ? 3.1 : 2.5;
          } else {
            ctx.strokeStyle = s % 3 === 0 ? "#e5162c" : "#6c101d";
            ctx.lineWidth = s % 3 === 0 ? 2.4 : 1.8;
          }
          ctx.stroke();
        }
      }
      requestAnimationFrame(drawVeins);
    };
    requestAnimationFrame(drawVeins);
  }

  // =========================================================================
  // 4. COPY BUTTONS
  // =========================================================================
  document.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-copy]");
    if (!btn) return;
    const text = btn.getAttribute("data-copy");
    if (!text) return;
    const prev = btn.textContent;
    const flash = (label) => {
      btn.textContent = label;
      setTimeout(() => { btn.textContent = prev; }, 1400);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(() => flash("Copied"), () => flash("Copied"));
    } else {
      flash("Copied");
    }
  });

  // =========================================================================
  // 5. PURE CLIENT-SIDE MIRRORS (Static GitHub Pages Fallback)
  // =========================================================================
  const MULTI_TLDS = new Set([
    "co.id","or.id","ac.id","go.id","my.id","biz.id","web.id","sch.id","net.id",
    "co.uk","org.uk","ac.uk","gov.uk","com.au","net.au","org.au","co.jp","or.jp",
    "com.sg","com.my","com.br","com.cn","co.kr","co.in","co.nz","co.za",
    "github.io","pages.dev","workers.dev","vercel.app","netlify.app","a-i.sh","a-i.st"
  ]);
  const ICANN_RESERVED = new Set([
    "example","www","rdds","whois","nic","afrinic","alac","apnic","arin","aso","ccnso",
    "gac","gnso","iab","iana","iana-servers","icann","iesg","ietf","internic","irtf",
    "istf","lacnic","latnic","rfc-editor","ripe","root-servers","rssac","ssac"
  ]);
  const LEGACY_GTLDS = new Set(["com","net","org","info","biz","name","pro"]);
  const SAMPLE_COUNTRIES = new Set(["indonesia","singapore","malaysia","japan","france","germany","brazil","india","australia","canada","italy","spain","korea","china","idn","sgp","mys","jpn","usa"]);

  function normalizeDomain(raw) {
    let s = (raw || "").trim().toLowerCase();
    s = s.replace(/^https?:\/\//, "").split(/[/?#]/)[0];
    if (s.includes("@")) s = s.split("@").pop();
    if ((s.match(/:/g) || []).length === 1) s = s.split(":")[0];
    return s.replace(/^\.+|\.+$/g, "");
  }

  function splitPsl(raw) {
    const norm = normalizeDomain(raw);
    const parts = norm.split(".").filter(Boolean);
    if (parts.length < 2) return { input: raw, valid: false, normalized: norm };
    const lastTwo = parts.slice(-2).join(".");
    const tldLen = parts.length >= 3 && MULTI_TLDS.has(lastTwo) ? 2 : 1;
    const tld = parts.slice(-tldLen).join(".");
    const sld = parts[parts.length - tldLen - 1];
    const subdomain = parts.slice(0, parts.length - tldLen - 1).join(".");
    return {
      input: raw,
      normalized: norm,
      valid: /^[a-z0-9-]+(\.[a-z0-9-]+)+$/.test(norm) || /[^\x00-\x7f]/.test(norm),
      subdomain: subdomain || "(none)",
      sld, tld, apex: sld + "." + tld
    };
  }

  function checkSpec5(raw) {
    const p = splitPsl(raw);
    const s = (p.sld || "").toLowerCase();
    const t = (p.tld || "").toLowerCase();
    if (!s || !t) return { domain: raw, reserved: false, rule: "", reason: "" };
    if (ICANN_RESERVED.has(s)) return { domain: p.apex, reserved: true, rule: "ICANN Spec 5 §4-5", reason: "ICANN or IANA operational name" };
    if (/^..--/.test(s) && !s.startsWith("xn--")) return { domain: p.apex, reserved: true, rule: "ICANN Spec 5 §3", reason: "tagged label, reserved by registry rules" };
    if (t.length > 2 && !t.includes(".")) {
      if (s.length === 1) return { domain: p.apex, reserved: true, rule: "ICANN Spec 5 §2", reason: "single-character names are reserved" };
      if (!LEGACY_GTLDS.has(t)) {
        if (s.length === 2) return { domain: p.apex, reserved: true, rule: "ICANN Spec 5 §2", reason: "two-character names are reserved" };
        if (SAMPLE_COUNTRIES.has(s)) return { domain: p.apex, reserved: true, rule: "ICANN Spec 5 §6", reason: "country or territory name, reserved" };
      }
    }
    return { domain: p.apex, reserved: false, rule: "", reason: "Not reserved under ICANN Specification 5 rules" };
  }

  function punyAdapt(delta, numPoints, firstTime) {
    delta = firstTime ? Math.floor(delta / 700) : (delta >> 1);
    delta += Math.floor(delta / numPoints);
    let k = 0;
    while (delta > 455) { delta = Math.floor(delta / 35); k += 36; }
    return k + Math.floor((36 * delta) / (delta + 38));
  }
  function punyEncodeLabel(label) {
    if (/^[\x00-\x7f]*$/.test(label)) return label;
    const cps = Array.from(label).map((c) => c.codePointAt(0));
    let out = "xn--", basic = 0;
    for (const cp of cps) if (cp < 128) { out += String.fromCodePoint(cp); basic++; }
    let h = basic;
    if (basic > 0) out += "-";
    let n = 128, delta = 0, bias = 72;
    while (h < cps.length) {
      let m = 0x110000;
      for (const cp of cps) if (cp >= n && cp < m) m = cp;
      delta += (m - n) * (h + 1); n = m;
      for (const cp of cps) {
        if (cp < n) delta++;
        else if (cp === n) {
          let q = delta;
          for (let k = 36; ; k += 36) {
            const t = k <= bias ? 1 : (k >= bias + 26 ? 26 : k - bias);
            if (q < t) break;
            const d = t + ((q - t) % (36 - t));
            out += String.fromCharCode(d < 26 ? d + 97 : d - 26 + 48);
            q = Math.floor((q - t) / (36 - t));
          }
          out += String.fromCharCode(q < 26 ? q + 97 : q - 26 + 48);
          bias = punyAdapt(delta, h + 1, h === basic);
          delta = 0; h++;
        }
      }
      delta++; n++;
    }
    return out;
  }
  function punyDecodeLabel(label) {
    const low = label.toLowerCase();
    if (!low.startsWith("xn--")) return label;
    const body = low.slice(4), dash = body.lastIndexOf("-"), cps = [];
    let idx = 0;
    if (dash > -1) { for (let i = 0; i < dash; i++) cps.push(body.charCodeAt(i)); idx = dash + 1; }
    let n = 128, i = 0, bias = 72;
    while (idx < body.length) {
      const oldi = i; let w = 1;
      for (let k = 36; ; k += 36) {
        const ch = body.charCodeAt(idx++);
        const digit = ch >= 97 && ch <= 122 ? ch - 97 : (ch >= 48 && ch <= 57 ? ch - 48 + 26 : -1);
        if (digit < 0) return label;
        i += digit * w;
        const t = k <= bias ? 1 : (k >= bias + 26 ? 26 : k - bias);
        if (digit < t) break;
        w *= (36 - t);
      }
      const len = cps.length + 1;
      bias = punyAdapt(i - oldi, len, oldi === 0);
      n += Math.floor(i / len); i %= len;
      cps.splice(i++, 0, n);
    }
    return String.fromCodePoint(...cps);
  }

  function parseCidr(raw) {
    const [ipStr, prefStr] = raw.trim().split("/");
    const octs = (ipStr || "").split(".").map(Number);
    if (octs.length !== 4 || octs.some((x) => !Number.isInteger(x) || x < 0 || x > 255)) throw new Error("Invalid IPv4 address");
    const prefix = prefStr === undefined ? 32 : Number(prefStr);
    if (!Number.isInteger(prefix) || prefix < 0 || prefix > 32) throw new Error("Prefix must be 0..32");
    const ip = (((octs[0] << 24) >>> 0) | (octs[1] << 16) | (octs[2] << 8) | octs[3]) >>> 0;
    const mask = prefix === 0 ? 0 : ((0xffffffff << (32 - prefix)) >>> 0);
    const wildcard = (~mask) >>> 0;
    const net = (ip & mask) >>> 0;
    const bcast = (net | wildcard) >>> 0;
    const fmt = (u) => [(u >>> 24) & 255, (u >>> 16) & 255, (u >>> 8) & 255, u & 255].join(".");
    const total = Math.pow(2, 32 - prefix);
    const usable = prefix === 32 ? 1 : (prefix === 31 ? 2 : total - 2);
    const first = prefix >= 31 ? net : (net + 1) >>> 0;
    const last = prefix >= 31 ? bcast : (bcast - 1) >>> 0;
    const a = octs[0], b = octs[1];
    const scope = a === 10 || (a === 172 && b >= 16 && b <= 31) || (a === 192 && b === 168) ? "Private (RFC 1918)"
      : a === 127 ? "Loopback (RFC 1122)"
      : (a === 100 && b >= 64 && b <= 127) ? "CGNAT (RFC 6598)"
      : "Public Routable";
    return { cidr: fmt(ip) + "/" + prefix, network: fmt(net), broadcast: fmt(bcast), netmask: fmt(mask), wildcard: fmt(wildcard), range: fmt(first) + " .. " + fmt(last), usable_hosts: usable, total_addresses: total, scope };
  }

  function genHacks(word) {
    const w = word.toLowerCase().replace(/[^a-z0-9]/g, "");
    const tlds = ["ai","io","sh","st","id","me","co","to","ly","gg","md","is","it","in","us","so","tv","cc","vc","ac","fm","im","ch","de","nl","se","fr","uk","jp","sg","au","ca","app","dev","bot","com","net","org","xyz","run","pub","one","pro","red","now","box","art","bio","ink","law","map","med","cloud","tools","space","works","codes","build","stack","agent","world"];
    return tlds.filter((t) => w.length > t.length && w.endsWith(t)).map((t) => ({ domain: w.slice(0, w.length - t.length) + "." + t, tld: "." + t }));
  }

  function genTwist(raw) {
    const p = splitPsl(raw);
    if (!p.sld || !p.tld) return [];
    const s = p.sld, t = p.tld, seen = new Set([s + "." + t]), out = [];
    const add = (d, f) => { if (!seen.has(d) && out.length < 40) { seen.add(d); out.push({ domain: d, fuzzer: f }); } };
    for (let i = 0; i < s.length && s.length > 2; i++) add(s.slice(0, i) + s.slice(i + 1) + "." + t, "omission");
    for (let i = 0; i < s.length - 1; i++) if (s[i] !== s[i + 1]) add(s.slice(0, i) + s[i + 1] + s[i] + s.slice(i + 2) + "." + t, "transposition");
    for (let i = 0; i < s.length; i++) add(s.slice(0, i) + s[i] + s.slice(i) + "." + t, "repetition");
    for (let i = 1; i < s.length && s.length > 2; i++) add(s.slice(0, i) + "-" + s.slice(i) + "." + t, "hyphenation");
    const hom = { l: ["1","i"], i: ["1","l"], o: ["0"], m: ["rn"], w: ["vv"], s: ["5"] };
    for (let i = 0; i < s.length; i++) (hom[s[i]] || []).forEach((r) => add(s.slice(0, i) + r + s.slice(i + 1) + "." + t, "homoglyph"));
    ["com","net","org","io","ai","dev","app","sh","id","co","gg"].forEach((nt) => { if (nt !== t) add(s + "." + nt, "tld-swap"); });
    return out;
  }

  function parseSpf(txt) {
    if (!txt) return { present: false, valid: false, lookups: 0, policy: "missing" };
    const low = txt.toLowerCase();
    let lookups = 0, policy = "missing";
    for (const part of low.split(/\s+/)) {
      const m = part.replace(/^[+\-~?]/, "");
      if (m === "all") policy = part;
      else if (m.startsWith("include:") || m === "a" || m.startsWith("a:") || m.startsWith("a/") || m === "mx" || m.startsWith("mx:") || m.startsWith("ptr") || m.startsWith("exists:") || m.startsWith("redirect=")) lookups++;
    }
    return { present: true, raw: txt, lookups, exceeds_rfc_limit: lookups > 10, valid: lookups <= 10, policy };
  }

  // =========================================================================
  // 6. INTERACTIVE WORKBENCH CONTROLLER (Auto-detects Blood /v1/* API!)
  // =========================================================================
  const TABS = {
    dotdb: {
      placeholder: "santai (try: wafa, blood, opendomain)",
      defaultVal: "santai",
      options: [
        { value: "fast", label: "Fast (~148 TLDs)" },
        { value: "all", label: "Full (~2,400 TLDs)" }
      ],
      cli: (v, opt) => "opendomain dotdb " + (v || "santai") + " --" + (opt || "fast")
    },
    rdap: {
      placeholder: "wafa.st (try: santai.ai, open-domain.com)",
      defaultVal: "wafa.st",
      options: null,
      cli: (v) => "opendomain rdap " + (v || "wafa.st") + " --json"
    },
    market: {
      placeholder: "santai.com (try: wafast.com, open-domain.com)",
      defaultVal: "santai.com",
      options: null,
      cli: (v) => "opendomain aftermarket " + (v || "santai.com") + " --json"
    },
    hosting: {
      placeholder: "github.com (try: blood-lang.org, exa.ai)",
      defaultVal: "github.com",
      options: null,
      cli: (v) => "opendomain hosting " + (v || "github.com") + " --json"
    },
    site: {
      placeholder: "exa.ai (try: blood-lang.org, wafa.st)",
      defaultVal: "exa.ai",
      options: null,
      cli: (v) => "opendomain site " + (v || "exa.ai") + " --json"
    },
    dns: {
      placeholder: "blood-lang.org",
      defaultVal: "blood-lang.org",
      options: [
        { value: "A", label: "A" }, { value: "AAAA", label: "AAAA" },
        { value: "MX", label: "MX" }, { value: "NS", label: "NS" },
        { value: "TXT", label: "TXT" }, { value: "CNAME", label: "CNAME" },
        { value: "SOA", label: "SOA" }, { value: "CAA", label: "CAA" }
      ],
      cli: (v, opt) => "opendomain prop " + (v || "blood-lang.org") + " " + (opt || "A") + " --json"
    },
    mail: {
      placeholder: "exa.ai",
      defaultVal: "exa.ai",
      options: null,
      cli: (v) => "opendomain mail " + (v || "exa.ai") + " --json"
    },
    utils: {
      placeholder: "indonesia.shop / münchen.de / 192.168.10.42/24",
      defaultVal: "indonesia.shop",
      options: [
        { value: "reserved", label: "ICANN Spec 5" },
        { value: "psl", label: "PSL & Punycode" },
        { value: "twist", label: "Typosquat" },
        { value: "hack", label: "Domain Hacks" },
        { value: "cidr", label: "IPv4 CIDR" }
      ],
      cli: (v, opt) => "opendomain " + (opt || "reserved") + " " + (v || "indonesia.shop") + " --json"
    }
  };

  let activeTab = "dotdb";
  let bloodApiReady = false;
  const inputEl = document.getElementById("od-wb-input");
  const typeEl = document.getElementById("od-wb-type");
  const runBtn = document.getElementById("od-wb-run");
  const outEl = document.getElementById("od-wb-output");
  const cliEl = document.getElementById("od-cli-cmd");
  const copyCliBtn = document.getElementById("od-cli-copy");
  const pulseLabel = document.getElementById("od-pulse-label");
  const modeNote = document.getElementById("od-wb-mode-note");

  function syncOptions(tabKey) {
    const opts = TABS[tabKey].options;
    if (!opts) {
      typeEl.style.display = "none";
      return;
    }
    typeEl.style.display = "";
    typeEl.innerHTML = opts.map((o) => '<option value="' + o.value + '">' + o.label + "</option>").join("");
  }

  function syncCliEcho() {
    const cfg = TABS[activeTab];
    const cmd = cfg.cli(inputEl.value.trim(), typeEl.value);
    cliEl.textContent = "$ " + cmd;
    copyCliBtn.setAttribute("data-copy", cmd);
  }

  async function dohQuery(domain, type, url) {
    const t0 = performance.now();
    const res = await fetch(url + "?name=" + encodeURIComponent(domain) + "&type=" + encodeURIComponent(type) + "&do=true", {
      headers: { Accept: "application/dns-json" }
    });
    const data = await res.json();
    return { data, ms: Math.round(performance.now() - t0) };
  }

  function fmtDotDb(j) {
    const lines = [
      "DOTDB       keyword=" + j.keyword + "  mode=" + j.mode + "  checked=" + j.checked_tlds + "  elapsed=" + j.elapsed_ms + "ms",
      "SUMMARY     taken=" + j.taken_count + "  available=" + j.available_count + "  reserved=" + j.reserved_count + "  unknown=" + j.unknown_count + "  rdap_confirmed=" + j.rdap_confirmed_count,
      "",
      "TAKEN (" + j.taken.length + "):",
      "  " + (j.taken.length ? j.taken.join(", ") : "(none)")
    ];
    if (j.hacks && j.hacks.length) {
      lines.push("", "DOMAIN HACKS (" + j.hacks.length + "):");
      j.hacks.forEach((h) => lines.push("  [" + h.status + "] " + h.domain + (h.note ? "  (" + h.note + ")" : "")));
    }
    if (j.reserved && j.reserved.length) {
      lines.push("", "ICANN SPEC 5 RESERVED (" + j.reserved.length + "): " + j.reserved.slice(0, 18).map((r) => r.domain).join(", "));
    }
    if (j.available && j.available.length) {
      lines.push("", "OPEN SAMPLE (" + j.available.length + " total): " + j.available.slice(0, 24).join(", ") + (j.available.length > 24 ? " ..." : ""));
    }
    return lines.join("\n");
  }

  function fmtRdap(r) {
    const lines = [
      "DOMAIN      " + r.domain,
      "STATUS      " + r.status_label + "  (available=" + r.available + ", reserved=" + r.reserved + ", source=" + r.source + ")",
      "PHASE       " + (r.phase ? r.phase.label + " : " + r.phase.detail : "-")
    ];
    if (r.phase && r.phase.drop_from) lines.push("DROP WINDOW " + r.phase.drop_from + " .. " + r.phase.drop_by + " (gTLD estimate)");
    if (r.reserved_reason) lines.push("RESERVED    " + r.reserved_reason);
    if (r.registrar) lines.push("REGISTRAR   " + r.registrar);
    if (r.created_at) lines.push("CREATED     " + r.created_at + (r.age_days >= 0 ? " (" + r.age_days + "d)" : ""));
    if (r.expires_at) lines.push("EXPIRES     " + r.expires_at + (r.days_until_expiry >= 0 ? " (" + r.days_until_expiry + "d left)" : ""));
    lines.push("DNSSEC      " + (r.dnssec_signed ? "signed" : "unsigned"));
    if (r.nameservers && r.nameservers.length) lines.push("NAMESERVERS " + r.nameservers.join(", "));
    if (r.epp_statuses && r.epp_statuses.length) lines.push("EPP         " + r.epp_statuses.join(", "));
    if (r.error) lines.push("ERROR       " + r.error);
    return lines.join("\n");
  }

  function fmtMarket(a) {
    const lines = [
      "AFTERMARKET " + a.domain + "  |  for_sale=" + a.for_sale + (a.cheapest_usd > 0 ? "  cheapest=$" + a.cheapest_usd : "")
    ];
    if (!a.listings || !a.listings.length) {
      lines.push("LISTINGS    No active aftermarket listing detected via Afternic, Sedo, NS, or redirects.");
    } else {
      a.listings.forEach((l) => {
        const p = l.price_usd > 0 ? "$" + l.price_usd + " (" + l.kind + ")" : l.kind;
        const m = l.min_offer_usd > 0 ? "  min=$" + l.min_offer_usd : "";
        lines.push("  [" + l.name + "] " + p + m + "  (" + l.evidence + ")", "    " + l.url);
      });
    }
    return lines.join("\n");
  }

  function fmtHosting(h) {
    const lines = [
      "HOSTING     " + h.host + "  (web=" + h.web_host + ", " + h.elapsed_ms + "ms)",
      "PROVIDER    " + (h.provider_name ? h.provider_name + " (" + h.provider_category + ", via " + h.provider_source + ")" : "(unknown / masked)")
    ];
    if (h.cdn_name) lines.push("CDN / PROXY " + h.cdn_name + (h.origin_masked ? " (origin hidden)" : ""));
    if (h.dns_provider) lines.push("DNS         " + h.dns_provider + " (" + (h.nameservers || []).join(", ") + ")");
    if (h.email_provider) lines.push("EMAIL       " + h.email_provider + " (" + (h.mx_records || []).join(", ") + ")");
    if (h.http_status) lines.push("HTTP        " + h.http_status + (h.http_server ? "  server=" + h.http_server : ""));
    if (h.ips && h.ips.length) {
      lines.push("ADDRESSES:");
      h.ips.forEach((ip) => {
        lines.push("  " + ip.ip + "  " + (ip.asn ? "AS" + ip.asn + " " + ip.as_name : "") + "  [" + ip.country + "]  " + ip.prefix + (ip.network_owner ? "  owner=" + ip.network_owner : ""));
      });
    }
    if (h.listing_state) lines.push("LISTING     " + h.listing_state + " (" + (h.listing_evidence || []).join("; ") + ")");
    if (h.notes && h.notes.length) h.notes.forEach((n) => lines.push("NOTE        " + n));
    return lines.join("\n");
  }

  function fmtSite(s) {
    return [
      "SITE STATUS " + s.domain + "  |  STATE=" + s.state + "  HTTP=" + s.http_status,
      "WHY         " + s.why,
      s.title ? "TITLE       " + s.title : "",
      s.final_host && s.final_host !== s.domain ? "FINAL HOST  " + s.final_host : "",
      s.nameservers && s.nameservers.length ? "NAMESERVERS " + s.nameservers.join(", ") : ""
    ].filter(Boolean).join("\n");
  }

  async function runViaBloodApi(val, opt) {
    if (activeTab === "dotdb") {
      const r = await fetch("/v1/dotdb?q=" + encodeURIComponent(val) + "&mode=" + encodeURIComponent(opt || "fast"));
      return fmtDotDb(await r.json());
    }
    if (activeTab === "rdap") {
      const r = await fetch("/v1/rdap?d=" + encodeURIComponent(val));
      return fmtRdap(await r.json());
    }
    if (activeTab === "market") {
      const r = await fetch("/v1/aftermarket?d=" + encodeURIComponent(val));
      return fmtMarket(await r.json());
    }
    if (activeTab === "hosting") {
      const r = await fetch("/v1/hosting?d=" + encodeURIComponent(val));
      return fmtHosting(await r.json());
    }
    if (activeTab === "site") {
      const r = await fetch("/v1/site?d=" + encodeURIComponent(val));
      return fmtSite(await r.json());
    }
    if (activeTab === "dns") {
      const r = await fetch("/v1/prop?d=" + encodeURIComponent(val) + "&type=" + encodeURIComponent(opt || "A"));
      const p = await r.json();
      const lines = [
        "PROPAGATION " + p.domain + " " + p.rtype + "  |  " + p.percent + "% match (" + p.match_count + "/" + p.resolvers_checked + ")  consistent=" + p.consistent,
        p.expected && p.expected.length ? "EXPECTED    " + p.expected.join(", ") + " (/24 pool aware)" : "",
        ""
      ];
      (p.results || []).forEach((e) => {
        lines.push("  [" + e.state.padEnd(9, " ") + "] " + e.resolver + "  TTL=" + e.ttl + " -> " + (e.values && e.values.length ? e.values.join(", ") : "(none)"));
      });
      return lines.filter((x) => x !== undefined).join("\n");
    }
    if (activeTab === "mail") {
      const r = await fetch("/v1/mail?d=" + encodeURIComponent(val));
      const m = await r.json();
      return [
        "MAIL AUDIT  " + m.domain + "  |  GRADE " + m.grade + " (" + m.score + "/100)",
        "MX          " + (m.mx_records && m.mx_records.length ? m.mx_records.join(", ") : "(none)"),
        "SPF         present=" + m.spf.present + "  valid=" + m.spf.valid + "  lookups=" + m.spf.lookup_count + "/10  policy=" + m.spf.all_qualifier,
        m.spf.raw ? "            " + m.spf.raw : "",
        "DMARC       present=" + m.dmarc.present + "  valid=" + m.dmarc.valid + "  policy=" + m.dmarc.policy + "  pct=" + m.dmarc.pct + "%",
        m.dmarc.raw ? "            " + m.dmarc.raw : "",
        "DKIM        " + (m.dkim_hits && m.dkim_hits.length ? m.dkim_hits.map((h) => h.selector + "(" + h.key_type + ")").join(", ") : "no common selector found"),
        "EXTRAS      MTA-STS=" + m.mta_sts_present + "  TLS-RPT=" + m.tls_rpt_present + "  BIMI=" + m.bimi_present
      ].filter(Boolean).join("\n");
    }
    if (activeTab === "utils") {
      if (opt === "reserved") {
        const r = await fetch("/v1/reserved?d=" + encodeURIComponent(val));
        return JSON.stringify(await r.json(), null, 2);
      }
      if (opt === "psl") {
        const r = await fetch("/v1/psl?d=" + encodeURIComponent(val));
        return JSON.stringify(await r.json(), null, 2);
      }
      if (opt === "cidr") {
        const r = await fetch("/v1/cidr?c=" + encodeURIComponent(val));
        return JSON.stringify(await r.json(), null, 2);
      }
      if (opt === "twist") {
        const r = await fetch("/v1/twist?d=" + encodeURIComponent(val) + "&limit=40");
        const perms = await r.json();
        return "PERMUTATIONS " + val + " (" + perms.length + ")\n\n" + perms.map((p) => "  [" + p.fuzzer.padEnd(13, " ") + "]  " + p.domain).join("\n");
      }
      const hacks = genHacks(val);
      return hacks.length ? "DOMAIN HACKS '" + val + "'\n\n" + hacks.map((h) => "  " + h.domain.padEnd(20, " ") + h.tld).join("\n") : "No TLD suffix hack found for '" + val + "'.";
    }
    return "";
  }

  async function runBrowserFallback(val, opt) {
    if (activeTab === "dotdb") {
      const kw = val.toLowerCase().replace(/[^a-z0-9-]/g, "");
      const tlds = ["com","net","org","io","ai","id","co","dev","app","xyz","me","us","de","uk","fr","jp","sg","st","sh","gg","to","ly","tv","cc","co.id","co.uk","my.id","tech","cloud","site","shop","store"];
      const t0 = performance.now();
      const results = await Promise.all(tlds.map(async (t) => {
        const dom = kw + "." + t;
        try {
          const { data } = await dohQuery(dom, "NS", "https://cloudflare-dns.com/dns-query");
          const hasNs = data.Status === 0 && (data.Answer || []).some((a) => a.type === 2);
          return { dom, status: hasNs ? "taken" : (data.Status === 3 ? "available" : "unknown") };
        } catch { return { dom, status: "unknown" }; }
      }));
      const ms = Math.round(performance.now() - t0);
      const taken = results.filter((r) => r.status === "taken").map((r) => r.dom);
      const open = results.filter((r) => r.status === "available").map((r) => r.dom);
      const hacks = genHacks(kw);
      return [
        "DOTDB (Browser 32-TLD Preview)  keyword=" + kw + "  elapsed=" + ms + "ms",
        "TAKEN (" + taken.length + "): " + (taken.join(", ") || "(none)"),
        "OPEN  (" + open.length + "): " + (open.slice(0, 18).join(", ") || "(none)"),
        hacks.length ? "HACKS: " + hacks.map((h) => h.domain).join(", ") : "",
        "",
        "Run `opendomain serve` or `opendomain dotdb " + kw + " --all` for the full calibrated ~2,400-TLD Blood engine (IANA + PSL + Spec 5 + RDAP)."
      ].filter(Boolean).join("\n");
    }
    if (activeTab === "rdap") {
      const d = splitPsl(val).apex || normalizeDomain(val);
      const t0 = performance.now();
      const res = await fetch("https://rdap.org/domain/" + encodeURIComponent(d), { headers: { Accept: "application/rdap+json, application/json" } });
      const ms = Math.round(performance.now() - t0);
      if (res.status === 404) return "DOMAIN      " + d + "\nSTATUS      available (HTTP 404 in " + ms + " ms)";
      const j = await res.json();
      const ev = (k) => ((j.events || []).find((e) => (e.eventAction || "").toLowerCase() === k) || {}).eventDate || "-";
      const nss = (j.nameservers || []).map((n) => (n.ldhName || "").toLowerCase()).filter(Boolean);
      return [
        "DOMAIN      " + (j.ldhName || d).toLowerCase() + "  (" + ms + " ms)",
        "CREATED     " + ev("registration"),
        "EXPIRES     " + ev("expiration"),
        "NAMESERVERS " + (nss.join(", ") || "-"),
        "EPP         " + ((j.status || []).join(", ") || "-")
      ].join("\n");
    }
    if (activeTab === "market" || activeTab === "hosting" || activeTab === "site") {
      return "Live " + activeTab.toUpperCase() + " inspection requires direct non-CORS HTTP/RDAP/Cymru sockets.\n\nRun locally with one command:\n  $ opendomain serve --port 4825\n  # or CLI:\n  $ " + TABS[activeTab].cli(val, opt);
    }
    if (activeTab === "dns") {
      const d = normalizeDomain(val), rt = opt || "A";
      const [cf, gg] = await Promise.all([
        dohQuery(d, rt, "https://cloudflare-dns.com/dns-query"),
        dohQuery(d, rt, "https://dns.google/resolve")
      ]);
      const fmtAns = (r) => (r.data.Answer || []).map((a) => "    " + rt + "  TTL=" + a.TTL + "  " + a.data).join("\n") || "    (no records)";
      return [
        "PROPAGATION  " + d + "  " + rt + "  (live browser DoH)",
        "DNSSEC AD    Cloudflare=" + Boolean(cf.data.AD) + "  Google=" + Boolean(gg.data.AD),
        "",
        "  [Cloudflare 1.1.1.1]  " + cf.ms + " ms", fmtAns(cf), "",
        "  [Google 8.8.8.8]      " + gg.ms + " ms", fmtAns(gg)
      ].join("\n");
    }
    if (activeTab === "mail") {
      const d = normalizeDomain(val);
      const [mx, txt, dmarc] = await Promise.all([
        dohQuery(d, "MX", "https://cloudflare-dns.com/dns-query"),
        dohQuery(d, "TXT", "https://cloudflare-dns.com/dns-query"),
        dohQuery("_dmarc." + d, "TXT", "https://cloudflare-dns.com/dns-query")
      ]);
      const cleanTxt = (r) => (r.data.Answer || []).map((a) => a.data.replace(/^"|"$/g, "").replace(/"\s*"/g, ""));
      const spfRaw = cleanTxt(txt).find((t) => t.toLowerCase().startsWith("v=spf1")) || "";
      const dmarcRaw = cleanTxt(dmarc).find((t) => t.toLowerCase().startsWith("v=dmarc1")) || "";
      const spf = parseSpf(spfRaw);
      const mxs = (mx.data.Answer || []).map((a) => a.data);
      return [
        "MAIL AUDIT  " + d + "  (live DoH)",
        "MX          " + (mxs.length ? mxs.join(", ") : "(none)"),
        "SPF         present=" + spf.present + "  lookups=" + spf.lookups + "/10  valid=" + spf.valid + "  policy=" + spf.policy,
        spfRaw ? "            " + spfRaw : "",
        "DMARC       present=" + Boolean(dmarcRaw),
        dmarcRaw ? "            " + dmarcRaw : ""
      ].filter(Boolean).join("\n");
    }
    if (activeTab === "utils") {
      if (opt === "reserved") return JSON.stringify(checkSpec5(val), null, 2);
      if (opt === "psl") {
        const norm = normalizeDomain(val);
        const ascii = norm.split(".").map(punyEncodeLabel).join(".");
        const unicode = ascii.split(".").map(punyDecodeLabel).join(".");
        return JSON.stringify({ input: val, ascii, unicode, is_idn: ascii !== unicode || ascii.includes("xn--"), ...splitPsl(ascii) }, null, 2);
      }
      if (opt === "twist") {
        const perms = genTwist(val);
        return "PERMUTATIONS " + val + " (" + perms.length + ")\n\n" + perms.map((p) => "  [" + p.fuzzer.padEnd(13, " ") + "]  " + p.domain).join("\n");
      }
      if (opt === "hack") {
        const hacks = genHacks(val);
        return hacks.length ? "DOMAIN HACKS '" + val + "'\n\n" + hacks.map((h) => "  " + h.domain.padEnd(20, " ") + h.tld).join("\n") : "No hack found for '" + val + "'.";
      }
      if (opt === "cidr") return JSON.stringify(parseCidr(val), null, 2);
    }
    return "";
  }

  async function runWorkbench() {
    const val = inputEl.value.trim() || TABS[activeTab].defaultVal;
    const opt = typeEl.value;
    syncCliEcho();
    veinSurge = 1.0;
    if (pulseLabel) pulseLabel.textContent = bloodApiReady ? "BLOOD ENGINE · PUMPING..." : "BROWSER FALLBACK · PUMPING...";
    outEl.textContent = "Running " + activeTab + " on " + val + (activeTab === "dotdb" && opt === "all" ? " (scanning ~2,400 IANA + PSL extensions)..." : "...");
    try {
      const txt = bloodApiReady ? await runViaBloodApi(val, opt) : await runBrowserFallback(val, opt);
      outEl.textContent = txt;
      if (pulseLabel) pulseLabel.textContent = bloodApiReady ? "BLOOD NATIVE ENGINE · /v1 LIVE" : "LIVE BROWSER ENGINE · READY";
    } catch (err) {
      if (pulseLabel) pulseLabel.textContent = "ENGINE · ERROR";
      outEl.textContent = "Error: " + (err && err.message ? err.message : String(err)) + "\n\nRun in CLI: $ " + TABS[activeTab].cli(val, opt);
    }
  }

  document.querySelectorAll(".od-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      document.querySelectorAll(".od-tab").forEach((t) => t.setAttribute("aria-selected", "false"));
      tab.setAttribute("aria-selected", "true");
      activeTab = tab.getAttribute("data-tab");
      const cfg = TABS[activeTab];
      inputEl.value = cfg.defaultVal;
      inputEl.placeholder = cfg.placeholder;
      syncOptions(activeTab);
      syncCliEcho();
      runWorkbench();
    });
  });

  async function boot() {
    if (!inputEl || !runBtn) return;
    syncOptions(activeTab);
    try {
      const r = await fetch("/v1/health", { cache: "no-store" });
      if (r.ok) {
        const j = await r.json();
        if (j && j.ok && j.engine === "blood-native") {
          bloodApiReady = true;
          if (pulseLabel) pulseLabel.textContent = "BLOOD NATIVE ENGINE · /v1 LIVE";
          if (modeNote) modeNote.textContent = "Connected to local Blood v" + j.version + " /v1/* API (zero CORS limits)";
        }
      }
    } catch {
      bloodApiReady = false;
      if (pulseLabel) pulseLabel.textContent = "LIVE BROWSER ENGINE · READY";
      if (modeNote) modeNote.textContent = "Direct DoH / RDAP fallback · Run `opendomain serve` for full ~2,400-TLD Blood API";
    }
    inputEl.addEventListener("input", syncCliEcho);
    typeEl.addEventListener("change", () => { syncCliEcho(); runWorkbench(); });
    inputEl.addEventListener("keydown", (e) => { if (e.key === "Enter") runWorkbench(); });
    runBtn.addEventListener("click", runWorkbench);
    syncCliEcho();
    runWorkbench();
  }

  boot();
})();
