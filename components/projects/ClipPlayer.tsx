"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import type { ProjectClip } from "@/data/projects";

/**
 * Clipe curto, sem som, em repetição. Toca só enquanto está na tela, tem botão
 * de pausa e não começa sozinho para quem prefere menos movimento.
 */
export function ClipPlayer({ clip }: { clip: ProjectClip }) {
  const ref = useRef<HTMLVideoElement>(null);
  const wantsPlay = useRef(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    wantsPlay.current = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) video.pause();
        else if (wantsPlay.current) video.play().catch(() => {});
      },
      { threshold: 0.35 },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  function toggle() {
    const video = ref.current;
    if (!video) return;
    wantsPlay.current = video.paused;
    if (video.paused) video.play().catch(() => {});
    else video.pause();
  }

  return (
    <div className="relative -mx-5 aspect-[16/10] overflow-hidden bg-ink ring-1 md:mx-0 md:rounded-[4px] ring-ink/15">
      <video
        ref={ref}
        src={clip.src}
        poster={clip.poster}
        aria-label={clip.alt}
        muted
        loop
        playsInline
        preload="none"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        className="size-full object-cover"
      />
      <button
        type="button"
        onClick={toggle}
        aria-label={playing ? "Pausar o clipe" : "Tocar o clipe"}
        className="absolute right-3 bottom-3 inline-flex size-11 items-center justify-center rounded-full bg-ink text-paper ring-1 ring-white/25 transition-colors duration-300 ring-inset hover:bg-ink-3 focus-visible:outline-lime md:right-5 md:bottom-5"
      >
        {playing ? <Pause aria-hidden className="size-4" /> : <Play aria-hidden className="size-4" />}
      </button>
    </div>
  );
}
