import { projects } from "@/lib/site";
import { Project } from "./project";
import { Reveal, SectionLabel } from "./reveal";

export function Work() {
  return (
    <section id="work" className="relative scroll-mt-20 px-4 py-24 sm:px-8 sm:py-36">
      <div className="mx-auto max-w-[1400px]">
        <Reveal className="mb-16 sm:mb-24">
          <SectionLabel index="01">Selected work</SectionLabel>
          <div className="mt-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <h2 className="text-4xl font-medium tracking-[-0.035em] sm:text-6xl">
              Side projects,{" "}
              <span className="font-serif font-normal italic">taken seriously</span>
              <span className="text-iris">.</span>
            </h2>
            <p className="max-w-xs text-sm text-muted-foreground">
              Three for now. The rest are still arguing with me.
            </p>
          </div>
        </Reveal>

        <div className="flex flex-col gap-10 sm:gap-14">
          {projects.map((p) => (
            <Project key={p.id} project={p} />
          ))}
        </div>
      </div>
    </section>
  );
}
