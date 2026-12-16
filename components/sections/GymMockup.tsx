import { MessageCircle } from "lucide-react";
import { gymDemo } from "@/data/academias";

/**
 * Mockup de celular com o site de uma academia fictícia.
 * É só ilustração: nada ali é clicável. Leitores de tela recebem um resumo.
 */
export function GymMockup() {
  const { name, headline, plans, days, schedule } = gymDemo;

  return (
    <figure className="mx-auto w-full max-w-[340px]">
      <p className="sr-only">
        Exemplo de site no celular para a {name}, uma academia fictícia. A tela mostra os planos (
        {plans.map((p) => `${p.name}, ${p.price} por mês`).join("; ")}), a grade de horários das aulas
        de segunda a sexta e um botão de WhatsApp.
      </p>

      <div
        aria-hidden
        className="rounded-[44px] bg-ink p-2.5 ring-1 ring-white/20 shadow-[0_40px_80px_-30px_rgb(0_0_0/0.7)]"
      >
        <div className="overflow-hidden rounded-[34px] bg-paper text-ink">
          {/* Barra de status */}
          <div className="relative flex items-center justify-between bg-ink-3 px-6 pt-3 pb-2 text-[0.7rem] font-medium text-paper">
            <span>9:41</span>
            <span className="absolute top-2.5 left-1/2 h-5 w-20 -translate-x-1/2 rounded-full bg-ink" />
            <span className="h-2.5 w-5 rounded-[3px] border border-paper/70 p-px">
              <span className="block h-full w-3/4 rounded-[1px] bg-paper" />
            </span>
          </div>

          {/* Topo do site */}
          <div className="bg-grid-dark bg-ink-3 px-5 pt-4 pb-6 text-paper">
            <p className="font-display text-[0.95rem] font-semibold tracking-[-0.02em]">{name}</p>
            <p className="display mt-6 text-[2rem]">{headline}</p>
            <p className="mt-3 text-[0.8rem] text-paper/80">Musculação, cross, spin e yoga.</p>
          </div>

          {/* Planos */}
          <div className="px-5 pt-5">
            <p className="label-mono text-[0.65rem] text-slate">Planos</p>
            <div className="mt-2.5 grid grid-cols-2 gap-2.5">
              {plans.map((p) => (
                <div
                  key={p.name}
                  className={`rounded-[10px] p-3 ${p.highlight ? "bg-lime" : "ring-1 ring-inset ring-ink/15"}`}
                >
                  <p className="text-[0.78rem] font-medium">{p.name}</p>
                  <p className="mt-1.5 font-display text-[1.35rem] leading-none font-semibold tracking-[-0.03em]">
                    <span className="whitespace-nowrap">{p.price}</span>{" "}
                    <span className="font-sans text-[0.68rem] font-normal tracking-normal">/mês</span>
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Grade de horários */}
          <div className="px-5 pt-5">
            <p className="label-mono text-[0.65rem] text-slate">Horários</p>
            <div className="mt-2.5 grid grid-cols-[1.7rem_repeat(5,minmax(0,1fr))] gap-1 text-center text-[0.56rem]">
              <span />
              {days.map((d) => (
                <span key={d} className="pb-0.5 text-slate">
                  {d}
                </span>
              ))}
              {schedule.map((row) => (
                <div key={row.time} className="contents">
                  <span className="self-center text-left text-[0.65rem] text-slate">{row.time}</span>
                  {row.classes.map((c, i) => (
                    <span
                      key={i}
                      className={`rounded-[4px] py-1.5 tracking-[-0.02em] ${c === "Cross" ? "bg-lilac" : "bg-paper-2"}`}
                    >
                      {c}
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </div>

          {/* Botão de WhatsApp do site */}
          <div className="px-5 pt-5 pb-3">
            <span className="flex items-center justify-center gap-2 rounded-full bg-ink py-3 text-[0.85rem] font-medium text-paper">
              <MessageCircle className="size-4 text-lime" />
              Chamar no WhatsApp
            </span>
            <span className="mx-auto mt-4 block h-1 w-24 rounded-full bg-ink/25" />
          </div>
        </div>
      </div>

      <figcaption className="mt-4 text-center text-[0.8rem] text-mist">
        Exemplo ilustrativo. Academia, preços e horários fictícios.
      </figcaption>
    </figure>
  );
}
