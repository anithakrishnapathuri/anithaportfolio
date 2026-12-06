"use client";

import { useRef } from "react";
import { CinematicVideo } from "@/components/ui/CinematicVideo";
import { Button } from "@/components/ui/Button";
import { gsap, MOTION_OK, useScopedGsap } from "@/lib/gsap";
import { site } from "@/lib/site";

const LETTERS = ["ANITHA", "KRISHNA"];
const HEADLINE = ["Building scalable", "systems and", "intelligent experiences."];

export function Hero() {
  const root = useRef<HTMLElement>(null);

  useScopedGsap(root, (mm) => {
    mm.add(MOTION_OK, () => {
      const q = gsap.utils.selector(root);
      const tl = gsap.timeline({ defaults: { ease: "expo.out" } });

      // 1. The film opens like an aperture.
      tl.to(q("[data-hero='frame']"), { opacity: 1, duration: 0.6, ease: "power2.out" }, 0)
        .to(q("[data-hero='frame']"), { clipPath: "inset(0% 0% 0% 0%)", duration: 1.9, ease: "expo.inOut" }, 0)
        .fromTo(q("[data-film-scale]"), { scale: 1.28 }, { scale: 1, duration: 2.4, ease: "expo.inOut" }, 0)
        // 2. Wordmark letters rise in sequence.
        .to(q("[data-letter]"), { y: 0, duration: 1.4, stagger: 0.09 }, 1.05)
        // 3. Headline lines unmask.
        .to(q("[data-line]"), { y: 0, duration: 1.2, stagger: 0.1 }, 1.4)
        // 4. Supporting UI settles in.
        .fromTo(
          q("[data-hero='fade']"),
          { opacity: 0, y: 14 },
          { opacity: 1, y: 0, duration: 1, stagger: 0.08, ease: "power3.out" },
          1.75,
        );

      // Subtle parallax as the hero leaves: film drifts, copy lifts away.
      gsap.to(q("[data-parallax-film]"), {
        yPercent: 14,
        ease: "none",
        scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
      });
      gsap.to(q("[data-parallax-copy]"), {
        yPercent: -18,
        opacity: 0.15,
        ease: "none",
        scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
      });
    });
  });

  return (
    <section
      ref={root}
      id="top"
      aria-label="Introduction"
      className="relative isolate h-[100svh] min-h-[640px] overflow-hidden bg-ink"
    >
      {/* ── Film ─────────────────────────────────────────────── */}
      {/* Portrait screens scale the film by height, so it takes the top ~60% and the copy sits beneath her. */}
      <div data-parallax-film className="absolute inset-x-0 top-0 h-[60svh] sm:h-[64svh] lg:inset-y-0 lg:left-auto lg:h-auto lg:w-[76%]">
        <div data-hero="frame" className="absolute inset-0">
          <div data-film-scale className="absolute inset-0">
            <CinematicVideo
              priority
              showControl
              controlClassName="top-20 right-5 sm:right-8 lg:top-auto lg:right-40 lg:bottom-12"
              className="absolute inset-0"
              mediaClassName="lg:object-contain lg:object-right"
              objectPosition="50% 24%"
              label="Cinematic portrait used across the Anitha portfolio."
            >
              {/* Grade: blend the film into the charcoal page */}
              <div aria-hidden className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink via-transparent to-ink/30" />
              <div aria-hidden className="pointer-events-none absolute inset-y-0 left-0 hidden w-2/5 bg-gradient-to-r from-ink via-ink/70 to-transparent lg:block" />
              <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-[62%] bg-gradient-to-t from-ink via-ink/75 to-transparent lg:h-1/3 lg:via-ink/40" />
              {/* Restrained coral rim light */}
              <div aria-hidden className="coral-light absolute top-[18%] right-[-12%] size-[46vmax] opacity-70 mix-blend-screen" />
            </CinematicVideo>
          </div>
        </div>
      </div>

      <div className="viewfinder z-10 hidden lg:block" style={{ inset: "5.5rem 1.5rem 1.5rem 1.5rem" }} aria-hidden />

      {/* ── Copy ─────────────────────────────────────────────── */}
      <div
        data-parallax-copy
        className="pointer-events-none relative z-10 mx-auto flex h-full max-w-[1600px] flex-col justify-end px-5 pb-10 sm:px-8 sm:pb-14 lg:justify-center lg:px-12 lg:pb-0"
      >
        <div className="pointer-events-auto max-w-[40rem] lg:max-w-[min(44vw,42rem)] lg:pt-16">
          <p data-hero="fade" className="label mb-5 flex flex-wrap items-center gap-x-3 gap-y-1 text-paper/80 [text-shadow:0_1px_14px_rgb(11_11_13/0.95)] lg:mb-7 lg:text-mute lg:[text-shadow:none]">
            <span className="inline-block size-1.5 rounded-full bg-coral" aria-hidden />
            {site.roles.map((r, i) => (
              <span key={r} className="flex items-center gap-3">
                {i > 0 && <span aria-hidden className="h-px w-4 bg-line-strong" />}
                {r}
              </span>
            ))}
          </p>

          <h1 aria-label="ANITHA KRISHNA" className="font-serif text-(length:--text-display) leading-none tracking-[-0.01em]">
            <span aria-hidden className="flex gap-[0.22em] whitespace-nowrap">
              {LETTERS.map((word) => (
                <span key={word} className="mask-inline">
                  <span data-hero="rise" data-letter className="inline-block">
                    {word}
                  </span>
                </span>
              ))}
            </span>
          </h1>

          <p className="mt-5 font-serif text-[clamp(1.75rem,3.4vw,3.25rem)] leading-[1.02] tracking-[-0.01em] lg:mt-8">
            <span className="sr-only">{site.tagline}</span>
            <span aria-hidden>
              {HEADLINE.map((line, i) => (
                <span key={line} className="mask">
                  <span data-hero="rise" data-line className="block">
                    {i === 2 ? (
                      <>
                        intelligent <em className="text-coral">experiences.</em>
                      </>
                    ) : (
                      line
                    )}
                  </span>
                </span>
              ))}
            </span>
          </p>

          <p data-hero="fade" className="mt-5 max-w-sm text-[0.95rem] leading-relaxed text-paper/65 lg:mt-7">
            {site.heroIntro}
          </p>

          <div data-hero="fade" className="mt-7 flex flex-wrap gap-3 lg:mt-9">
            <Button href="/#work">Explore My Work</Button>
            <Button href="/#contact" variant="ghost">
              Let&apos;s Connect
            </Button>
          </div>
        </div>
      </div>

      {/* ── Meta + scroll cue ────────────────────────────────── */}
      <div
        data-hero="fade"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-10 hidden items-end justify-end gap-8 px-12 pb-12 lg:flex"
      >
        <a
          href="#work"
          className="pointer-events-auto flex items-center gap-3 text-paper/70 transition-colors hover:text-paper"
          aria-label="Scroll to selected work"
        >
          <span className="label">Scroll</span>
          <span className="relative h-12 w-px overflow-hidden bg-line-strong">
            <span className="scroll-cue-dot absolute inset-x-0 top-0 h-1/2 bg-coral" />
          </span>
        </a>
      </div>
      <p data-hero="fade" className="label absolute top-24 right-12 z-10 hidden text-right lg:block">
        Portfolio <span className="text-paper/80">— {site.year}</span>
        <br />
        Reel 01 · 00:08
      </p>
    </section>
  );
}
