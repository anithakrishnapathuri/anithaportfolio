/** Selected engineering projects based on professional experience and GenAI work. */
export type ProjectSlug = "aurelia" | "nexora" | "veloce" | "monochrome" | "fitform-ai";

export type Project = {
  slug: ProjectSlug;
  index: string;
  title: string;
  category: string;
  summary: string;
  /** One-line poster tagline for the detail page. */
  tagline: string;
  idea: string;
  direction: string;
  motion: string;
  build: string;
  focus: string[];
  stack: string[];
  palette: { name: string; hex: string }[];
};

export const projects: Project[] = [
  {
    slug: "aurelia",
    index: "01",
    title: "Enterprise Knowledge Assistant",
    category: "Generative AI · RAG",
    summary:
      "A natural-language knowledge assistant that searches company documents, PDFs and internal knowledge bases.",
    tagline: "Answers grounded in enterprise knowledge.",
    idea:
      "Built a conversational assistant that lets employees retrieve accurate information without manually searching across disconnected document repositories.",
    direction:
      "Designed a context-aware chat experience with clear source grounding and a React interface optimized for fast, repeated knowledge queries.",
    motion:
      "Streaming responses, loading states and source feedback communicate progress while keeping retrieval results easy to scan.",
    build:
      "Implemented a Python FastAPI service with LangChain, OpenAI GPT, RAG retrieval and a vector database, surfaced through a React frontend.",
    focus: ["Document retrieval", "Context-aware responses", "RAG pipelines", "Internal knowledge search"],
    stack: ["Python", "FastAPI", "React", "LangChain", "OpenAI GPT", "PostgreSQL"],
    palette: [
      { name: "Travertine", hex: "#E9DFD0" },
      { name: "Brass", hex: "#C9A46A" },
      { name: "Umber", hex: "#2A2219" },
    ],
  },
  {
    slug: "nexora",
    index: "02",
    title: "AI Workflow Agent",
    category: "AI Agents · Automation",
    summary:
      "A LangGraph agent that coordinates multi-step business workflows, API calls and structured responses.",
    tagline: "Complex workflows, executed consistently.",
    idea:
      "Automated repetitive operations by turning natural-language requests into bounded, observable workflow steps.",
    direction:
      "Built a focused React control surface for submitting requests, reviewing actions and understanding outcomes.",
    motion:
      "Workflow progress and structured results are presented incrementally so users can follow agent activity without noise.",
    build:
      "Combined LangGraph, LangChain, FastAPI and REST integrations behind a React frontend.",
    focus: ["Workflow orchestration", "API automation", "Structured outputs", "Human-readable progress"],
    stack: ["Python", "LangGraph", "LangChain", "FastAPI", "React", "REST APIs"],
    palette: [
      { name: "Midnight", hex: "#0E0F1A" },
      { name: "Signal Violet", hex: "#8B7CFF" },
      { name: "Mist", hex: "#C9CCE6" },
    ],
  },
  {
    slug: "veloce",
    index: "03",
    title: "Resume Screening & Matching",
    category: "NLP · Recruitment",
    summary:
      "An AI recruitment assistant that extracts resume skills, compares profiles to job descriptions and ranks candidates.",
    tagline: "Candidate evaluation at decision speed.",
    idea:
      "Reduced manual screening by turning resumes and job requirements into comparable structured insights.",
    direction:
      "Designed clear match summaries, skill gaps and candidate prioritization views for recruiters.",
    motion:
      "Results update progressively as parsing and matching complete, preserving clarity around model-generated insights.",
    build:
      "Used OpenAI GPT, LangChain, NLP and RAG patterns in FastAPI services with a React interface.",
    focus: ["Resume parsing", "Skill extraction", "Candidate matching", "Recruiter prioritization"],
    stack: ["Python", "FastAPI", "React", "OpenAI GPT", "LangChain", "NLP", "RAG"],
    palette: [
      { name: "Carbon", hex: "#0A0A0A" },
      { name: "Ember", hex: "#FF4A1C" },
      { name: "Chrome", hex: "#D8D8D8" },
    ],
  },
  {
    slug: "monochrome",
    index: "04",
    title: "Legacy Application Modernization",
    category: "Frontend · Performance",
    summary:
      "Modernized an established React/Angular application with Next.js, improved routing and Redis-backed caching.",
    tagline: "A faster foundation for everyday business.",
    idea:
      "Reworked frontend architecture and API usage to improve reliability and remove the major sources of slow page loads.",
    direction:
      "Preserved familiar workflows while introducing server rendering, modular components and more predictable state management.",
    motion:
      "Motion is restrained and functional, prioritizing faster perceived navigation and stable layout transitions.",
    build:
      "Migrated selected React/Angular workflows to Next.js, streamlined routing and integrated Redis/Django caching.",
    focus: ["Next.js migration", "Routing optimization", "Redis caching", "Performance tuning"],
    stack: ["React", "Angular", "Next.js", "Redux", "Django", "Redis", "AWS"],
    palette: [
      { name: "Ink", hex: "#0B0B0B" },
      { name: "Bone", hex: "#EDE8E0" },
      { name: "Ash", hex: "#8A8580" },
    ],
  },
  {
    slug: "fitform-ai",
    index: "05",
    title: "Analytics & Reporting Platform",
    category: "Data Visualization",
    summary:
      "A responsive reporting platform with interactive drill-down charts, advanced filtering and real-time integrations.",
    tagline: "Turning large datasets into clear decisions.",
    idea:
      "Enabled business teams to explore larger datasets and uncover trends through reusable, self-service reporting components.",
    direction:
      "Used dense-but-readable dashboards, summary widgets and responsive chart layouts across desktop and smaller screens.",
    motion:
      "Charts animate from clear baselines and filters update views without losing context.",
    build:
      "Built custom Recharts and D3.js components backed by FastAPI and Django REST Framework APIs with webhook support.",
    focus: ["Data visualization", "Advanced filtering", "Drill-down reporting", "Real-time integrations"],
    stack: ["Next.js", "React", "Recharts", "D3.js", "FastAPI", "Django REST", "PostgreSQL"],
    palette: [
      { name: "Deep Teal", hex: "#0B1F22" },
      { name: "Mint", hex: "#7FF2D1" },
      { name: "Fog", hex: "#B9CFCB" },
    ],
  },
];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}

export function getNextProject(slug: string) {
  const i = projects.findIndex((p) => p.slug === slug);
  return projects[(i + 1) % projects.length];
}
