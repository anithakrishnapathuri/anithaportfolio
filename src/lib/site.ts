/**
 * Site-wide configuration. Edit this file to personalise the portfolio.
 */
export const site = {
  name: "ANITHA KRISHNA",
  fullTitle: "Anitha Krishna Mullapudi — Full-Stack & GenAI Developer",
  roles: ["Full-Stack Developer", "GenAI Engineer", "AWS Developer"],
  tagline: "Building scalable systems and intelligent experiences.",
  supporting: "From modern web applications to RAG assistants and AI agents.",
  heroIntro: "6+ years delivering React, Next.js, Python, Generative AI and AWS solutions.",
  description:
    "Anitha Krishna Mullapudi is a full-stack developer delivering scalable web applications, AI agents, RAG solutions and AWS-powered systems.",
  email: "anithakrishnapathuri@gmail.com",
  year: 2026,
  socials: [
    { label: "GitHub", href: "https://github.com/" },
    { label: "LinkedIn", href: "https://www.linkedin.com/" },
    { label: "X / Twitter", href: "https://x.com/" },
  ],
  nav: [
    { label: "Work", href: "/#work" },
    { label: "About", href: "/#about" },
    { label: "Skills", href: "/#skills" },
    { label: "Process", href: "/#process" },
    { label: "Contact", href: "/#contact" },
  ],
} as const;

/** The single background film used throughout the site. Kept local and cached. */
export const film = {
  sources: [{ src: "/media/anitha-greeting.mp4", type: "video/mp4" }],
  poster: "/media/anitha-poster.jpg",
  finalFrame: "/media/anitha-final.jpg",
  duration: 8,
  width: 720,
  height: 1280,
} as const;
