"use client";

import { useState } from "react";
import SectionWrapper, { FadeIn, SectionTitle } from "./SectionWrapper";

const axes = [
  {
    name: "UI/UX & Product Design",
    label: ["Product", "Design"],
    score: 9,
    evidence:
      "Strongest axis. Head of Digital Design at Sacombank (11/2022–07/2025), owning the Retail & SME web and app ecosystem at roughly 18,000 screens. Now designing Sale App, Premier and the GE Vernova Oscar Source-to-Pay flows at FPT.",
  },
  {
    name: "Research & Psychology",
    label: ["Research &", "Psychology"],
    score: 9,
    evidence:
      "PhD in Psychology, HCMUE (2025). The basis for behaviour-led product thinking, research design and mental-wellness products such as Emotico.",
  },
  {
    name: "Design Systems & Systems Thinking",
    label: ["Design", "Systems"],
    score: 8,
    evidence:
      "Builds and runs design systems at banking and enterprise scale: standardising components and tokens, and the handoff process for multi-vendor development teams.",
  },
  {
    name: "Leadership & Management",
    label: ["Leadership"],
    score: 8,
    evidence:
      "CEO & Chairman at Williens and Emotico. At Sacombank, led 6 in-house staff alongside 12+ partner staff (SmartOSC, FPT); makes decisions that combine data with context.",
  },
  {
    name: "Teaching & Mentoring",
    label: ["Teaching &", "Mentoring"],
    score: 8,
    evidence:
      "Lecturer at HCMUE (Psychology in Business Administration), supervising 4 K36 master's students. Teaches through cases and simulations rather than theory alone.",
  },
  {
    name: "Product & Business Strategy",
    label: ["Product", "Strategy"],
    score: 8,
    evidence:
      "Positions and runs an agency in demanding domains — e-commerce, finance and banking, healthcare, supply chain — with executive-level negotiation and partnership experience.",
  },
  {
    name: "Applied AI",
    label: ["Applied AI"],
    score: 8,
    evidence:
      "Applies AI across design and research work — bid analysis, scoring, document synthesis — with about two years of hands-on practice.",
  },
  {
    name: "Branding & Identity",
    label: ["Branding &", "Identity"],
    score: 8,
    evidence:
      "Brand Director at the Restaurant Association of Vietnam (AFBS, Vietnam Culinary Tourism Map); built the identity system and brand voice for Williens.",
  },
];

const average = axes.reduce((sum, a) => sum + a.score, 0) / axes.length;
const ranked = axes.map((a, i) => ({ ...a, i })).sort((a, b) => b.score - a.score);
const fmt = (v: number) => v.toFixed(1);

const CX = 300, CY = 270, R = 150;
const angle = (i: number) => -Math.PI / 2 + (i * 2 * Math.PI) / axes.length;
const polar = (i: number, r: number) => [CX + r * Math.cos(angle(i)), CY + r * Math.sin(angle(i))];
const polygon = (value: (i: number) => number) => axes.map((_, i) => polar(i, (R * value(i)) / 10).join(",")).join(" ");

