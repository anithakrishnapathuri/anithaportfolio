import type { JSX } from "react";
import type { ProjectSlug } from "@/lib/projects";
import { film } from "@/lib/site";

/**
 * Art-directed key visuals for each selected project, drawn as SVG so they are
 * crisp at any size, weigh almost nothing and can never be a broken image path.
 */
export function ProjectVisual({ slug, className }: { slug: ProjectSlug; className?: string }) {
  const Art = ART[slug];
  return (
    <svg
      viewBox="0 0 1600 1000"
      preserveAspectRatio="xMidYMid slice"
      className={className}
      role="img"
      aria-label={LABELS[slug]}
    >
      <Art />
    </svg>
  );
}

const LABELS: Record<ProjectSlug, string> = {
  aurelia: "Enterprise knowledge assistant dashboard with document retrieval.",
  nexora: "AI workflow dashboard with automation steps and structured responses.",
  veloce: "Resume matching interface with candidate and skill insights.",
  monochrome: "Legacy application modernization with server-rendered interface.",
  "fitform-ai": "Analytics dashboard with charts, filters and reporting panels.",
};

function Aurelia() {
  const arches = [0, 1, 2, 3, 4, 5];
  return (
    <>
      <defs>
        <linearGradient id="au-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2A2219" />
          <stop offset="0.62" stopColor="#6B5137" />
          <stop offset="1" stopColor="#E9C79A" />
        </linearGradient>
        <linearGradient id="au-stone" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#EFE6D8" />
          <stop offset="1" stopColor="#C8B9A3" />
        </linearGradient>
        <linearGradient id="au-glow" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#F6D9A8" />
          <stop offset="1" stopColor="#C9A46A" />
        </linearGradient>
      </defs>
      <rect width="1600" height="1000" fill="url(#au-sky)" />
      <circle cx="1180" cy="690" r="150" fill="#F6D9A8" opacity="0.35" />
      {/* Facade */}
      <rect x="230" y="230" width="1140" height="770" fill="url(#au-stone)" />
      {arches.map((i) => {
        const x = 290 + i * 180;
        return (
          <g key={i}>
            <path d={`M${x} 980 V430 a60 60 0 0 1 120 0 V980 Z`} fill="#2A2219" />
            <path d={`M${x + 12} 980 V436 a48 48 0 0 1 96 0 V980 Z`} fill="url(#au-glow)" opacity={i === 3 ? 0.95 : 0.55} />
            <line x1={x + 60} y1="388" x2={x + 60} y2="980" stroke="#2A2219" strokeWidth="2" opacity="0.5" />
          </g>
        );
      })}
      {[300, 330].map((y) => (
        <line key={y} x1="230" y1={y} x2="1370" y2={y} stroke="#2A2219" strokeWidth="2" opacity="0.35" />
      ))}
      <rect x="230" y="960" width="1140" height="40" fill="#2A2219" opacity="0.4" />
      {/* Monograph chrome */}
      <text x="80" y="110" fill="#F2E9DC" style={{ fontFamily: "var(--font-serif), serif" }} fontSize="56" letterSpacing="18">
        KNOWLEDGE AI
      </text>
      <text x="80" y="150" fill="#F2E9DC" opacity="0.6" style={{ fontFamily: "var(--font-mono), monospace" }} fontSize="18" letterSpacing="5">
        RAG ASSISTANT
      </text>
      <text x="1520" y="110" textAnchor="end" fill="#F2E9DC" opacity="0.6" style={{ fontFamily: "var(--font-mono), monospace" }} fontSize="18" letterSpacing="5">
        LEVEL 04 / 12
      </text>
    </>
  );
}

