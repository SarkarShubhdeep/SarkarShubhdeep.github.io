"use client";

import { useRef } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { site } from "@/lib/site";
import { LocalTime } from "./local-time";
import { RollLink } from "./roll-link";
import { CurrentLogo } from "./logo";

/** `base` is "/" on sub-pages so the section links lead back to the home page. */
export function Nav({ base = "" }: { base?: string }) {
  const bar = useRef<HTMLElement>(null);
  const progress = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLElement>(null);

  useGSAP(() => {
    // Intro runs on the inner nav so it never fights the hide/show tween on the header.
    gsap.from(inner.current, { yPercent: -100, autoAlpha: 0, duration: 1.2, ease: "expo.out", delay: 0.9 });

    gsap.to(progress.current, {
      scaleX: 1,
      ease: "none",
      scrollTrigger: { start: 0, end: "max", scrub: 0.3 },
    });

    // Hide on scroll down, show on scroll up. Solid backdrop once past the top.
    const show = gsap.quickTo(bar.current, "yPercent", { duration: 0.5, ease: "power3.out" });
    ScrollTrigger.create({
      start: 0,
      end: "max",
      onUpdate: (self) => {
        const y = self.scroll();
        bar.current!.dataset.scrolled = y > 40 ? "true" : "false";
        if (y < 120) return show(0);
        show(self.direction === 1 ? -110 : 0);
      },
    });
  });

  return (
    <>
      <div
        ref={progress}
        aria-hidden
        className="fixed inset-x-0 top-0 z-[55] h-px origin-left scale-x-0 bg-iris"
      />
      <header
        ref={bar}
        data-scrolled="false"
        className="fixed inset-x-0 top-0 z-50 border-b border-transparent transition-[background-color,border-color,backdrop-filter] duration-500 data-[scrolled=true]:border-line data-[scrolled=true]:bg-background/70 data-[scrolled=true]:backdrop-blur-xl"
      >
        <nav ref={inner} className="mx-auto flex h-16 max-w-[1400px] items-center justify-between gap-6 px-4 sm:px-8">
          <a href={base || "#top"} className="group flex items-center gap-2.5 text-sm font-medium" aria-label={base ? "Home" : "Back to top"}>
            <CurrentLogo className="size-6 text-iris" />
            <span className="hidden sm:inline">{site.name}</span>
          </a>

          <LocalTime className="hidden font-mono text-xs uppercase tracking-wider text-muted-foreground md:inline" />

          <ul className="flex items-center gap-5 text-sm sm:gap-7">
            <li><RollLink href={`${base}#work`}>Work</RollLink></li>
            <li className="hidden sm:block"><RollLink href={`${base}#about`}>About</RollLink></li>
            <li><RollLink href={site.resume} external>Resume</RollLink></li>
            <li><RollLink href={`${base}#contact`}>Contact</RollLink></li>
          </ul>
        </nav>
      </header>
    </>
  );
}
