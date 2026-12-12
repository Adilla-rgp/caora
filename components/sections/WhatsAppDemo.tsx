"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, useInView, useReducedMotion } from "motion/react";
import * as m from "motion/react-m";
import { CheckCheck, RotateCcw } from "lucide-react";
import { demoChat, type DemoStep } from "@/data/saude";

/** Pausa antes de cada passo: a IA "digita" um pouco mais que o paciente. */
function delayFor(step: DemoStep) {
  if (step.from === "divider") return 900;
  if (step.from === "patient") return 1100;
  return 600 + Math.min(step.text.length * 14, 1400);
}

function Bubble({ step }: { step: Exclude<DemoStep, { from: "divider" }> }) {
  const mine = step.from === "patient";
  return (
    <div className={`flex ${mine ? "justify-end" : "justify-start"}`}>
      <div
        className={`max-w-[82%] rounded-[14px] px-3.5 py-2 text-[0.92rem] leading-snug whitespace-pre-line shadow-[0_1px_0_rgb(0_0_0/0.15)] ${
          mine ? "rounded-tr-[4px] bg-lime text-ink" : "rounded-tl-[4px] bg-paper text-ink"
        }`}
      >
        {step.text}
        <span className="ml-2 inline-flex translate-y-0.5 items-center gap-1 text-[0.68rem] text-ink/55">
          {step.time}
          {mine && <CheckCheck aria-hidden className="size-3.5" />}
        </span>
      </div>
    </div>
  );
}

function Typing() {
  return (
    <div className="flex justify-start">
      <div className="flex gap-1 rounded-[14px] rounded-tl-[4px] bg-paper px-4 py-3">
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className="size-1.5 animate-bounce rounded-full bg-ink/45"
            style={{ animationDelay: `${i * 150}ms` }}
          />
        ))}
      </div>
    </div>
  );
}

/**
 * Simulação animada de uma conversa com a recepção com IA.
 * Começa quando entra na tela; com movimento reduzido, mostra a conversa inteira.
 * Leitores de tela recebem a transcrição completa em texto.
 */
export function WhatsAppDemo() {
  const rootRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inView = useInView(rootRef, { once: true, margin: "0px 0px -20% 0px" });
  const reduced = useReducedMotion();
  const [shown, setShown] = useState(0);
  const [run, setRun] = useState(0);

  const total = demoChat.length;
  const visible = reduced ? total : shown;
  const next = demoChat[visible];
  const typing = !reduced && inView && next?.from === "ai";

  useEffect(() => {
    if (reduced || !inView || shown >= total) return;
    const t = setTimeout(() => setShown((n) => n + 1), delayFor(demoChat[shown]));
    return () => clearTimeout(t);
  }, [reduced, inView, shown, total, run]);

  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: reduced ? "auto" : "smooth" });
  }, [visible, typing, reduced]);

  return (
    <div ref={rootRef} className="mx-auto w-full max-w-[380px]">
      {/* Transcrição para leitores de tela */}
      <ol className="sr-only">
        {demoChat.map((s, i) => (
          <li key={i}>
            {s.from === "divider" ? s.text : `${s.from === "patient" ? "Paciente" : "Recepção com IA"}, ${s.time}: ${s.text}`}
          </li>
        ))}
      </ol>

      <div aria-hidden className="overflow-hidden rounded-[28px] bg-ink-2 ring-1 ring-white/15 shadow-[0_40px_80px_-30px_rgb(0_0_0/0.7)]">
        {/* Topo do chat */}
        <div className="flex items-center gap-3 border-b border-white/10 px-5 py-4">
          <span className="inline-flex size-9 items-center justify-center rounded-full bg-lilac font-display text-[0.95rem] font-semibold text-ink">
            CE
          </span>
          <span className="flex-1">
            <span className="block text-[0.95rem] font-medium text-paper">Clínica Exemplo</span>
            <span className="block text-[0.75rem] text-lime">{typing ? "digitando…" : "online"}</span>
          </span>
        </div>

        {/* Mensagens */}
        <div
          ref={scrollRef}
          className="bg-grid-dark h-[460px] space-y-2.5 overflow-y-auto overscroll-contain px-4 py-5 [scrollbar-width:none]"
        >
          <AnimatePresence initial={false}>
            {demoChat.slice(0, visible).map((s, i) => (
              <m.div
                key={`${run}-${i}`}
                initial={{ opacity: 0, y: 10, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              >
                {s.from === "divider" ? (
                  <p className="label-mono py-2 text-center text-[0.68rem] text-mist">{s.text}</p>
                ) : (
                  <Bubble step={s} />
                )}
              </m.div>
            ))}
            {typing && (
              <m.div key="typing" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                <Typing />
              </m.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between gap-4">
        <p className="text-[0.8rem] text-mist">Simulação ilustrativa. Nomes e horários fictícios.</p>
        {!reduced && (
          <button
            type="button"
            onClick={() => {
              setShown(0);
              setRun((r) => r + 1);
            }}
            disabled={visible < total}
            className="label-mono inline-flex shrink-0 items-center gap-2 text-lime transition-opacity disabled:opacity-0"
          >
            <RotateCcw aria-hidden className="size-3.5" /> Rever
          </button>
        )}
      </div>
    </div>
  );
}
