"use client";

import { useEffect, useRef, type RefObject } from "react";
import type { Circle } from "./measure";

const TURN = Math.PI * 2;
const START = -0.5;

function point(c: Circle, angle: number) {
  return { x: c.x + c.r * Math.cos(angle), y: c.y + c.r * Math.sin(angle) };
}

/**
 * O compasso traça os "o" da frase, um por um. Passar o cursor ou tocar perto
 * de uma letra leva o compasso até ela.
 */
export function Compass({ circles, active, area }: { circles: Circle[]; active: boolean; area: RefObject<HTMLElement | null> }) {
  const arc = useRef<SVGPathElement>(null);
  const body = useRef<SVGGElement>(null);

  useEffect(() => {
    const host = area.current;
    if (!active || !host || !circles.length) return;

    const draw = (c: Circle, progress: number) => {
      const angle = START + progress * TURN;
      const pen = point(c, angle);
      const from = point(c, START);
      const h = c.r * 2.5;
      const top = { x: (c.x + pen.x) / 2, y: Math.min(c.y, pen.y) - h };
      if (progress >= 0.999) {
        const mid = point(c, START + Math.PI);
        arc.current?.setAttribute("d", `M${from.x} ${from.y}A${c.r} ${c.r} 0 0 1 ${mid.x} ${mid.y}A${c.r} ${c.r} 0 0 1 ${from.x} ${from.y}`);
      } else {
        arc.current?.setAttribute("d", `M${from.x} ${from.y}A${c.r} ${c.r} 0 ${progress > 0.5 ? 1 : 0} 1 ${pen.x} ${pen.y}`);
      }
      const [needle, leg, handle, hinge, tip] = body.current?.children ?? [];
      const line = (el: Element | undefined, x1: number, y1: number, x2: number, y2: number) => {
        el?.setAttribute("d", `M${x1} ${y1}L${x2} ${y2}`);
      };
      line(needle, top.x, top.y, c.x, c.y);
      line(leg, top.x, top.y, pen.x, pen.y);
      line(handle, top.x, top.y, top.x, top.y - c.r * 0.55);
      hinge?.setAttribute("transform", `translate(${top.x} ${top.y})`);
      tip?.setAttribute("transform", `translate(${pen.x} ${pen.y})`);
    };

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      draw(circles[circles.length - 1], 1);
      return;
    }

    let index = 0;
    let from = circles[0];
    let phase: "travel" | "trace" | "rest" = "trace";
    let t0 = performance.now() + 900;
    let heldUntil = 0;
    let frame = 0;
    const ease = (t: number) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2);

    const go = (next: number, now: number) => {
      from = circles[index];
      index = next;
      phase = "travel";
      t0 = now;
    };

    const tick = (now: number) => {
      const c = circles[index];
      const t = Math.max(0, now - t0);
      if (phase === "travel") {
        const k = ease(Math.min(1, t / 550));
        draw({ x: from.x + (c.x - from.x) * k, y: from.y + (c.y - from.y) * k, r: c.r }, 0.0001);
        if (t >= 550) [phase, t0] = ["trace", now];
      } else if (phase === "trace") {
        draw(c, ease(Math.min(1, t / 1500)));
        if (t >= 1500) [phase, t0] = ["rest", now];
      } else if (t > 500 && now > heldUntil && circles.length > 1) {
        go((index + 1) % circles.length, now);
      }
      frame = requestAnimationFrame(tick);
    };

    const follow = (e: PointerEvent) => {
      const s = host.getBoundingClientRect();
      const x = e.clientX - s.x;
      const y = e.clientY - s.y;
      let best = -1;
      let distance = Infinity;
      circles.forEach((c, i) => {
        const d = Math.hypot(c.x - x, c.y - y);
        if (d < c.r * 2 && d < distance) [best, distance] = [i, d];
      });
      if (best < 0) return;
      const now = performance.now();
      heldUntil = now + 2500;
      if (best !== index) go(best, now);
    };

    host.addEventListener("pointermove", follow);
    host.addEventListener("pointerdown", follow);
    frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
      host.removeEventListener("pointermove", follow);
      host.removeEventListener("pointerdown", follow);
    };
  }, [active, area, circles]);

  return (
    <g fill="none" strokeLinecap="round">
      {circles.map((c) => (
        <g key={`${c.x}-${c.y}`} className="stroke-lilac/50">
          <circle cx={c.x} cy={c.y} r={c.r} strokeDasharray="2 5" />
          <path d={`M${c.x - c.r * 1.25} ${c.y}h${c.r * 2.5}M${c.x} ${c.y - c.r * 1.25}v${c.r * 2.5}`} strokeOpacity={0.5} />
        </g>
      ))}
      <path ref={arc} className="stroke-lime" strokeWidth={2.5} />
      <g ref={body} className="stroke-paper" strokeWidth={1.75}>
        <path />
        <path />
        <path strokeWidth={5} />
        <circle r={5} className="fill-ink-2" />
        <circle r={4} className="fill-lime" stroke="none" />
      </g>
    </g>
  );
}
