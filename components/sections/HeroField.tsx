"use client";

import { useEffect, useRef } from "react";

/**
 * Campo "desafio → solução".
 * Partículas entram pela esquerda em movimento disperso e, ao atravessar a
 * tela, se alinham em trilhos ordenados e se conectam — a ideia da Caora
 * traduzida em movimento. Canvas 2D leve: pausa fora da tela e em abas
 * ocultas; com prefers-reduced-motion desenha apenas um quadro estático.
 */

type P = { x: number; base: number; phase: number; freq: number; amp: number; speed: number; r: number };

const LIME = "215, 242, 107";
const MIST = "171, 160, 196";

function smoothstep(a: number, b: number, x: number) {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
}

export function HeroField({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0;
    let h = 0;
    let gap = 56;
    let particles: P[] = [];
    let raf = 0;
    let running = false;
    let visible = true;
    let t = 0;
    const pointer = { x: -9999, y: -9999, active: false };

    const make = (x: number): P => ({
      x,
      base: Math.random() * h,
      phase: Math.random() * Math.PI * 2,
      freq: 0.4 + Math.random() * 0.9,
      amp: 18 + Math.random() * 46,
      speed: 0.18 + Math.random() * 0.32,
      r: 1 + Math.random() * 1.4,
    });

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = rect.width;
      h = rect.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      gap = w < 640 ? 40 : 56;
      const count = Math.round(Math.min(110, Math.max(42, (w * h) / 13000)));
      particles = Array.from({ length: count }, () => make(Math.random() * w));
    };

    const position = (p: P) => {
      const k = smoothstep(w * 0.3, w * 0.68, p.x);
      const chaos = p.base + Math.sin(t * p.freq + p.phase) * p.amp + Math.cos(t * 0.6 * p.freq + p.x * 0.01) * p.amp * 0.4;
      const rail = Math.round(p.base / gap) * gap + gap / 2;
      let y = chaos + (rail - chaos) * k;
      let x = p.x;
      if (pointer.active) {
        const dx = x - pointer.x;
        const dy = y - pointer.y;
        const d2 = dx * dx + dy * dy;
        if (d2 < 140 * 140) {
          const f = (1 - Math.sqrt(d2) / 140) * 14;
          const d = Math.sqrt(d2) || 1;
          x += (dx / d) * f;
          y += (dy / d) * f;
        }
      }
      return { x, y, k };
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);

      // Trilhos (a "ordem") — linhas horizontais muito sutis no lado direito
      const railStart = w * 0.55;
      const grad = ctx.createLinearGradient(railStart, 0, w, 0);
      grad.addColorStop(0, `rgba(${LIME}, 0)`);
      grad.addColorStop(1, `rgba(${LIME}, 0.09)`);
      ctx.strokeStyle = grad;
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let y = gap / 2; y < h; y += gap) {
        ctx.moveTo(railStart, y + 0.5);
        ctx.lineTo(w, y + 0.5);
      }
      ctx.stroke();

      const pts = particles.map(position);

      // Conexões
      const maxD = w < 640 ? 90 : 120;
      for (let i = 0; i < pts.length; i++) {
        const a = pts[i];
        for (let j = i + 1; j < pts.length; j++) {
          const b = pts[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const d2 = dx * dx + dy * dy;
          if (d2 > maxD * maxD) continue;
          const k = (a.k + b.k) / 2;
          const fade = 1 - Math.sqrt(d2) / maxD;
          ctx.strokeStyle = k > 0.5 ? `rgba(${LIME}, ${0.32 * fade * k})` : `rgba(${MIST}, ${0.1 * fade})`;
          ctx.lineWidth = k > 0.5 ? 1 : 0.6;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
        if (pointer.active) {
          const dx = a.x - pointer.x;
          const dy = a.y - pointer.y;
          const d = Math.sqrt(dx * dx + dy * dy);
          if (d < 180) {
            ctx.strokeStyle = `rgba(${LIME}, ${0.28 * (1 - d / 180)})`;
            ctx.lineWidth = 0.8;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(pointer.x, pointer.y);
            ctx.stroke();
          }
        }
      }

      // Pontos: dispersos (cinza) → ordenados (lima, quadrados)
      for (let i = 0; i < pts.length; i++) {
        const { x, y, k } = pts[i];
        const r = particles[i].r;
        if (k > 0.5) {
          ctx.fillStyle = `rgba(${LIME}, ${0.5 + 0.5 * k})`;
          const s = r * 2 + k;
          ctx.fillRect(x - s / 2, y - s / 2, s, s);
        } else {
          ctx.fillStyle = `rgba(${MIST}, ${0.35 + 0.3 * (1 - k)})`;
          ctx.beginPath();
          ctx.arc(x, y, r, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    };

    const step = () => {
      t += 0.012;
      for (const p of particles) {
        p.x += p.speed;
        if (p.x > w + 20) Object.assign(p, make(-20));
      }
      draw();
      raf = requestAnimationFrame(step);
    };

    const start = () => {
      if (running || reduce || !visible || document.hidden) return;
      running = true;
      raf = requestAnimationFrame(step);
    };
    const stop = () => {
      running = false;
      cancelAnimationFrame(raf);
    };

    resize();
    draw();
    start();

    const ro = new ResizeObserver(() => {
      resize();
      draw();
    });
    ro.observe(canvas);

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible) start();
      else stop();
    });
    io.observe(canvas);

    const onVis = () => (document.hidden ? stop() : start());
    document.addEventListener("visibilitychange", onVis);

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.active = pointer.y >= 0 && pointer.y <= rect.height;
    };
    const onLeave = () => (pointer.active = false);
    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);

    return () => {
      stop();
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return <canvas ref={ref} aria-hidden className={`pointer-events-none block h-full w-full ${className}`} />;
}
