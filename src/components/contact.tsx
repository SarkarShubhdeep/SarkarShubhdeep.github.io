"use client";

import { useRef, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { ArrowUp, Check, Copy } from "lucide-react";
import { gsap, SplitText, useGSAP, MOTION_OK } from "@/lib/gsap";
import { site } from "@/lib/site";
import { LocalTime } from "./local-time";
import { LogoSwitch } from "./logo";
import { RollLink } from "./roll-link";
import { SectionLabel } from "./reveal";

const noop = () => () => {};

export function Contact() {
  const root = useRef<HTMLElement>(null);
  const big = useRef<HTMLSpanElement>(null);
  const toast = useRef<HTMLDivElement>(null);
  const [copied, setCopied] = useState(false);
  // The toast is fixed, so it lives on <body>, outside the smooth-scroll wrapper's transform.
  const body = useSyncExternalStore(noop, () => document.body, () => null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const split = SplitText.create(big.current!, {
          // Mask whole lines, not each char: per-char masks shave off glyph
          // overhangs under the tight tracking. Line padding keeps the y's tail.
          type: "lines,chars",
          mask: "lines",
          linesClass: "line-pad-wide",
          autoSplit: true,
          onSplit(self) {
            return gsap.from(self.chars, {
              yPercent: 115,
              duration: 1.2,
              ease: "expo.out",
              stagger: 0.035,
              scrollTrigger: { trigger: big.current, start: "top 88%", once: true },
            });
          },
        });
        return () => split.revert();
      });
    },
    { scope: root }
  );

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
    } catch {
      window.location.href = `mailto:${site.email}`;
      return;
    }
    setCopied(true);
    gsap.killTweensOf(toast.current);
    gsap
      .timeline()
      .fromTo(toast.current, { autoAlpha: 0, y: 16, scale: 0.96 }, { autoAlpha: 1, y: 0, scale: 1, duration: 0.5, ease: "expo.out" })
      .to(toast.current, { autoAlpha: 0, y: -8, duration: 0.4, ease: "power2.in", delay: 2 })
      .call(() => setCopied(false));
  };

  return (
    <footer ref={root} id="contact" className="relative scroll-mt-20 overflow-hidden px-4 pb-8 pt-24 sm:px-8 sm:pt-36">
      <div className="mx-auto max-w-[1400px]">
        <SectionLabel index="03">Contact</SectionLabel>

        <button
          type="button"
          onClick={copy}
          aria-label={`Copy email address ${site.email}`}
          className="group mt-12 block w-full text-left"
        >
          <span
            ref={big}
            className="text-outline block text-[clamp(3.5rem,15vw,15rem)] font-medium leading-[0.9] tracking-[-0.055em]"
          >
            Say hello
          </span>
          <span className="mt-6 inline-flex items-center gap-3 font-mono text-sm text-muted-foreground sm:text-base">
            <span className="wipe">{site.email}</span>
            {copied ? <Check className="size-4 text-iris" /> : <Copy className="size-4 transition-transform group-hover:scale-110" />}
          </span>
        </button>

        <div className="mt-20 grid gap-10 border-t border-line pt-10 sm:grid-cols-2">
          <ul className="flex flex-wrap gap-x-8 gap-y-3 text-sm">
            <li><RollLink href={`mailto:${site.email}`}>Email</RollLink></li>
            <li><RollLink href={site.github} external>GitHub</RollLink></li>
            <li><RollLink href={site.linkedin} external>LinkedIn</RollLink></li>
            <li><RollLink href={site.resume} external>Resume</RollLink></li>
          </ul>
          <div className="flex items-center justify-between gap-4 sm:justify-end sm:gap-8">
            <LocalTime className="font-mono text-xs uppercase tracking-wider text-muted-foreground" />
              <a
                href="#top"
                aria-label="Back to top"
                className="group grid size-12 place-items-center rounded-full border border-line transition-colors hover:border-iris hover:text-iris"
              >
                <ArrowUp className="size-4 transition-transform duration-500 group-hover:-translate-y-0.5" />
              </a>
          </div>
        </div>

        <div className="mt-12 grid items-center gap-6 font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground sm:grid-cols-3">
          <span className="order-2 text-center sm:order-1 sm:text-left">© {new Date().getFullYear()} {site.name}</span>
          <div className="order-1 flex justify-center sm:order-2">
            <LogoSwitch />
          </div>
          <span className="order-3 text-center sm:text-right">Built with Next.js, GSAP and too many easing curves</span>
        </div>
      </div>

      {body &&
        createPortal(
          <div
            ref={toast}
            role="status"
            aria-live="polite"
            className="invisible fixed bottom-6 left-1/2 z-[65] flex -translate-x-1/2 items-center gap-2 rounded-full border border-line bg-popover/95 px-4 py-2.5 text-sm shadow-2xl shadow-black/50 backdrop-blur"
          >
            <Check className="size-4 text-iris" />
            {copied ? "Email copied. Your move." : ""}
          </div>,
          body,
        )}
    </footer>
  );
}
