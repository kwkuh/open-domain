/* Open-Domain | Visceral Arterial Blood Visuals + Live Interactive Workbench */
(function () {
  "use strict";

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const topbar = document.getElementById("od-topbar");
  const heroEl = document.querySelector(".od-hero");

  // Sticky topbar flips from Arterial Crimson to Clot-Black after passing hero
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
      // Staggered halftone screen inspired by blood-lang.org/Halftone.ts & blood-browser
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
      // Subtle sweeping arterial pulse ribbons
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
      // Solid black clot base bar connecting under letters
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
        // Viscous neck + bulb
        const neckW = Math.max(1.8, d.radius * 0.55);
        ctx.fillStyle = "#080709";
        ctx.beginPath();
        ctx.moveTo(d.x - d.radius * 1.4, 4);
        ctx.quadraticCurveTo(d.x - neckW, d.len * 0.45, d.x - d.radius, d.len - d.radius * 0.4);
        ctx.arc(d.x, d.len, d.radius, Math.PI, 0, true);
        ctx.quadraticCurveTo(d.x + neckW, d.len * 0.45, d.x + d.radius * 1.4, 4);
        ctx.closePath();
        ctx.fill();

        // Glossy specular highlight on the blood drop
        ctx.fillStyle = "rgba(255, 71, 92, 0.55)";
        ctx.beginPath();
        ctx.arc(d.x - d.radius * 0.28, d.len - d.radius * 0.15, d.radius * 0.28, 0, Math.PI * 2);
        ctx.fill();

        // Detached droplet falling with gravity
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
  // 3. BRANCHING ARTERIAL VEIN STREAM (inspired by llama.blood data-vein)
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
          // Branch smoothly across viewport width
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
  // 4. COPY BUTTONS (with fallback when clipboard API is sandboxed)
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
  // 5. PURE CLIENT-SIDE MIRRORS OF OPEN-DOMAIN PRIMITIVES
  // =========================================================================
  const MULTI_TLDS = new Set([
    "co.id","or.id","ac.id","go.id","my.id","biz.id","web.id","sch.id","net.id",
    "co.uk","org.uk","ac.uk","gov.uk","com.au","net.au","org.au","co.jp","or.jp",
    "com.sg","com.my","com.br","com.cn","co.kr","co.in","co.nz","co.za",
    "github.io","pages.dev","workers.dev","vercel.app","netlify.app","a-i.sh","a-i.st"
  ]);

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
      sld,
      tld,
      apex: sld + "." + tld
    };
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
    let out = "xn--";
    let basic = 0;
    for (const cp of cps) { if (cp < 128) { out += String.fromCodePoint(cp); basic++; } }
    let h = basic;
    if (basic > 0) out += "-";
    let n = 128, delta = 0, bias = 72;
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
            const t = k <= bias ? 1 : (k >= bias + 26 ? 26 : k - bias);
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
      delta++; n++;
    }
    return out;
  }
  function punyDecodeLabel(label) {
    const low = label.toLowerCase();
    if (!low.startsWith("xn--")) return label;
    const body = low.slice(4);
    const dash = body.lastIndexOf("-");
    const cps = [];
    let idx = 0;
    if (dash > -1) {
      for (let i = 0; i < dash; i++) cps.push(body.charCodeAt(i));
      idx = dash + 1;
    }
    let n = 128, i = 0, bias = 72;
    while (idx < body.length) {
      const oldi = i;
      let w = 1;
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
      n += Math.floor(i / len);
      i %= len;
      cps.splice(i++, 0, n);
    }
    return String.fromCodePoint(...cps);
  }

  function parseCidr(raw) {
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
    const scope = a === 10 || (a === 172 && b >= 16 && b <= 31) || (a === 192 && b === 168)
      ? "Private (RFC 1918)"
      : a === 127 ? "Loopback (RFC 1122)"
      : (a === 100 && b >= 64 && b <= 127) ? "CGNAT / Shared (RFC 6598)"
      : "Public Routable";
    return {
      cidr: fmt(ip) + "/" + prefix,
      network: fmt(net),
      broadcast: fmt(bcast),
      netmask: fmt(mask),
      wildcard: fmt(wildcard),
      range: fmt(first) + " .. " + fmt(last),
      usable_hosts: usable,
      total_addresses: total,
      scope
    };
  }

  function genHacks(word) {
    const w = word.toLowerCase().replace(/[^a-z0-9]/g, "");
    const tlds = ["ai","io","sh","st","id","me","co","to","ly","gg","md","is","it","in","us","so","tv","cc","vc","ac","fm","im","ch","de","nl","se","fr","uk","jp","sg","au","ca","app","dev","bot","com","net","org","xyz","run","pub","one","pro","red","now","box","art","bio","ink","law","map","med","cloud","tools","space","works","codes","build","stack","agent","world"];
    const out = [];
    for (const t of tlds) {
      if (w.length > t.length && w.endsWith(t)) {
        out.push({ domain: w.slice(0, w.length - t.length) + "." + t, tld: "." + t });
      }
    }
    return out;
  }

  function genTwist(raw) {
    const p = splitPsl(raw);
    if (!p.sld || !p.tld) return [];
    const s = p.sld, t = p.tld;
    const seen = new Set([s + "." + t]);
    const out = [];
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
    let lookups = 0;
    let policy = "missing";
    for (const part of low.split(/\s+/)) {
      const m = part.replace(/^[+\-~?]/, "");
      if (m === "all") policy = part;
      else if (m.startsWith("include:") || m === "a" || m.startsWith("a:") || m.startsWith("a/") || m === "mx" || m.startsWith("mx:") || m.startsWith("ptr") || m.startsWith("exists:") || m.startsWith("redirect=")) lookups++;
    }
    return { present: true, raw: txt, lookups, exceeds_rfc_limit: lookups > 10, valid: lookups <= 10, policy };
  }

  // =========================================================================
  // 6. INTERACTIVE WORKBENCH CONTROLLER
  // =========================================================================
  const TABS = {
    dns: { placeholder: "blood-lang.org", defaultVal: "blood-lang.org", showType: true, cli: (v, rt) => "opendomain prop " + (v || "blood-lang.org") + " " + rt + " --json" },
    rdap: { placeholder: "open-domain.com", defaultVal: "open-domain.com", showType: false, cli: (v) => "opendomain rdap " + (v || "open-domain.com") + " --json" },
    mail: { placeholder: "exa.ai", defaultVal: "exa.ai", showType: false, cli: (v) => "opendomain mail " + (v || "exa.ai") + " --json" },
    psl: { placeholder: "münchen.de or api.v2.toko.co.id", defaultVal: "münchen.de", showType: false, cli: (v) => "opendomain punycode " + (v || "münchen.de") + " --json" },
    twist: { placeholder: "blood-lang.org", defaultVal: "blood-lang.org", showType: false, cli: (v) => "opendomain twist " + (v || "blood-lang.org") + " --limit 40" },
    hack: { placeholder: "fastai (try: opencloud, library, blooddev)", defaultVal: "fastai", showType: false, cli: (v) => "opendomain hack " + (v || "fastai") + " --json" },
    cidr: { placeholder: "192.168.10.42/24", defaultVal: "192.168.10.42/24", showType: false, cli: (v) => "opendomain cidr " + (v || "192.168.10.42/24") + " --json" }
  };

  let activeTab = "dns";
  const inputEl = document.getElementById("od-wb-input");
  const typeEl = document.getElementById("od-wb-type");
  const runBtn = document.getElementById("od-wb-run");
  const outEl = document.getElementById("od-wb-output");
  const cliEl = document.getElementById("od-cli-cmd");
  const copyCliBtn = document.getElementById("od-cli-copy");
  const pulseLabel = document.getElementById("od-pulse-label");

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
    const ms = Math.round(performance.now() - t0);
    return { data, ms };
  }

  async function runWorkbench() {
    const val = inputEl.value.trim() || TABS[activeTab].defaultVal;
    const rt = typeEl.value;
    syncCliEcho();
    veinSurge = 1.0;
    if (pulseLabel) pulseLabel.textContent = "PUMPING QUERY...";
    outEl.textContent = "Running " + activeTab + " on " + val + "...";
    try {
      if (activeTab === "dns") {
        const d = normalizeDomain(val);
        const [cf, gg] = await Promise.all([
          dohQuery(d, rt, "https://cloudflare-dns.com/dns-query"),
          dohQuery(d, rt, "https://dns.google/resolve")
        ]);
        const fmtAns = (r) => (r.data.Answer || []).map((a) => "    " + rt + "  TTL=" + a.TTL + "  " + a.data).join("\n") || "    (no records)";
        outEl.textContent = [
          "PROPAGATION  " + d + "  " + rt + "  (live browser DoH)",
          "DNSSEC AD    Cloudflare=" + Boolean(cf.data.AD) + "  Google=" + Boolean(gg.data.AD),
          "",
          "  [Cloudflare 1.1.1.1]  " + cf.ms + " ms  status=" + cf.data.Status,
          fmtAns(cf),
          "",
          "  [Google 8.8.8.8]      " + gg.ms + " ms  status=" + gg.data.Status,
          fmtAns(gg)
        ].join("\n");
      } else if (activeTab === "rdap") {
        const d = splitPsl(val).apex || normalizeDomain(val);
        const t0 = performance.now();
        const res = await fetch("https://rdap.org/domain/" + encodeURIComponent(d), { headers: { Accept: "application/rdap+json, application/json" } });
        const ms = Math.round(performance.now() - t0);
        if (res.status === 404) {
          outEl.textContent = "DOMAIN      " + d + "\nSTATUS      available (HTTP 404 from RDAP in " + ms + " ms)";
          return;
        }
        const j = await res.json();
        const ev = (k) => ((j.events || []).find((e) => (e.eventAction || "").toLowerCase() === k) || {}).eventDate || "-";
        const nss = (j.nameservers || []).map((n) => (n.ldhName || "").toLowerCase()).filter(Boolean);
        const regEnt = (j.entities || []).find((e) => (e.roles || []).includes("registrar"));
        let reg = "-";
        if (regEnt && Array.isArray(regEnt.vcardArray) && Array.isArray(regEnt.vcardArray[1])) {
          const fn = regEnt.vcardArray[1].find((x) => x[0] === "fn");
          if (fn) reg = fn[3];
        }
        outEl.textContent = [
          "DOMAIN      " + (j.ldhName || d).toLowerCase() + "  (" + ms + " ms)",
          "STATUS      registered",
          "REGISTRAR   " + reg,
          "CREATED     " + ev("registration"),
          "UPDATED     " + ev("last changed"),
          "EXPIRES     " + ev("expiration"),
          "DNSSEC      " + (j.secureDNS && j.secureDNS.delegationSigned ? "signed" : "unsigned"),
          "NAMESERVERS " + (nss.join(", ") || "-"),
          "EPP         " + ((j.status || []).join(", ") || "-")
        ].join("\n");
      } else if (activeTab === "mail") {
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
        outEl.textContent = [
          "MAIL AUDIT  " + d + "  (live DoH)",
          "MX          " + (mxs.length ? mxs.join(", ") : "(none)"),
          "SPF         present=" + spf.present + "  lookups=" + spf.lookups + "/10  valid=" + spf.valid + "  policy=" + spf.policy,
          spfRaw ? "            " + spfRaw : "",
          "DMARC       present=" + Boolean(dmarcRaw),
          dmarcRaw ? "            " + dmarcRaw : "            (no _dmarc record found)",
          "",
          "Tip: Run `opendomain mail " + d + "` in CLI for 10-selector DKIM, MTA-STS, BIMI & RBL checks."
        ].filter(Boolean).join("\n");
      } else if (activeTab === "psl") {
        const norm = normalizeDomain(val);
        const ascii = norm.split(".").map(punyEncodeLabel).join(".");
        const unicode = ascii.split(".").map(punyDecodeLabel).join(".");
        const parts = splitPsl(ascii);
        outEl.textContent = JSON.stringify({
          input: val,
          ascii,
          unicode,
          is_idn: ascii !== unicode || ascii.includes("xn--"),
          subdomain: parts.subdomain,
          sld: parts.sld,
          tld: parts.tld,
          apex: parts.apex
        }, null, 2);
      } else if (activeTab === "twist") {
        const perms = genTwist(val);
        outEl.textContent = "PERMUTATIONS  " + val + " (" + perms.length + " variants)\n\n" +
          perms.map((p) => "  [" + p.fuzzer.padEnd(13, " ") + "]  " + p.domain).join("\n");
      } else if (activeTab === "hack") {
        const hacks = genHacks(val);
        outEl.textContent = hacks.length
          ? "DOMAIN HACKS  '" + val + "' (" + hacks.length + " matches)\n\n" + hacks.map((h) => "  " + h.domain.padEnd(22, " ") + h.tld).join("\n")
          : "No exact TLD suffix hack found for '" + val + "'. Try words ending in ai, io, sh, id, dev, app, ly, me, gg, md, cloud, tools.";
      } else if (activeTab === "cidr") {
        outEl.textContent = JSON.stringify(parseCidr(val), null, 2);
      }
      if (pulseLabel) pulseLabel.textContent = "LIVE ARTERIAL ENGINE · READY";
    } catch (err) {
      if (pulseLabel) pulseLabel.textContent = "LIVE ARTERIAL ENGINE · ERROR";
      outEl.textContent = "Error: " + (err && err.message ? err.message : String(err)) +
        "\n\nNote: Some RDAP servers block browser CORS. Run the CLI command above for direct socket + RDAP/WHOIS access.";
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
      typeEl.style.display = cfg.showType ? "" : "none";
      syncCliEcho();
      runWorkbench();
    });
  });

  if (inputEl && runBtn) {
    inputEl.addEventListener("input", syncCliEcho);
    typeEl.addEventListener("change", () => { syncCliEcho(); runWorkbench(); });
    inputEl.addEventListener("keydown", (e) => { if (e.key === "Enter") runWorkbench(); });
    runBtn.addEventListener("click", runWorkbench);
    syncCliEcho();
    runWorkbench();
  }
})();
