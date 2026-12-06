"use client";

import { useRef } from "react";
import { CinematicVideo } from "@/components/ui/CinematicVideo";
import { Button } from "@/components/ui/Button";
import { MOTION_OK, gsap, useScopedGsap } from "@/lib/gsap";

const STATEMENT =
  "I build full-stack products and generative AI systems that make complex workflows faster, safer and easier to understand.";

const DISCIPLINES = [
  { title: "Full Stack", body: "React, Next.js, Angular and Python services with scalable APIs and clean data flows." },
  { title: "Modernization", body: "Migrating legacy applications, optimizing routing and caching, and improving performance." },
  { title: "GenAI", body: "RAG assistants, LangGraph agents, NLP workflows and OpenAI-powered business solutions." },
  { title: "Cloud", body: "AWS infrastructure, serverless services, CI/CD pipelines and secure deployments." },
];

export function About() {
  const root = useRef<HTMLElement>(null);

  useScopedGsap(root, (mm, el) => {
    const q = gsap.utils.selector(el);
    mm.add(MOTION_OK, () => {
      // Portrait frame unmasks upward, then the film drifts inside it.
      gsap.fromTo(
        q("[data-about-frame]"),
        { clipPath: "inset(100% 0% 0% 0%)" },
        {
          clipPath: "inset(0% 0% 0% 0%)",
          duration: 1.6,
          ease: "expo.inOut",
          scrollTrigger: { trigger: q("[data-about-frame]")[0], start: "top 80%" },
        },
      );
      gsap.fromTo(
        q("[data-about-film]"),
        { yPercent: -7 },
        { yPercent: 7, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } },
      );
      // Statement brightens word by word as it is read.
      gsap.fromTo(
        q("[data-word]"),
        { opacity: 0.16 },
        {
          opacity: 1,
          stagger: 0.05,
          ease: "none",
          scrollTrigger: { trigger: q("[data-statement]")[0], start: "top 80%", end: "bottom 45%", scrub: true },
        },
      );
      gsap.from(q("[data-discipline]"), {
        y: 30,
        opacity: 0,
        duration: 1,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: { trigger: q("[data-disciplines]")[0], start: "top 85%" },
      });
    });
  });

  return (
    <section ref={root} id="about" aria-labelledby="about-title" className="relative overflow-hidden bg-ink py-28 lg:py-40">
      <div className="mx-auto grid max-w-[1600px] gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10 lg:px-12">
        {/* Portrait crop of the background film */}
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-24">
            <div data-about-frame className="relative mx-auto aspect-[4/5] w-full max-w-md overflow-hidden rounded-[3px] lg:max-w-none">
              <div data-about-film className="absolute -inset-y-[8%] inset-x-0">
                <CinematicVideo
                  className="absolute inset-0"
                  objectPosition="50% 20%"
                  mediaClassName="grayscale-[35%] contrast-[1.05]"
                >
                  <div aria-hidden className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink via-ink/10 to-ink/20" />
                  <div aria-hidden className="coral-light absolute -right-1/3 top-1/4 size-[120%] opacity-60 mix-blend-screen" />
                </CinematicVideo>
              </div>
              <div aria-hidden className="viewfinder" />
              <p className="label absolute bottom-5 left-5 text-paper/70">Frame study · 4:5</p>
              <p className="label absolute right-5 bottom-5 text-paper/70">ANITHA KRISHNA</p>
            </div>
          </div>
        </div>

        {/* Copy */}
        <div className="lg:col-span-7 lg:pl-[4vw]">
          <p className="label mb-6 flex items-center gap-3">
            <span className="text-coral">(03)</span> About Anitha
          </p>
          <h2 id="about-title" className="sr-only">
            About Anitha
          </h2>
          <p
            data-statement
            className="font-serif text-[clamp(2rem,3.7vw,3.6rem)] leading-[1.08] tracking-[-0.012em]"
          >
            {STATEMENT.split(" ").map((w, i) => (
              <span key={i} data-word className="inline">
                {w}{" "}
              </span>
            ))}
          </p>

          <p className="mt-10 max-w-xl text-base leading-relaxed text-paper/65">
            I&apos;m Anitha, a Full-Stack Developer with 6+ years of experience across React, Next.js, Angular,
            Python and AWS. I have worked across business applications, reporting platforms, secure APIs and
            Generative AI solutions.
          </p>

          <ul data-disciplines className="mt-16 grid gap-px overflow-hidden rounded-[3px] border border-line bg-line sm:grid-cols-2">
            {DISCIPLINES.map((d, i) => (
              <li key={d.title} data-discipline className="group bg-ink p-7 transition-colors duration-500 hover:bg-ink-2">
                <p className="label mb-6 flex items-center justify-between">
                  <span>0{i + 1}</span>
                  <span className="h-px w-8 origin-right bg-coral transition-[width] duration-500 group-hover:w-14" aria-hidden />
                </p>
                <h3 className="font-serif text-3xl transition-colors duration-500 group-hover:text-coral">{d.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-paper/60">{d.body}</p>
              </li>
            ))}
          </ul>

          <div className="mt-12 grid gap-px overflow-hidden rounded-[3px] border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
            <div className="bg-ink p-7">
              <p className="label mb-4 text-coral">Experience</p>
              <p className="font-serif text-2xl">Zeminent Pvt Ltd</p>
              <p className="mt-2 text-sm text-paper/60">Full-Stack Developer (GenAI) · Jul 2026–Present · Remote / India</p>
            </div>
            <div className="bg-ink p-7">
              <p className="label mb-4 text-coral">Experience</p>
              <p className="font-serif text-2xl">Divi&apos;s Laboratories</p>
              <p className="mt-2 text-sm text-paper/60">Full-Stack Developer · Oct 2020–Mar 2026 · Visakhapatnam, India</p>
            </div>
            <div className="bg-ink p-7">
              <p className="label mb-4 text-coral">Education</p>
              <p className="font-serif text-2xl">B.Tech in Computer Science</p>
              <p className="mt-2 text-sm text-paper/60">QIS College, Ongole, India · May 2016–Jun 2020</p>
            </div>
          </div>

          <div className="mt-12">
            <Button href="/#process" variant="ghost">
              How I work
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
