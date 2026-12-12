"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { gsap, useGSAP, MOTION_OK } from "@/lib/gsap";
import type { Project as ProjectT } from "@/lib/site";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";

function TesseraPlates() {
  // Three real plates from the device fan out of the frame's corner on hover.
  const plates = [
    { src: "/work/tessera-01-timer.png", alt: "Timer plate", t: "translate(-118%, -14%) rotate(-10deg)" },
    { src: "/work/tessera-04-list.png", alt: "List plate", t: "translate(-58%, -42%) rotate(-2deg)" },
    { src: "/work/tessera-06-gauge.png", alt: "Gauge plate", t: "translate(4%, -20%) rotate(8deg)" },
  ];
  return (
    <div aria-hidden className="pointer-events-none absolute bottom-[8%] right-[6%] hidden w-[22%] md:block">
      {plates.map((p, i) => (
        // eslint-disable-next-line @next/next/no-img-element -- tiny decorative PNGs, transformed via CSS
        <img
          key={p.src}
          src={p.src}
          alt=""
          style={{ ["--t" as string]: p.t, transitionDelay: `${i * 50}ms` }}
          className="absolute bottom-0 right-0 aspect-square w-full translate-y-6 scale-90 rounded-md border border-white/10 opacity-0 shadow-2xl shadow-black/60 transition-all duration-700 ease-[cubic-bezier(0.2,0.9,0.2,1)] group-hover:[transform:var(--t)] group-hover:opacity-100"
        />
      ))}
    </div>
  );
}

function SchemaKeys() {
  // Schema is keyboard-first, so its hover state is a handful of real shortcuts.
  const keys = [
    { k: "N", d: "New task" },
    { k: "⌘K", d: "Search" },
    { k: "⌘T", d: "New habit" },
    { k: "⌥⇧↑", d: "Move up" },
  ];
  return (
    <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-[7%] hidden justify-center gap-2 md:flex">
      {keys.map((x, i) => (
        <div
          key={x.k}
          style={{ transitionDelay: `${i * 60}ms` }}
          className="flex translate-y-8 items-center gap-2 rounded-lg border border-white/12 bg-[#1b2029]/90 px-2.5 py-1.5 opacity-0 shadow-xl shadow-black/50 backdrop-blur transition-all duration-500 ease-[cubic-bezier(0.2,0.9,0.2,1)] group-hover:translate-y-0 group-hover:opacity-100"
        >
          <kbd className="min-w-7 rounded-md border-b-2 border-white/15 bg-white/8 px-1.5 py-0.5 text-center font-mono text-xs text-foreground">
            {x.k}
          </kbd>
          <span className="font-mono text-[11px] text-muted-foreground">{x.d}</span>
        </div>
      ))}
    </div>
  );
}

export function Project({ project, flip }: { project: ProjectT; flip?: boolean }) {
  const root = useRef<HTMLElement>(null);
  const frame = useRef<HTMLAnchorElement>(null);
  const inner = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        // Frame wipes open from the bottom as it enters.
        gsap.fromTo(
          frame.current,
          { clipPath: "inset(18% 6% 0% 6% round 20px)" },
          {
            clipPath: "inset(0% 0% 0% 0% round 14px)",
            ease: "expo.out",
            duration: 1.6,
            scrollTrigger: { trigger: frame.current, start: "top 85%", once: true },
          }
        );
        // Screenshot drifts inside the frame while scrolling.
        gsap.fromTo(
          "[data-parallax]",
          { yPercent: -6 },
          {
            yPercent: 6,
            ease: "none",
            scrollTrigger: { trigger: frame.current, start: "top bottom", end: "bottom top", scrub: true },
          }
        );
        gsap.from("[data-p-fade]", {
          y: 30,
          autoAlpha: 0,
          duration: 1.1,
          ease: "expo.out",
          stagger: 0.07,
          scrollTrigger: { trigger: root.current, start: "top 75%", once: true },
        });
      });
    },
    { scope: root }
  );

  // Gentle 3D tilt toward the pointer.
  useEffect(() => {
    const el = frame.current;
    const card = inner.current;
    if (!el || !card) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.set(card, { transformPerspective: 1200 });
    const rx = gsap.quickTo(card, "rotationX", { duration: 0.8, ease: "power3" });
    const ry = gsap.quickTo(card, "rotationY", { duration: 0.8, ease: "power3" });
    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      ry(((e.clientX - r.left) / r.width - 0.5) * 6);
      rx(-((e.clientY - r.top) / r.height - 0.5) * 6);
    };
    const onLeave = () => {
      rx(0);
      ry(0);
    };
    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerleave", onLeave);
    return () => {
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <article ref={root} className="grid gap-8 lg:grid-cols-12 lg:gap-12">
      <div className={cn("flex flex-col lg:col-span-5 lg:py-6", flip ? "lg:order-2" : "lg:order-1")}>
        <div data-p-fade className="flex items-baseline gap-4">
          <span className="font-mono text-sm text-iris">{project.index}</span>
          <h3 className="text-5xl font-medium tracking-[-0.04em] sm:text-6xl lg:text-7xl">{project.name}</h3>
        </div>
        <p data-p-fade className="mt-5 font-serif text-2xl italic leading-snug text-foreground/90 sm:text-3xl">
          {project.tagline}
        </p>
        <p data-p-fade className="mt-5 max-w-md leading-relaxed text-muted-foreground">
          {project.description}
        </p>

        <dl data-p-fade className="mt-8 grid grid-cols-2 gap-x-6 gap-y-4 border-t border-line pt-6 text-sm">
          {project.meta.map((m) => (
            <div key={m.label}>
              <dt className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground">{m.label}</dt>
              <dd className="mt-1">{m.value}</dd>
            </div>
          ))}
        </dl>

        <div data-p-fade className="mt-8 flex flex-wrap gap-2">
          {project.links.map((l) => (
            <a key={l.href} href={l.href} target="_blank" rel="noreferrer" className="group">
              <Badge
                variant="outline"
                className="h-9 gap-1.5 rounded-full border-line px-4 text-sm font-normal transition-colors group-hover:border-iris group-hover:text-iris"
              >
                {l.label}
                <ArrowUpRight className="size-3.5 transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Badge>
            </a>
          ))}
        </div>
      </div>

      <a
        ref={frame}
        href={project.primaryHref}
        target="_blank"
        rel="noreferrer"
        aria-label={`Open ${project.name}`}
        className={cn("group relative order-first block self-start lg:col-span-7", flip ? "lg:order-1" : "lg:order-2")}
      >
        <div
          ref={inner}
          className="relative overflow-hidden rounded-[14px] will-change-transform"
        >
          <div className="relative aspect-[16/10] overflow-hidden rounded-[14px] bg-background">
            <div data-parallax className="absolute -inset-y-[7%] inset-x-0">
              <Image
                src={project.image}
                alt={project.alt}
                fill
                sizes="(min-width: 1024px) 58vw, 100vw"
                className="object-cover object-top transition-transform duration-[1.2s] ease-[cubic-bezier(0.2,0.9,0.2,1)] group-hover:scale-[1.03]"
              />
              {project.altImage && (
                <Image
                  src={project.altImage}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 58vw, 100vw"
                  className="object-cover object-top opacity-0 transition-opacity duration-700 group-hover:opacity-100"
                />
              )}
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-background/50 via-transparent to-transparent opacity-0 transition-opacity duration-700 group-hover:opacity-100" />
            {project.id === "tessera" ? <TesseraPlates /> : <SchemaKeys />}
          </div>
        </div>
      </a>
    </article>
  );
}
