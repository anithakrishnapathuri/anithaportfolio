"use client";

import { useRef } from "react";
import { MOTION_OK, gsap, useScopedGsap } from "@/lib/gsap";

const GROUPS = [
  {
    title: "Frontend",
    note: "Interfaces that are fast, accessible and a pleasure to use.",
    items: ["React", "Next.js", "Angular", "Vue.js", "TypeScript", "Tailwind CSS"],
  },
  {
    title: "Backend",
    note: "Secure APIs and services that scale with business demand.",
    items: ["Python", "FastAPI", "Django", "Flask", "Node.js", "REST APIs"],
  },
  {
    title: "Generative AI",
    note: "Grounded assistants, agents and intelligent business workflows.",
    items: ["LangChain", "LangGraph", "OpenAI GPT", "RAG", "LLMs", "NLP"],
  },
  {
    title: "Data & Cloud",
    note: "Reliable data, deployments and cloud infrastructure.",
    items: ["PostgreSQL", "Redis", "AWS", "Docker", "GitHub Actions", "Cypress"],
  },
];

export function Skills() {
  const root = useRef<HTMLElement>(null);

  useScopedGsap(root, (mm, el) => {
    const q = gsap.utils.selector(el);
    mm.add(MOTION_OK, () => {
      gsap.from(q("[data-skills-head]"), {
        yPercent: 110,
        duration: 1.2,
        stagger: 0.1,
        ease: "expo.out",
        scrollTrigger: { trigger: el, start: "top 75%" },
      });
      q("[data-skill-row]").forEach((row) => {
        const rule = row.querySelector("[data-rule]");
        const words = row.querySelectorAll("[data-skill]");
        const tl = gsap.timeline({ scrollTrigger: { trigger: row, start: "top 85%" } });
        if (rule) tl.fromTo(rule, { scaleX: 0 }, { scaleX: 1, duration: 1.2, ease: "expo.inOut" }, 0);
        tl.from(words, { yPercent: 105, duration: 1, stagger: 0.06, ease: "expo.out" }, 0.25);
      });
    });
  });

  return (
    <section ref={root} id="skills" aria-labelledby="skills-title" className="relative bg-ink py-28 lg:py-40">
      <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12">
        <div className="mb-16 flex flex-col justify-between gap-6 lg:mb-24 lg:flex-row lg:items-end">
          <div>
            <p className="label mb-4 flex items-center gap-3">
              <span className="text-coral">(04)</span> Skills
            </p>
            <h2 id="skills-title" className="font-serif text-[clamp(3rem,7vw,6.5rem)] leading-[0.9] tracking-[-0.02em]">
              <span className="mask">
                <span data-skills-head className="block">
                  Tools of
                </span>
              </span>
              <span className="mask">
                <span data-skills-head className="block italic">
                  the craft<span className="text-coral">.</span>
                </span>
              </span>
            </h2>
          </div>
          <p className="max-w-xs text-sm leading-relaxed text-paper/60">
            A stack chosen for building expressive, production-quality web experiences — end to end.
          </p>
        </div>

        <div>
          {GROUPS.map((g, gi) => (
            <div key={g.title} data-skill-row className="relative grid gap-6 py-10 lg:grid-cols-12 lg:gap-10 lg:py-12">
              <span data-rule aria-hidden className="absolute inset-x-0 top-0 h-px origin-left bg-line-strong" />
              <div className="lg:col-span-4">
                <p className="label flex items-center gap-3">
                  <span className="text-coral">0{gi + 1}</span>
                  {g.title}
                </p>
                <p className="mt-3 max-w-xs text-sm leading-relaxed text-paper/50">{g.note}</p>
              </div>
              {/* Hovering a row dims its siblings and lifts the chosen word into coral italics. */}
              <ul
                aria-label={g.title}
                className="flex flex-wrap items-baseline gap-x-[0.45em] gap-y-1 font-serif text-[clamp(2.25rem,4.6vw,4.5rem)] leading-[1.05] tracking-[-0.015em] lg:col-span-8 [&:hover>li]:text-paper/30"
              >
                {g.items.map((item, i) => (
                  <li key={item} className="mask-inline transition-colors duration-500 hover:text-coral! [&:hover_span]:italic">
                    <span data-skill className="inline-block">
                      {item}
                      {i < g.items.length - 1 && (
                        <span aria-hidden className="ml-[0.2em] font-sans text-[0.4em] align-middle text-paper/25 not-italic">
                          /
                        </span>
                      )}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <span aria-hidden className="block h-px bg-line-strong" />
        </div>
      </div>
    </section>
  );
}
