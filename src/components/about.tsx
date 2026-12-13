import { toolbox } from "@/lib/site";
import { Reveal, SectionLabel } from "./reveal";
import { AiList } from "./ai-list";

export function About() {
  return (
    <section id="about" className="scroll-mt-20 px-4 py-24 sm:px-8 sm:py-36">
      <div className="mx-auto max-w-[1400px]">
        <SectionLabel index="02">About</SectionLabel>

        <div className="mt-12 grid gap-16 lg:grid-cols-12">
          <Reveal className="space-y-6 text-lg leading-relaxed text-muted-foreground lg:col-span-6">
            <p className="text-2xl leading-snug tracking-[-0.01em] text-foreground sm:text-3xl">
              I lean frontend, because that&rsquo;s where product decisions get made. I&rsquo;m comfortable all the
              way down to the database.
            </p>
            <p>
              Most of my best work started with a conversation, not a ticket. I like talking to the people who&rsquo;ll
              use the thing, prototyping until it clicks, then building it properly.
            </p>
            <p>
              I write a lot of code with AI agents now, and I review all of it. M.S. in Computer Science from Purdue.
              I taught full-stack web development there, which mostly taught me how to explain things simply.
            </p>
          </Reveal>

          <div className="space-y-14 lg:col-span-5 lg:col-start-8">
            <Reveal className="grid grid-cols-2 gap-8">
              {toolbox.map((t) => (
                <div key={t.group}>
                  <h3 className="mb-3 font-mono text-xs uppercase tracking-[0.16em] text-muted-foreground">{t.group}</h3>
                  {t.group === "AI" ? (
                    <AiList items={t.items} />
                  ) : (
                    <ul className="space-y-1.5 text-sm">
                      {t.items.map((i) => (
                        <li key={i} className="w-fit transition-colors duration-300 hover:text-iris">{i}</li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