export default function CapabilityRadar() {
  const [active, setActive] = useState(0);

  return (
    <SectionWrapper>
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <FadeIn>
          <SectionTitle className="max-w-xl">
            Capability <span className="text-gold">Radar</span>
          </SectionTitle>
          <p className="mt-4 max-w-xl leading-relaxed text-text-secondary">
            Eight axes on a 0–10 scale, synthesised from verified experience, degrees and the size of teams led. A self-assessment, not a standardised test.
          </p>
        </FadeIn>
        <FadeIn delay={0.08}>
          <div className="w-fit rounded-xl border border-line bg-surface px-6 py-5">
            <div className="font-heading text-5xl font-bold tabular-nums text-gold">
              {average.toFixed(2)}
              <span className="ml-1.5 text-lg font-normal text-text-muted">/ 10</span>
            </div>
            <p className="mt-1 text-text-muted">Average across {axes.length} axes</p>
          </div>
        </FadeIn>
      </div>

      <div className="mt-10 grid gap-6 md:mt-14 lg:grid-cols-[1.1fr_1fr] lg:gap-8">
        <FadeIn className="flex items-center rounded-xl border border-line bg-surface p-3 md:p-6">
          <svg
            viewBox="-45 -10 690 575"
            className="h-auto w-full text-[28px] sm:text-[17px]"
            role="img"
            aria-label={`Capability radar: ${axes.map((a) => `${a.name} ${fmt(a.score)}`).join(", ")}, out of 10.`}
          >
            {[2, 4, 6, 8, 10].map((v) => (
              <polygon key={v} points={polygon(() => v)} className={`fill-none ${v === 10 ? "stroke-line-strong" : "stroke-line"}`} />
            ))}
            {axes.map((_, i) => {
              const [x, y] = polar(i, R);
              return <line key={i} x1={CX} y1={CY} x2={x} y2={y} className={i === active ? "stroke-gold/60" : "stroke-line"} />;
            })}
            <polygon points={polygon((i) => axes[i].score)} className="fill-gold/15 stroke-gold" strokeWidth={2} strokeLinejoin="round" />

            {axes.map((a, i) => {
              const [px, py] = polar(i, (R * a.score) / 10);
              const [lx, ly] = polar(i, R + 30);
              const cos = Math.cos(angle(i)), sin = Math.sin(angle(i));
              const anchor = cos > 0.35 ? "start" : cos < -0.35 ? "end" : "middle";
              const lines = [...a.label, fmt(a.score)];
              // Offsets in em so line spacing follows the responsive font size.
              const firstDy = sin < -0.5 ? -(lines.length - 1) * 1.25 : sin > 0.5 ? 1 : 0.35 - ((lines.length - 1) * 1.25) / 2;
              const on = i === active;
              return (
                <g key={a.name} className="cursor-pointer" onClick={() => setActive(i)}>
                  <circle cx={px} cy={py} r={20} className="fill-transparent" />
                  <circle cx={px} cy={py} r={on ? 7 : 5} className={on ? "fill-bg stroke-gold" : "fill-gold"} strokeWidth={3} />
                  <text x={lx} y={ly} textAnchor={anchor}>
                    {lines.map((line, k) => (
                      <tspan
                        key={k}
                        x={lx}
                        dy={`${k ? 1.25 : firstDy}em`}
                        className={k === lines.length - 1 ? "fill-gold font-semibold" : on ? "fill-text-primary" : "fill-text-secondary"}
                      >
                        {line}
                      </tspan>
                    ))}
                  </text>
                </g>
              );
            })}
          </svg>
        </FadeIn>

        <FadeIn delay={0.08}>
          <ol className="flex flex-col gap-2">
            {ranked.map((a) => {
              const on = a.i === active;
              return (
                <li key={a.name}>
                  <button
                    type="button"
                    aria-expanded={on}
                    onClick={() => setActive(a.i)}
                    className={`w-full rounded-xl border px-4 py-3.5 text-left transition-colors md:px-5 ${on ? "border-gold/25 bg-surface-strong" : "border-line bg-surface hover:border-line-strong"}`}
                  >
                    <span className="flex items-baseline justify-between gap-4">
                      <span className="font-heading font-semibold text-text-primary">{a.name}</span>
                      <span className="font-semibold tabular-nums text-gold">{fmt(a.score)}</span>
                    </span>
                    <span className="mt-2.5 block h-1 rounded-full bg-line">
                      <span className="block h-full rounded-full bg-gold" style={{ width: `${a.score * 10}%` }} />
                    </span>
                    {on && <span className="mt-3 block leading-relaxed text-text-secondary">{a.evidence}</span>}
                  </button>
                </li>
              );
            })}
          </ol>
        </FadeIn>
      </div>

      <p className="mt-6 text-text-muted">
        Scale: 9 — expert, able to lead others · 8 — independently proficient · 7 — strong within familiar scope.
      </p>
    </SectionWrapper>
  );
}