function Nexora() {
  const bars = [0.42, 0.68, 0.51, 0.83, 0.62, 0.92, 0.74];
  return (
    <>
      <defs>
        <linearGradient id="nx-line" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#8B7CFF" stopOpacity="0.2" />
          <stop offset="1" stopColor="#8B7CFF" />
        </linearGradient>
        <linearGradient id="nx-area" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8B7CFF" stopOpacity="0.35" />
          <stop offset="1" stopColor="#8B7CFF" stopOpacity="0" />
        </linearGradient>
        <radialGradient id="nx-orb" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#B4A9FF" />
          <stop offset="0.5" stopColor="#6E5CFF" stopOpacity="0.6" />
          <stop offset="1" stopColor="#6E5CFF" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="1600" height="1000" fill="#0E0F1A" />
      <circle cx="1350" cy="160" r="380" fill="url(#nx-orb)" opacity="0.35" />
      {/* App window */}
      <rect x="120" y="110" width="1360" height="800" rx="22" fill="#151729" stroke="#2A2D4A" />
      <rect x="120" y="110" width="240" height="800" rx="22" fill="#121424" />
      <circle cx="170" cy="170" r="14" fill="#8B7CFF" />
      <text x="196" y="178" fill="#C9CCE6" style={{ fontFamily: "var(--font-sans), sans-serif" }} fontSize="22" fontWeight="600">
        Workflow Agent
      </text>
      {[0, 1, 2, 3, 4].map((i) => (
        <rect key={i} x="160" y={240 + i * 54} width={i === 0 ? 160 : 130 - i * 8} height="14" rx="7" fill={i === 0 ? "#8B7CFF" : "#2A2D4A"} />
      ))}
      {/* KPI cards */}
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <rect x={400 + i * 270} y="150" width="250" height="130" rx="14" fill="#1B1E35" />
          <rect x={424 + i * 270} y="176" width="90" height="10" rx="5" fill="#3A3E63" />
          <rect x={424 + i * 270} y="210" width={110 + i * 20} height="34" rx="8" fill="#C9CCE6" opacity="0.9" />
        </g>
      ))}
      {/* Chart */}
      <rect x="400" y="310" width="790" height="360" rx="14" fill="#1B1E35" />
      {[380, 450, 520, 590].map((y) => (
        <line key={y} x1="430" y1={y} x2="1160" y2={y} stroke="#2A2D4A" />
      ))}
      <path d="M430 610 C520 590 560 520 640 530 S760 600 840 500 S980 420 1040 450 S1130 380 1160 360 V650 H430 Z" fill="url(#nx-area)" />
      <path d="M430 610 C520 590 560 520 640 530 S760 600 840 500 S980 420 1040 450 S1130 380 1160 360" fill="none" stroke="url(#nx-line)" strokeWidth="5" strokeLinecap="round" />
      <circle cx="1160" cy="360" r="9" fill="#8B7CFF" stroke="#E8E5FF" strokeWidth="3" />
      {/* Bars */}
      <rect x="400" y="700" width="790" height="180" rx="14" fill="#1B1E35" />
      {bars.map((h, i) => (
        <rect key={i} x={440 + i * 104} y={860 - h * 130} width="56" height={h * 130} rx="8" fill={i === 5 ? "#8B7CFF" : "#3A3E63"} />
      ))}
      {/* Assistant panel */}
      <rect x="1220" y="150" width="230" height="730" rx="14" fill="#1B1E35" />
      <circle cx="1260" cy="196" r="16" fill="url(#nx-orb)" />
      <rect x="1288" y="188" width="110" height="14" rx="7" fill="#C9CCE6" opacity="0.8" />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <rect key={i} x="1246" y={250 + i * 30} width={i === 5 ? 90 : 178 - (i % 2) * 30} height="12" rx="6" fill="#8B7CFF" opacity={0.65 - i * 0.07} />
      ))}
      <rect x="1240" y="806" width="190" height="52" rx="26" fill="#121424" stroke="#8B7CFF" strokeOpacity="0.6" />
      <rect x="1262" y="826" width="96" height="12" rx="6" fill="#3A3E63" />
    </>
  );
}

