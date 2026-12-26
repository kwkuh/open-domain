"use client";

import { useEffect, useRef } from "react";

export function ArterialHeroCanvas() {
  const ref = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let w = 0;
    let h = 0;
    let t = 0;
    let raf = 0;
    const mouse = { x: -999, y: -999 };

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const r = parent.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = r.width;
      h = r.height;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    const parent = canvas.parentElement;
    const onMove = (e: MouseEvent) => {
      const r = canvas.getBoundingClientRect();
      mouse.x = e.clientX - r.left;
      mouse.y = e.clientY - r.top;
    };
    const onLeave = () => {
      mouse.x = -999;
      mouse.y = -999;
    };
    parent?.addEventListener("mousemove", onMove);
    parent?.addEventListener("mouseleave", onLeave);

    const draw = () => {
      t += 0.015;
      ctx.clearRect(0, 0, w, h);
      const gap = 26;
      for (let row = 0, y = 12; y < h; row++, y += gap) {
        const offset = (row % 2) * (gap * 0.5);
        for (let x = offset; x < w; x += gap) {
          const wave = Math.sin(x * 0.008 + t) * Math.cos(y * 0.01 - t * 0.7);
          const dist = Math.hypot(x - mouse.x, y - mouse.y);
          const boost = dist < 190 ? (1 - dist / 190) * 4.2 : 0;
          const r = Math.max(0.8, 1.45 + wave * 1.15 + boost);
          ctx.fillStyle = boost > 0.5 ? "rgba(8, 6, 8, 0.48)" : "rgba(8, 6, 8, 0.17)";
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
        for (let x = 0; x <= w; x += 34) {
          const y = yBase + Math.sin(x * 0.0045 + t * (0.9 + i * 0.12) + i) * 18;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = i % 2 === 0 ? "rgba(8, 6, 8, 0.17)" : "rgba(255, 240, 238, 0.13)";
        ctx.lineWidth = i % 2 === 0 ? 2.4 : 1.2;
        ctx.stroke();
      }
      ctx.restore();
      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      parent?.removeEventListener("mousemove", onMove);
      parent?.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  return <canvas ref={ref} className="absolute inset-0 w-full h-full pointer-events-none" aria-hidden="true" />;
}

export function BloodDripsCanvas() {
  const ref = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    type Drop = {
      x: number;
      maxLen: number;
      len: number;
      radius: number;
      speed: number;
      phase: number;
      falling: { y: number; vy: number; r: number; alpha: number } | null;
    };

    let w = 0;
    const h = 76;
    let raf = 0;
    const drops: Drop[] = [];

    const init = () => {
      const r = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = Math.max(320, r.width);
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      drops.length = 0;
      const count = Math.min(28, Math.max(10, Math.floor(w / 42)));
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
          falling: null,
        });
      }
    };
    init();
    window.addEventListener("resize", init);

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = "#080608";
      ctx.fillRect(0, 0, w, 6);
      for (let i = 0; i < drops.length; i++) {
        const d = drops[i];
        d.phase += 0.015;
        d.len += d.speed * (0.45 + 0.55 * Math.sin(d.phase));
        if (d.len > d.maxLen) {
          if (!d.falling) {
            d.falling = { y: d.len, vy: 0.85, r: d.radius * 0.85, alpha: 1 };
          }
          d.len = 10 + (i % 5) * 2.5;
        }
        const neckW = Math.max(1.8, d.radius * 0.55);
        ctx.fillStyle = "#080608";
        ctx.beginPath();
        ctx.moveTo(d.x - d.radius * 1.4, 4);
        ctx.quadraticCurveTo(d.x - neckW, d.len * 0.45, d.x - d.radius, d.len - d.radius * 0.4);
        ctx.arc(d.x, d.len, d.radius, Math.PI, 0, true);
        ctx.quadraticCurveTo(d.x + neckW, d.len * 0.45, d.x + d.radius * 1.4, 4);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = "rgba(255, 59, 79, 0.58)";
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
            ctx.fillStyle = `rgba(8, 6, 8, ${d.falling.alpha.toFixed(2)})`;
            ctx.beginPath();
            ctx.arc(d.x, d.falling.y, d.falling.r, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }
      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", init);
    };
  }, []);

  return (
    <canvas
      ref={ref}
      className="block w-full h-[76px] -mt-3.5 pointer-events-none relative z-10"
      aria-hidden="true"
    />
  );
}

export function ArterialVeinDivider({ surgeKey }: { surgeKey: number }) {
  const ref = useRef<HTMLCanvasElement | null>(null);
  const surgeRef = useRef(0);

  useEffect(() => {
    surgeRef.current = 1.0;
  }, [surgeKey]);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const strands = 14;
    let vw = 0;
    const vh = 88;
    let vt = 0;
    let raf = 0;

    const smoothstep = (a: number, b: number, x: number) => {
      const u = Math.max(0, Math.min(1, (x - a) / (b - a)));
      return u * u * (3 - 2 * u);
    };

    const resize = () => {
      const r = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      vw = Math.max(320, r.width);
      canvas.width = Math.floor(vw * dpr);
      canvas.height = Math.floor(vh * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.lineCap = "round";
    };
    resize();
    window.addEventListener("resize", resize);

    const draw = () => {
      vt += 0.022 + surgeRef.current * 0.045;
      surgeRef.current *= 0.94;
      ctx.clearRect(0, 0, vw, vh);
      const pulseX = ((vt * 0.24) % 1.25) * vw;
      const pulseW = vw * 0.085;
      for (let s = 0; s < strands; s++) {
        const yAt = (x: number) => {
          const u = x / vw;
          const y = vh * 0.5 + (s - (strands - 1) / 2) * 3.7 + Math.sin(u * 6 + s * 0.4) * 5;
          const branch =
            ((s & 1) ? 1 : -1) * 17 * smoothstep(0.18, 0.52, u) +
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
          if (nearPulse || surgeRef.current > 0.35) {
            ctx.strokeStyle = nearPulse ? "#f5efe6" : "#ff3b4f";
            ctx.lineWidth = nearPulse ? 3.0 : 2.4;
          } else {
            ctx.strokeStyle = s % 3 === 0 ? "#e5162c" : "#6c101d";
            ctx.lineWidth = s % 3 === 0 ? 2.3 : 1.7;
          }
          ctx.stroke();
        }
      }
      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <div className="w-full h-[88px] border-y border-arterial/20 bg-[#050304] overflow-hidden" aria-hidden="true">
      <canvas ref={ref} className="w-full h-full block" />
    </div>
  );
}
