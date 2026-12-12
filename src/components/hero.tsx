"use client";

import { useRef } from "react";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { gsap, SplitText, useGSAP, MOTION_OK } from "@/lib/gsap";
import { site } from "@/lib/site";
import { Magnetic } from "./magnetic";

export function Hero() {
  const root = useRef<HTMLElement>(null);
  const title = useRef<HTMLHeadingElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(MOTION_OK, () => {
        const split = SplitText.create(title.current!, {
          type: "lines",
          mask: "lines",
          linesClass: "line-pad",
          autoSplit: true,
          onSplit(self) {
            gsap.set(title.current, { autoAlpha: 1 });
            return gsap.from(self.lines, {
              yPercent: 110,
              rotate: 3,
              duration: 1.4,
              ease: "expo.out",
              stagger: 0.09,
              delay: 0.15,
            });
          },
        });

        gsap.from("[data-hero-fade]", {
          y: 20,
          autoAlpha: 0,
          duration: 1.2,
          ease: "expo.out",
          stagger: 0.08,
          delay: 0.7,
        });

        // Title drifts up and fades slightly as you scroll away.
        gsap.to(title.current, {
          yPercent: -18,
          opacity: 0.35,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
        });

        return () => split.revert();
      });

      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set(title.current, { autoAlpha: 1 });
      });
    },
    { scope: root }
  );

  return (
    <section
      ref={root}
      id="top"
      className="relative flex min-h-[100svh] flex-col justify-end overflow-hidden px-4 pb-10 pt-28 sm:px-8 sm:pb-14"
    >
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-[60vh] bg-[radial-gradient(60%_60%_at_70%_0%,rgb(163_173_255/0.07),transparent)]" />

      <div className="relative mx-auto w-full max-w-[1400px]">
        <p data-hero-fade className="mb-8 font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground sm:mb-10 sm:text-xs sm:tracking-[0.18em]">
          Full stack developer <span className="text-iris">/</span> Fort Wayne<span className="hidden sm:inline">, IN</span>
        </p>

        <h1
          ref={title}
          data-split
          className="invisible text-[clamp(2.9rem,10.2vw,10rem)] font-medium leading-[0.78] tracking-[-0.045em] motion-reduce:leading-[0.96]"
        >
          I build software
          <br />
          people end up using{" "}
          <br className="hidden sm:block" />
          <span className="font-serif font-normal italic tracking-[-0.02em]">every day</span>
          <span className="text-iris">.</span>
        </h1>

        <div className="mt-10 grid gap-8 sm:mt-14 md:grid-cols-12 md:items-end">
          <p data-hero-fade className="max-w-xl text-lg leading-relaxed text-muted-foreground md:col-span-7 sm:text-xl">
            I turn messy workflows into apps people actually open. On the side, I build the tools I&rsquo;m too
            picky to download.
          </p>

          <div data-hero-fade className="flex flex-wrap items-center gap-3 md:col-span-5 md:justify-end">
            <Magnetic>
              <a
                href="#work"
                className="group inline-flex h-12 items-center gap-2 rounded-full bg-foreground px-6 text-sm font-medium text-background transition-colors hover:bg-iris"
              >
                See the work
                <ArrowDown className="size-4 transition-transform duration-500 group-hover:translate-y-0.5" />
              </a>
            </Magnetic>
            <Magnetic>
              <a
                href={site.resume}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex h-12 items-center gap-2 rounded-full border border-line px-6 text-sm font-medium transition-colors hover:border-iris hover:text-iris"
              >
                Resume
                <ArrowUpRight className="size-4 transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            </Magnetic>
          </div>
        </div>
      </div>
    </section>
  );
}