function Veloce() {
  return (
    <>
      <defs>
        <linearGradient id="ve-streak" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#FF4A1C" stopOpacity="0" />
          <stop offset="0.7" stopColor="#FF4A1C" />
          <stop offset="1" stopColor="#FFD2B8" />
        </linearGradient>
        <radialGradient id="ve-glow" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#FF4A1C" stopOpacity="0.55" />
          <stop offset="1" stopColor="#FF4A1C" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="1600" height="1000" fill="#0A0A0A" />
      <ellipse cx="1050" cy="640" rx="760" ry="260" fill="url(#ve-glow)" />
      {[
        [80, 560, 1250, 3],
        [260, 610, 1320, 7],
        [0, 660, 1500, 2],
        [380, 705, 1100, 4],
        [120, 760, 1360, 9],
        [540, 812, 960, 2],
        [200, 860, 1240, 5],
      ].map(([x, y, w, h], i) => (
        <rect key={i} x={x} y={y} width={w} height={h} rx={h / 2} fill="url(#ve-streak)" />
      ))}
      {/* Silhouette line of a grand tourer */}
      <path
        d="M330 700 C470 640 640 590 820 580 C960 572 1080 600 1180 650 C1260 660 1340 672 1390 700"
        fill="none"
        stroke="#D8D8D8"
        strokeWidth="3"
        opacity="0.8"
      />
      <text
        x="800"
        y="470"
        textAnchor="middle"
        fill="#F2F2F2"
        style={{ fontFamily: "var(--font-serif), serif" }}
        fontStyle="italic"
        fontSize="330"
        letterSpacing="-6"
        transform="skewX(-10)"
      >
        Resume Match
      </text>
      <text x="90" y="120" fill="#D8D8D8" opacity="0.6" style={{ fontFamily: "var(--font-mono), monospace" }} fontSize="18" letterSpacing="5">
        GT CONCEPT — SCENE 02 / IGNITION
      </text>
      {/* Tach */}
      <g transform="translate(1390 170)">
        <circle r="70" fill="none" stroke="#2A2A2A" strokeWidth="10" />
        <path d="M-49 49 A70 70 0 1 1 62 -32" fill="none" stroke="#FF4A1C" strokeWidth="10" strokeLinecap="round" />
        <text y="10" textAnchor="middle" fill="#F2F2F2" style={{ fontFamily: "var(--font-mono), monospace" }} fontSize="26">
          7.2
        </text>
      </g>
    </>
  );
}

function Monochrome() {
  return (
    <>
      <defs>
        {/* Plain greyscale only: the still is never distorted or re-lit. */}
        <filter id="mo-bw">
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <clipPath id="mo-frame">
          <rect x="610" y="90" width="520" height="820" />
        </clipPath>
      </defs>
      <rect width="1600" height="1000" fill="#EDE8E0" />
      {/* Editorial frame using a still from the background film */}
      <rect x="610" y="90" width="520" height="820" fill="#0B0B0B" />
      <image
        href={film.finalFrame}
        x="70"
        y="70"
        width="1600"
        height="900"
        preserveAspectRatio="xMidYMid meet"
        clipPath="url(#mo-frame)"
        filter="url(#mo-bw)"
      />
      <text x="90" y="250" fill="#0B0B0B" style={{ fontFamily: "var(--font-serif), serif" }} fontSize="150" letterSpacing="-3">
        Legacy
      </text>
      <text x="90" y="390" fill="#0B0B0B" style={{ fontFamily: "var(--font-serif), serif" }} fontStyle="italic" fontSize="150" letterSpacing="-3">
        Modernized
      </text>
      <text x="94" y="470" fill="#0B0B0B" opacity="0.6" style={{ fontFamily: "var(--font-mono), monospace" }} fontSize="18" letterSpacing="5">
        NEXT.JS / REDIS / REACT
      </text>
      <line x1="94" y1="860" x2="520" y2="860" stroke="#0B0B0B" strokeWidth="2" />
      <text x="94" y="900" fill="#0B0B0B" style={{ fontFamily: "var(--font-sans), sans-serif" }} fontSize="24">
        Application performance
      </text>
      <text x="520" y="900" textAnchor="end" fill="#0B0B0B" style={{ fontFamily: "var(--font-mono), monospace" }} fontSize="22">
        ADD +
      </text>
      {/* Thumbnails */}
      {[0, 1, 2].map((i) => (
        <rect key={i} x={1200 + i * 0} y={90 + i * 280} width="300" height="250" fill={i === 1 ? "#0B0B0B" : "#D9D2C7"} />
      ))}
      <text x="1350" y="518" textAnchor="middle" fill="#EDE8E0" style={{ fontFamily: "var(--font-serif), serif" }} fontStyle="italic" fontSize="64">
        Look 08
      </text>
      <text x="1210" y="130" fill="#0B0B0B" opacity="0.55" style={{ fontFamily: "var(--font-mono), monospace" }} fontSize="16" letterSpacing="4">
        01 / 24
      </text>
    </>
  );
}

