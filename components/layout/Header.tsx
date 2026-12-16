"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import { getWhatsAppHref, siteConfig } from "@/config/site";
import { Wordmark } from "@/components/ui/Wordmark";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("");
  const toggleRef = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();
  const wa = getWhatsAppHref();

  // Aparência do header ao rolar
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Seção ativa (apenas na home)
  useEffect(() => {
    const ids = siteConfig.nav.map((n) => n.href.split("#")[1]).filter(Boolean);
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    if (!els.length) return;
    const inView = new Set<string>();
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => (e.isIntersecting ? inView.add(e.target.id) : inView.delete(e.target.id)));
        setActive(ids.find((id) => inView.has(id)) ?? "");
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [pathname]);

  // Menu mobile: trava scroll e fecha com Esc
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 md:px-5 md:pt-4">
      <div
        className={`mx-auto flex h-14 max-w-[1400px] items-center justify-between rounded-full pr-2 pl-5 transition-[background-color,box-shadow,backdrop-filter] duration-500 md:h-16 md:pl-6 ${
          scrolled || open
            ? "bg-ink/75 shadow-[0_0_0_1px_rgb(255_255_255/0.08),0_20px_40px_-20px_rgb(0_0_0/0.6)] backdrop-blur-xl backdrop-saturate-150"
            : "bg-transparent"
        }`}
      >
        <Link href="/#inicio" aria-label="Caora — página inicial" className="text-paper" onClick={() => setOpen(false)}>
          <Wordmark />
        </Link>

        <nav aria-label="Principal" className="hidden xl:block">
          <ul className="flex items-center gap-1">
            {siteConfig.nav.map((item) => {
              const id = item.href.split("#")[1];
              const isActive = id ? pathname === "/" && active === id : pathname === item.href;
              return (
                <li key={item.href}>
                  <a
                    href={item.href}
                    aria-current={isActive ? "true" : undefined}
                    className={`relative rounded-full px-3.5 py-2 text-[0.9rem] transition-colors duration-300 ${
                      isActive ? "text-paper" : "text-mist hover:text-paper"
                    }`}
                  >
                    {item.label}
                    <span
                      aria-hidden
                      className={`absolute bottom-1 left-1/2 h-[3px] w-[3px] -translate-x-1/2 bg-lime transition-opacity duration-300 ${
                        isActive ? "opacity-100" : "opacity-0"
                      }`}
                    />
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="/#formulario"
            className={`hidden rounded-full px-5 py-2.5 text-[0.88rem] font-medium transition-colors duration-300 sm:inline-flex ${
              wa ? "text-paper ring-1 ring-white/20 ring-inset hover:bg-white/5 hover:ring-white/60" : "bg-lime text-ink hover:bg-paper"
            }`}
          >
            Fale com a Caora
          </Link>
          {wa && (
            <a
              href={wa}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden rounded-full bg-lime px-4 py-2.5 text-[0.82rem] font-medium whitespace-nowrap text-ink transition-colors duration-300 hover:bg-paper min-[360px]:inline-flex sm:px-5 sm:text-[0.88rem]"
            >
              Falar no WhatsApp
              <span className="sr-only"> (abre em nova aba)</span>
            </a>
          )}
          <button
            ref={toggleRef}
            type="button"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Fechar menu" : "Abrir menu"}
            onClick={() => setOpen((v) => !v)}
            className="relative inline-flex size-11 items-center justify-center rounded-full text-paper ring-1 ring-white/15 xl:hidden"
          >
            <span
              aria-hidden
              className={`absolute h-[1.5px] w-4.5 bg-current transition-transform duration-300 ${open ? "rotate-45" : "-translate-y-[4px]"}`}
            />
            <span
              aria-hidden
              className={`absolute h-[1.5px] w-4.5 bg-current transition-transform duration-300 ${open ? "-rotate-45" : "translate-y-[4px]"}`}
            />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <m.div
            id="mobile-menu"
            initial={{ opacity: 0, clipPath: "inset(0 0 100% 0 round 28px)" }}
            animate={{ opacity: 1, clipPath: "inset(0 0 0% 0 round 28px)" }}
            exit={{ opacity: 0, clipPath: "inset(0 0 100% 0 round 28px)" }}
            transition={{ duration: 0.55, ease: [0.76, 0, 0.24, 1] }}
            className="bg-grid-dark fixed inset-x-3 top-[4.75rem] bottom-3 flex flex-col justify-between overflow-y-auto rounded-[28px] bg-ink-2 p-6 shadow-[0_0_0_1px_rgb(255_255_255/0.08)] xl:hidden"
          >
            <nav aria-label="Menu móvel">
              <ul className="flex flex-col">
                {siteConfig.nav.map((item, i) => (
                  <m.li
                    key={item.href}
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.12 + i * 0.05, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                    className="border-b border-white/10"
                  >
                    <a
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className="flex items-baseline justify-between py-3.5 font-display text-[2.1rem] leading-none font-semibold tracking-[-0.04em] text-paper"
                    >
                      {item.label}{" "}
                      <span aria-hidden className="label-mono text-mist">0{i + 1}</span>
                    </a>
                  </m.li>
                ))}
              </ul>
            </nav>
            <m.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="mt-8 space-y-3"
            >
              <Link
                href="/#formulario"
                onClick={() => setOpen(false)}
                className={`flex w-full items-center justify-center rounded-full px-6 py-4 font-medium ${
                  wa ? "text-paper ring-1 ring-white/20 ring-inset" : "bg-lime text-ink"
                }`}
              >
                Fale com a Caora
              </Link>
              {wa && (
                <a
                  href={wa}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setOpen(false)}
                  className="flex w-full items-center justify-center rounded-full bg-lime px-6 py-4 font-medium text-ink"
                >
                  Falar no WhatsApp
                  <span className="sr-only"> (abre em nova aba)</span>
                </a>
              )}
              <p className="label-mono text-center text-mist">Sites · IA no WhatsApp · LGPD</p>
            </m.div>
          </m.div>
        )}
      </AnimatePresence>
    </header>
  );
}
