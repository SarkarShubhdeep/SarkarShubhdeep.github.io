import type { Metadata } from "next";
import Image from "next/image";
import { ArrowLeft } from "lucide-react";
import { Contact } from "@/components/contact";
import { Nav } from "@/components/nav";
import { SmoothScroll } from "@/components/smooth-scroll";
import { Reveal, SectionLabel } from "@/components/reveal";
import { projects } from "@/lib/site";

export const metadata: Metadata = {
  title: "Habitat · Shubhdeep Sarkar",
  description:
    "Habitat: a UI/UX design study on making apartment living simpler, from onboarding to maintenance requests, rent and community.",
};

const habitat = projects.find((p) => p.id === "habitat")!;

const screens = [
  { src: "homescreen", caption: "Main dashboard with various features residents might need" },
  { src: "onboarding-1", caption: "Onboarding #1" },
  { src: "onboarding-2", caption: "Onboarding #2: Auth" },
  { src: "onboarding-3", caption: "Onboarding #3: Welcome" },
  { src: "profile", caption: "User Profile displaying basic info and account options" },
  { src: "preferences", caption: "Preferences view for customizing payments, notifications, and other things" },
  { src: "maintenance-requests", caption: "Live tracking of service requests" },
  { src: "new-service-request", caption: "Creating a new service request" },
];

const quotes = [
  { who: "Resident 1", text: "I just end up calling for everything—why bother using the app?" },
  {
    who: "Resident 2",
    text: "I use one app for payments, another portal for maintenance, and then emails for community notices. Why do I need so many different tools?",
  },
  {
    who: "Resident 3",
    text: "I put in a maintenance request two weeks ago and still have no idea if anyone's even looked at it.",
  },
];

/** Label on the left, content on the right: the page's one repeated layout. */
function Block({ index, label, title, children }: { index: string; label: string; title?: React.ReactNode; children: React.ReactNode }) {
  return (
    <section className="px-4 py-16 sm:px-8 sm:py-24">
      <Reveal className="mx-auto max-w-[1400px]">
        <SectionLabel index={index}>{label}</SectionLabel>
        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          {title && (
            <h2 className="text-3xl font-medium tracking-[-0.035em] sm:text-5xl lg:col-span-5">{title}</h2>
          )}
          <div className={title ? "lg:col-span-6 lg:col-start-7" : "lg:col-span-7 lg:col-start-6"}>{children}</div>
        </div>
      </Reveal>
    </section>
  );
}

