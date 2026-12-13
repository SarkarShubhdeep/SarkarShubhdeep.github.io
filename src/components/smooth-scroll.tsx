"use client";

import { gsap, ScrollSmoother, useGSAP, MOTION_OK } from "@/lib/gsap";

/** Matches the sections' scroll-mt-20, so anchor jumps clear the fixed nav. */
const NAV_OFFSET = 80;

/**
 * GSAP ScrollSmoother around the page content. Fixed elements (nav, grain,
 * toasts) must stay outside this wrapper, since the content is moved with a transform.
 * Off under reduced motion: the page then scrolls natively.
 */
export function SmoothScroll({ children }: { children: React.ReactNode }) {
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add(MOTION_OK, () => {
      const smoother = ScrollSmoother.create({
        wrapper: "#smooth-wrapper",
        content: "#smooth-content",
        smooth: 1.1,
        smoothTouch: false,
      });

      const goTo = (hash: string, smooth: boolean) => {
        if (hash === "#top" || hash === "#") return smoother.scrollTo(0, smooth);
        const el = document.querySelector(hash);
        if (el) smoother.scrollTo(el, smooth, `top ${NAV_OFFSET}px`);
      };

      // Arriving from another page with a hash (e.g. /#work): jump there once laid out.
      if (location.hash) requestAnimationFrame(() => goTo(location.hash, false));

      // Same-page anchor links glide instead of jumping.
      const onClick = (e: MouseEvent) => {
        const a = (e.target as Element).closest?.("a");
        if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey) return;
        const url = new URL(a.href, location.href);
        if (url.pathname !== location.pathname || !url.hash) return;
        e.preventDefault();
        goTo(url.hash, true);
        history.replaceState(null, "", url.hash === "#top" ? location.pathname : url.hash);
      };
      document.addEventListener("click", onClick);

      return () => {
        document.removeEventListener("click", onClick);
        smoother.kill();
      };
    });
  });

  return (
    <div id="smooth-wrapper">
      <div id="smooth-content">{children}</div>
    </div>
  );
}
