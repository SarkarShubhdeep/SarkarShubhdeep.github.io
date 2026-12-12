"use client";

import { forwardRef, useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import { LOGO_VIEWBOX, logos } from "@/lib/logos";
import { setLogoIndex, useLogoIndex } from "@/lib/logo-store";

/** One logo mark. Main shapes use currentColor; facet shading uses the page background. */
export const LogoMark = forwardRef<SVGSVGElement, { index: number; className?: string }>(function LogoMark(
  { index, className },
  ref
) {
  const mark = logos[index];
  return (
    <svg ref={ref} viewBox={LOGO_VIEWBOX} className={className} aria-hidden>
      {mark.paths.map((p, i) =>
        p.shade != null ? (
          <path key={i} d={p.d} fill="var(--background)" fillOpacity={p.shade} />
        ) : (
          <path key={i} d={p.d} fill="currentColor" />
        )
      )}
    </svg>
  );
});

/** Nav-sized mark that follows whichever logo is selected. */
export function CurrentLogo({ className }: { className?: string }) {
  const index = useLogoIndex();
  return <LogoMark index={index} className={className} />;
}

function faviconSvg(index: number) {
  const paths = logos[index].paths
    .map((p) =>
      p.shade != null
        ? `<path d="${p.d}" fill="#12161c" fill-opacity="${p.shade}"/>`
        : `<path d="${p.d}" fill="#a3adff"/>`
    )
    .join("");
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1667 1667"><rect width="1667" height="1667" rx="360" fill="#12161c"/><g transform="translate(250 250) scale(0.7)">${paths}</g></svg>`;
}

/** Big footer mark: click for a glassy click, the next logo, and a new tab icon. */
export function LogoSwitch() {
  const index = useLogoIndex();
  const mark = useRef<SVGSVGElement>(null);
  const audio = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    const a = new Audio("/sounds/glass_click.wav");
    a.preload = "auto";
    a.volume = 0.6;
    audio.current = a;
  }, []);

  // Keep the browser tab icon on the current logo.
  useEffect(() => {
    const href = `data:image/svg+xml,${encodeURIComponent(faviconSvg(index))}`;
    const links = document.querySelectorAll<HTMLLinkElement>('link[rel~="icon"]');
    if (links.length === 0) {
      const l = document.createElement("link");
      l.rel = "icon";
      l.type = "image/svg+xml";
      l.href = href;
      document.head.appendChild(l);
    } else {
      links.forEach((l) => {
        l.type = "image/svg+xml";
        l.href = href;
      });
    }
  }, [index]);

  const next = () => {
    const a = audio.current;
    if (a) {
      a.currentTime = 0;
      a.play().catch(() => {});
    }
    // Swap right away so fast clicks never get lost, then fade the new mark in with a small pop.
    setLogoIndex(index + 1);
    const el = mark.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.fromTo(
      el,
      { scale: 0.88, autoAlpha: 0 },
      { scale: 1, autoAlpha: 1, duration: 0.35, ease: "power3.out", overwrite: true }
    );
  };

  return (
    <button
      type="button"
      onClick={next}
      aria-label={`Switch logo (${index + 1} of ${logos.length})`}
      title="Click me"
      className="group flex flex-col items-center gap-2"
    >
      <span className="grid size-16 place-items-center rounded-2xl transition-[background-color,transform] duration-300 group-hover:bg-surface group-active:scale-95">
        <LogoMark ref={mark} index={index} className="size-9 text-iris" />
      </span>
      <span className="font-mono text-[10px] tabular-nums tracking-[0.2em] text-muted-foreground transition-colors group-hover:text-foreground">
        {String(index + 1).padStart(2, "0")} / {String(logos.length).padStart(2, "0")}
      </span>
    </button>
  );
}
