import { About } from "@/components/about";
import { Contact } from "@/components/contact";
import { Hero } from "@/components/hero";
import { Nav } from "@/components/nav";
import { SmoothScroll } from "@/components/smooth-scroll";
import { Work } from "@/components/work";

export default function Home() {
  return (
    <>
      <noscript>
        <style>{`[data-split]{visibility:visible!important}`}</style>
      </noscript>
      <Nav />
      <SmoothScroll>
        <main>
          <Hero />
          <Work />
          <About />
        </main>
        <Contact />
      </SmoothScroll>
    </>
  );
}