export default function HabitatPage() {
  return (
    <>
      <Nav base="/" />
      <SmoothScroll>
      <main id="top">
        {/* Header */}
        <section className="px-4 pt-32 sm:px-8 sm:pt-40">
          <Reveal className="mx-auto max-w-[1400px]">
            {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- full load so the home page's scroll animations start fresh */}
            <a
              href="/#work"
              className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground transition-colors hover:text-iris"
            >
              <ArrowLeft className="size-3.5" /> All work
            </a>
            <div className="mt-12 flex items-baseline gap-4">
              <span className="font-mono text-sm text-iris">{habitat.index}</span>
              <h1 className="text-6xl font-medium tracking-[-0.045em] sm:text-8xl lg:text-9xl">Habitat</h1>
            </div>
            <p className="mt-6 max-w-3xl font-serif text-2xl italic leading-snug text-foreground/90 sm:text-4xl">
              {habitat.tagline}
            </p>
            <dl className="mt-12 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-line pt-6 text-sm sm:grid-cols-4">
              {habitat.meta.map((m) => (
                <div key={m.label}>
                  <dt className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground">{m.label}</dt>
                  <dd className="mt-1">{m.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </section>

        {/* Cover */}
        <section className="px-4 pt-12 sm:px-8 sm:pt-16">
          <div className="mx-auto max-w-[1400px] overflow-hidden rounded-[20px] border border-line">
            <Image
              src="/work/habitat-cover.jpg"
              alt="Habitat home screen on a phone: greeting, service request, helpline and payment center"
              width={2000}
              height={1249}
              sizes="(min-width: 1400px) 1400px, 100vw"
              priority
              className="block h-auto w-full"
            />
          </div>
        </section>

        <Block index="01" label="Overview">
          <p className="text-lg leading-relaxed text-foreground/85 sm:text-xl">
            Habitat is a UI/UX design study created to explore how user-first design can make apartment living
            simpler and more intuitive. The project focuses on everyday resident needs&mdash;onboarding, maintenance
            requests, rent payments, and community connections&mdash;translating them into clear, seamless flows. By
            emphasizing usability and consistency, Habitat demonstrates how thoughtful design can turn complex
            property management tasks into effortless experiences.
          </p>
        </Block>

        {/* Screens */}
        <section className="px-4 py-16 sm:px-8 sm:py-24">
          <div className="mx-auto max-w-[1400px]">
            <Reveal>
              <SectionLabel index="02">Screens</SectionLabel>
            </Reveal>
            <Reveal className="mt-10 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-4" stagger={0.06}>
              {screens.map((s) => (
                <figure key={s.src}>
                  <div className="overflow-hidden rounded-[22px] sm:rounded-[28px]">
                    <Image
                      src={`/work/habitat/${s.src}.webp`}
                      alt={s.caption}
                      width={900}
                      height={s.src === "preferences" ? 2177 : 1956}
                      sizes="(min-width: 1024px) 25vw, 50vw"
                      className="block aspect-[900/1956] h-auto w-full object-cover object-top"
                    />
                  </div>
                  <figcaption className="mt-3 text-sm leading-snug text-muted-foreground">{s.caption}</figcaption>
                </figure>
              ))}
            </Reveal>
          </div>
        </section>

        <Block index="03" label="Problem statement" title={<>Why Habitat<span className="text-iris">?</span></>}>
          <p className="text-lg leading-relaxed text-foreground/85">
            Apartment living often requires residents to juggle multiple platforms, deal with unclear communication
            from management, and manage inconvenient payment methods. These fragmented experiences create unnecessary
            stress in everyday routines.
          </p>
        </Block>

        <Block
          index="04"
          label="The goal"
          title={<><span className="font-serif font-normal italic">Mindful</span> design<span className="text-iris">.</span></>}
        >
          <p className="text-lg leading-relaxed text-foreground/85">
            Habitat was designed to streamline these essential tasks into one intuitive platform&mdash;making
            maintenance, payments, and community connections simple, transparent, and accessible.
          </p>
        </Block>

        <Block
          index="05"
          label="Research & insights"
          title={
            <>
              <span className="font-serif font-normal italic">Understanding comes first,</span> Figma can follow
              <span className="text-iris">.</span>
            </>
          }
        >
          <p className="text-lg leading-relaxed text-foreground/85">
            The first step was to understand residents&rsquo; everyday needs and frustrations. I shared survey with
            members of my housing community and a few other people I know, and also conducted short interviews to
            gather deeper insights.
          </p>
          <p className="mt-4 text-lg leading-relaxed text-foreground/85">
            From this, three recurring frustrations stood out:
          </p>
          <ul className="mt-8 space-y-4">
            {quotes.map((q) => (
              <li key={q.who} className="rounded-[16px] border border-line bg-card p-6">
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-iris">{q.who}</p>
                <blockquote className="mt-2 font-serif text-xl italic leading-snug text-foreground/90 sm:text-2xl">
                  &ldquo;{q.text}&rdquo;
                </blockquote>
              </li>
            ))}
          </ul>
        </Block>

        {/* User flow */}
        <section className="px-4 pb-24 pt-16 sm:px-8 sm:pb-36 sm:pt-24">
          <div className="mx-auto max-w-[1400px]">
            <Reveal>
              <SectionLabel index="06">User flow</SectionLabel>
            </Reveal>
            <div className="mt-10 overflow-x-auto rounded-[20px] border border-line">
              <Image
                src="/work/habitat/userflow.webp"
                alt="Habitat user flow: onboarding (sign up, login, forgot password) to the home screen, which branches into user profile, dashboard and recent activities, with dashboard leading to maintenance requests, talk to agent, pay rent, my home, announcements, digital keys, my neighbors and submit complaint"
                width={2400}
                height={1239}
                sizes="(min-width: 1400px) 1400px, 100vw"
                className="block h-auto w-full min-w-[720px]"
              />
            </div>
            {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- full load so the home page's scroll animations start fresh */}
            <a
              href="/#work"
              className="mt-16 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground transition-colors hover:text-iris"
            >
              <ArrowLeft className="size-3.5" /> Back to all work
            </a>
          </div>
        </section>
      </main>
      <Contact />
      </SmoothScroll>
    </>
  );
}
