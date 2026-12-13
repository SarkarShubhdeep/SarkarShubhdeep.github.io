"use client";

import { useRef } from "react";
import { gsap, useGSAP, MOTION_OK } from "@/lib/gsap";

// "Do you use AI?" "Yes..." Then the answer steps aside for the receipts.
export function AiList({ items }: { items: string[] }) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const rows = gsap.utils.toArray<HTMLElement>("[data-ai-item]", root.current);
        gsap.set(rows, { autoAlpha: 0, y: 8 });
        gsap.set("[data-ai-yes]", { autoAlpha: 1 });
        gsap
          .timeline({ scrollTrigger: { trigger: root.current, start: "top 85%", once: true } })
          .from("[data-ai-yes]", { autoAlpha: 0, y: 10, duration: 0.5, ease: "power3.out" })
          // The dramatic pause: one dot at a time, like someone deciding how honest to be.
          .from("[data-ai-dot]", { autoAlpha: 0, duration: 0.05, stagger: 0.55 }, "+=0.35")
          .to("[data-ai-yes]", { autoAlpha: 0, y: -8, duration: 0.4, ease: "power2.in" }, "+=0.7")
          .to(rows, { autoAlpha: 1, y: 0, duration: 0.45, stagger: 0.08, ease: "power3.out" }, "-=0.05");
      });
      return () => mm.revert();
    },
    { scope: root }
  );

  return (
    // Both live in the same grid cell, so the list takes the answer's place without a jump.
    <div ref={root} className="grid">
      <p
        data-ai-yes
        aria-hidden
        className="invisible col-start-1 row-start-1 font-serif text-3xl italic leading-none text-foreground"
      >
        Yes
        <span className="text-iris">
          {[0, 1, 2].map((i) => (
            <span key={i} data-ai-dot>
              .
            </span>
          ))}
        </span>
      </p>
      <ul className="col-start-1 row-start-1 space-y-1.5 text-sm">
        {items.map((i) => (
          <li key={i} data-ai-item className="w-fit transition-colors duration-300 hover:text-iris">
            {i}
          </li>
        ))}
      </ul>
    </div>
  );
}