function FitForm() {
  const rings = Array.from({ length: 11 }, (_, i) => i);
  return (
    <>
      <defs>
        <linearGradient id="ff-scan" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#7FF2D1" stopOpacity="0" />
          <stop offset="0.5" stopColor="#7FF2D1" stopOpacity="0.5" />
          <stop offset="1" stopColor="#7FF2D1" stopOpacity="0" />
        </linearGradient>
      </defs>
      <rect width="1600" height="1000" fill="#0B1F22" />
      {/* Grid */}
      {Array.from({ length: 16 }, (_, i) => (
        <line key={`v${i}`} x1={i * 100} y1="0" x2={i * 100} y2="1000" stroke="#7FF2D1" opacity="0.05" />
      ))}
      {Array.from({ length: 10 }, (_, i) => (
        <line key={`h${i}`} x1="0" y1={i * 100} x2="1600" y2={i * 100} stroke="#7FF2D1" opacity="0.05" />
      ))}
      {/* Contour stack (abstract torso cross-sections, no real body) */}
      <g transform="translate(640 500)">
        {rings.map((i) => {
          const y = -330 + i * 64;
          const rx = 150 + Math.sin((i / 10) * Math.PI) * 90 - (i === 3 ? 18 : 0);
          return (
            <ellipse key={i} cx="0" cy={y} rx={rx} ry={rx * 0.22} fill="none" stroke="#7FF2D1" strokeWidth={i === 4 ? 3 : 1.4} opacity={i === 4 ? 1 : 0.45} />
          );
        })}
        <line x1="0" y1="-380" x2="0" y2="380" stroke="#7FF2D1" opacity="0.25" strokeDasharray="6 10" />
        {/* Measurement callout */}
        <line x1="236" y1="-74" x2="420" y2="-74" stroke="#7FF2D1" strokeWidth="2" />
        <circle cx="236" cy="-74" r="6" fill="#7FF2D1" />
      </g>
      <rect x="0" y="380" width="1600" height="120" fill="url(#ff-scan)" opacity="0.6" />
      {/* Panels */}
      <rect x="1080" y="300" width="400" height="250" rx="16" fill="#0F2A2E" stroke="#1E4A4F" />
      <text x="1110" y="350" fill="#B9CFCB" style={{ fontFamily: "var(--font-mono), monospace" }} fontSize="18" letterSpacing="4">
        CHEST · EST.
      </text>
      <text x="1110" y="440" fill="#EFFFFA" style={{ fontFamily: "var(--font-sans), sans-serif" }} fontSize="76" fontWeight="300">
        96.4<tspan fontSize="34" fill="#7FF2D1"> cm</tspan>
      </text>
      <rect x="1110" y="480" width="340" height="8" rx="4" fill="#1E4A4F" />
      <rect x="1190" y="480" width="150" height="8" rx="4" fill="#7FF2D1" />
      <text x="1110" y="525" fill="#B9CFCB" opacity="0.7" style={{ fontFamily: "var(--font-mono), monospace" }} fontSize="15" letterSpacing="3">
        RANGE ±1.2 · ON-DEVICE
      </text>
      <rect x="1080" y="580" width="400" height="160" rx="16" fill="#0F2A2E" stroke="#1E4A4F" />
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <text x="1110" y={630 + i * 40} fill="#B9CFCB" style={{ fontFamily: "var(--font-mono), monospace" }} fontSize="16" letterSpacing="3">
            {["WAIST", "HIP", "INSEAM"][i]}
          </text>
          <rect x="1260" y={620 + i * 40} width={[150, 190, 120][i]} height="8" rx="4" fill="#7FF2D1" opacity={0.85 - i * 0.2} />
        </g>
      ))}
      <text x="90" y="120" fill="#7FF2D1" style={{ fontFamily: "var(--font-mono), monospace" }} fontSize="18" letterSpacing="5">
        ANALYTICS — REPORTS / 03
      </text>
      <text x="90" y="160" fill="#B9CFCB" opacity="0.6" style={{ fontFamily: "var(--font-mono), monospace" }} fontSize="16" letterSpacing="4">
        CONCEPT INTERFACE · SAMPLE VALUES
      </text>
    </>
  );
}

const ART: Record<ProjectSlug, () => JSX.Element> = {
  aurelia: Aurelia,
  nexora: Nexora,
  veloce: Veloce,
  monochrome: Monochrome,
  "fitform-ai": FitForm,
};
