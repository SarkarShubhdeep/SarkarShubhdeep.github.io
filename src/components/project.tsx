"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { gsap, useGSAP, MOTION_OK } from "@/lib/gsap";
import type { Project as ProjectT } from "@/lib/site";
import { Badge } from "@/components/ui/badge";

export function Project({ project }: { project: ProjectT }) {
  const root = useRef<HTMLElement>(null);
  const cursor = useRef<HTMLDivElement>(null);

  // Over the card the pointer becomes a white "open" circle; over the card's own links it steps aside.
  useEffect(() => {
    const el = root.current;
    const dot = cursor.current;
    if (!el || !dot) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const x = gsap.quickTo(dot, "x", { duration: still ? 0 : 0.35, ease: "power3" });
    const y = gsap.quickTo(dot, "y", { duration: still ? 0 : 0.35, ease: "power3" });
    let shown = false;
    const show = (on: boolean) => {
      if (on === shown) return;
      shown = on;
      el.style.cursor = on ? "none" : "";
      gsap.to(dot, { scale: on ? 1 : 0, autoAlpha: on ? 1 : 0, duration: still ? 0 : 0.25, ease: "power2.out" });
    };
    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      const px = e.clientX - r.left;
      const py = e.clientY - r.top;
      if (!shown) gsap.set(dot, { x: px, y: py });
      x(px);
      y(py);
      show(!(e.target as Element).closest("[data-inner-link]"));
    };
    const onLeave = () => show(false);
    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerleave", onLeave);
    return () => {
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  // Internal case studies open in place; everything else in a new tab.
  const external = /^https?:/.test(project.primaryHref);
  const newTab = (href: string) => (/^https?:/.test(href) ? { target: "_blank", rel: "noreferrer" } : {});

  // The whole card opens the project, except clicks on its own links.
  const openProject = (e: React.MouseEvent) => {
    if ((e.target as Element).closest("a")) return;
    if (window.getSelection()?.toString()) return;
    if (external) window.open(project.primaryHref, "_blank", "noopener,noreferrer");
    else window.location.href = project.primaryHref;
  };

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        // Card wipes open from the bottom as it enters.
        gsap.fromTo(
          root.current,
          { clipPath: "inset(10% 3% 0% 3% round 24px)" },
          {
            clipPath: "inset(0% 0% 0% 0% round 20px)",
            ease: "expo.out",
            duration: 1.6,
            scrollTrigger: { trigger: root.current, start: "top 85%", once: true },
          }
        );
        // Screenshot drifts inside the card while scrolling.
        gsap.fromTo(
          "[data-parallax]",
          { yPercent: -5 },
          {
            yPercent: 5,
            ease: "none",
            scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true },
          }
        );
        gsap.from("[data-p-fade]", {
          y: 30,
          autoAlpha: 0,
          duration: 1.1,
          ease: "expo.out",
          stagger: 0.07,
          scrollTrigger: { trigger: root.current, start: "top 70%", once: true },
        });
      });
    },
    { scope: root }
  );

  return (
    <article
      ref={root}
      onClick={openProject}
      className="group relative overflow-hidden rounded-[20px] border border-line bg-card lg:min-h-[640px]"
    >
      {project.layout === "device" ? (
        // Cut-out device rising from the bottom edge, centred in the right half (or above the text on small screens).
        <a
          href={project.primaryHref}
          {...newTab(project.primaryHref)}
          aria-label={`Open ${project.name}`}
          className="relative block aspect-[5/4] overflow-hidden lg:absolute lg:inset-y-0 lg:right-0 lg:aspect-auto lg:w-[54%]"
        >
          <Image
            src={project.image}
            alt={project.alt}
            width={1010}
            height={789}
            sizes="(min-width: 1024px) 45vw, 90vw"
            className="absolute bottom-0 left-1/2 h-[86%] w-auto max-w-[94%] -translate-x-1/2 object-contain object-bottom"
          />
        </a>
      ) : project.layout === "window" ? (
        // App window parked in the right half, its right edge running a little off the card.
        <a
          href={project.primaryHref}
          {...newTab(project.primaryHref)}
          aria-label={`Open ${project.name}`}
          className="relative block aspect-[16/10] overflow-hidden lg:absolute lg:inset-y-0 lg:right-0 lg:aspect-auto lg:w-[54%]"
        >
          <div className="absolute left-6 top-6 w-[118%] overflow-hidden rounded-[10px] border border-white/10 shadow-2xl shadow-black/50 sm:left-10 sm:top-10 lg:inset-y-16 lg:left-0 lg:w-auto">
            <Image
              src={project.image}
              alt={project.alt}
              width={project.imageSize?.[0] ?? 2000}
              height={project.imageSize?.[1] ?? 1250}
              sizes="(min-width: 1024px) 65vw, 120vw"
              className="block w-full lg:h-full lg:w-auto lg:max-w-none"
            />
          </div>
        </a>
      ) : (
        // Full-bleed screenshot: on top for small screens, filling the right side behind the text on large ones.
        <a
          href={project.primaryHref}
          {...newTab(project.primaryHref)}
          aria-label={`Open ${project.name}`}
          style={{ ["--focus" as string]: project.focus ?? "right top" }}
          className="relative block aspect-[16/10] overflow-hidden lg:absolute lg:inset-y-0 lg:right-0 lg:aspect-auto lg:w-[68%]"
        >
          <div data-parallax className="absolute -inset-y-[6%] inset-x-0">
            <Image
              src={project.image}
              alt={project.alt}
              fill
              sizes="(min-width: 1024px) 68vw, 100vw"
              className="object-cover object-top lg:[object-position:var(--focus)]"
            />
          </div>
          {/* Solid card colour fading into the image. */}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-card via-card/10 to-transparent lg:hidden" />
          <div className="pointer-events-none absolute inset-y-0 left-0 hidden w-[62%] bg-[linear-gradient(to_right,var(--card)_0%,var(--card)_18%,color-mix(in_srgb,var(--card)_80%,transparent)_45%,transparent_100%)] lg:block" />
        </a>
      )}

      <div className="relative z-10 flex flex-col p-6 sm:p-10 lg:w-[46%] lg:p-14">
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

        <dl data-p-fade className="mt-8 grid max-w-md grid-cols-2 gap-x-6 gap-y-4 border-t border-line pt-6 text-sm">
          {project.meta.map((m) => (
            <div key={m.label}>
              <dt className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground">{m.label}</dt>
              <dd className="mt-1">{m.value}</dd>
            </div>
          ))}
        </dl>

        <div data-p-fade className="mt-8 flex flex-wrap gap-2">
          {project.links.map((l) => (
            <a key={l.href} href={l.href} {...newTab(l.href)} data-inner-link className="group/link">
              <Badge
                variant="outline"
                className="h-9 gap-1.5 rounded-full border-line bg-card/60 px-4 text-sm font-normal backdrop-blur transition-colors group-hover/link:border-iris group-hover/link:text-iris"
              >
                {l.label}
                {/^https?:/.test(l.href) ? (
                  <ArrowUpRight className="size-3.5 transition-transform duration-500 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5" />
                ) : (
                  <ArrowRight className="size-3.5 transition-transform duration-500 group-hover/link:translate-x-0.5" />
                )}
              </Badge>
            </a>
          ))}
        </div>
      </div>

      <div
        ref={cursor}
        aria-hidden
        className="pointer-events-none invisible absolute left-0 top-0 z-20 -ml-9 -mt-9 flex size-18 scale-0 items-center justify-center rounded-full bg-white text-black shadow-xl shadow-black/30"
      >
        {external ? (
          <ArrowUpRight className="size-7" strokeWidth={1.75} />
        ) : (
          <ArrowRight className="size-7" strokeWidth={1.75} />
        )}
      </div>
    </article>
  );
}
