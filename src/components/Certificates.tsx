"use client";

import { useState } from "react";
import Image from "next/image";
import { Award, BookOpen, Clock3, Download } from "lucide-react";
import certificates from "@/data/certificates.json";
import SectionWrapper, { FadeIn, SectionTitle } from "./SectionWrapper";

const categories = [
  { id: "all", label: "All certificates" },
  { id: "ai", label: "AI" },
  { id: "uiux", label: "UI/UX" },
  { id: "webapp", label: "Web / App" },
  { id: "cxax", label: "CX / AX" },
] as const;

type Category = (typeof categories)[number]["id"];
const initialCount = 6;
const coreMinutes = certificates
  .filter((certificate) => certificate.category !== "cxax")
  .reduce((sum, certificate) => sum + certificate.durationMinutes, 0);

function durationLabel(minutes: number) {
  const hours = Math.floor(minutes / 60);
  const rest = minutes % 60;
  return [hours ? `${hours}h` : "", rest ? `${rest}m` : ""].filter(Boolean).join(" ");
}

export default function Certificates() {
  const [category, setCategory] = useState<Category>("all");
  const [expanded, setExpanded] = useState(false);
  const filtered = certificates.filter((certificate) => category === "all" || certificate.category === category);
  const visible = expanded ? filtered : filtered.slice(0, initialCount);

  return (
    <SectionWrapper>
      <FadeIn>
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <span className="mb-4 block font-mono text-[13px] uppercase tracking-[0.12em] text-gold">Continuous learning</span>
            <SectionTitle><span className="text-gold">Learning</span> That Informs the Work</SectionTitle>
            <p className="mt-6 max-w-2xl leading-[1.85] text-text-secondary">
              LinkedIn Learning course completion certificates across AI, user experience, and web applications, with complementary study in customer and agent experience.
            </p>
          </div>
          <a
            href="/certificates/linkedin/ai-uiux-webapp-25-certificates.pdf"
            download
            className="inline-flex min-h-12 shrink-0 items-center justify-center gap-3 self-start rounded-full border border-gold/25 bg-gold/[0.07] px-6 py-3 text-[14px] text-gold transition-colors hover:bg-gold/15 lg:self-auto"
          >
            <Download size={17} aria-hidden="true" /> 25-course collection · PDF
          </a>
        </div>
      </FadeIn>

      <FadeIn delay={0.08}>
        <div className="mt-10 grid grid-cols-3 divide-x divide-line border-y border-line py-7 md:mt-14">
          {[
            { value: String(certificates.length), label: "Course certificates", icon: Award },
            { value: "04", label: "Learning categories", icon: BookOpen },
            { value: durationLabel(coreMinutes), label: "Across 25 core courses", icon: Clock3 },
          ].map(({ value, label, icon: Icon }) => (
            <div key={label} className="px-3 first:pl-0 md:px-8">
              <Icon size={20} className="mb-4 text-gold" aria-hidden="true" />
              <div className="font-heading text-[clamp(1.25rem,3.3vw,2.5rem)] font-bold tracking-tight text-text-primary">{value}</div>
              <div className="mt-2 text-[14px] leading-relaxed text-text-secondary">{label}</div>
            </div>
          ))}
        </div>
        <p className="mt-5 text-[14px] leading-relaxed text-text-secondary">
          Issued to Hoang Nguyen Le Bao (Nguyễn Lê Bảo Hoàng). 25 core certificates and 2 complementary CX/AX certificates; each course is counted once.
        </p>
      </FadeIn>

      <div role="group" aria-label="Filter certificates by category" className="mt-8 flex flex-wrap gap-2 md:mt-10">
        {categories.map(({ id, label }) => {
          const count = id === "all" ? certificates.length : certificates.filter((certificate) => certificate.category === id).length;
          return (
            <button
              key={id}
              type="button"
              aria-pressed={category === id}
              aria-controls="certificate-list"
              onClick={() => { setCategory(id); setExpanded(false); }}
              className={`inline-flex min-h-11 items-center gap-2 rounded-full border px-4 py-2.5 text-[14px] transition-colors ${category === id ? "border-gold bg-gold text-bg" : "border-line bg-surface text-text-secondary hover:border-gold/30 hover:text-text-primary"}`}
            >
              {label}<span className="text-[13px] opacity-80">{count}</span>
            </button>
          );
        })}
      </div>

      <p role="status" aria-live="polite" aria-atomic="true" className="mt-6 text-[14px] text-text-secondary">
        Showing {visible.length} of {filtered.length} {category === "all" ? "certificates" : `${categories.find((item) => item.id === category)?.label} certificates`}.
      </p>

      <ul id="certificate-list" className="mt-5 grid gap-4 sm:grid-cols-2 md:gap-5 lg:grid-cols-3">
        {visible.map((certificate) => (
          <li key={certificate.id} className="min-w-0">
            <a
              href={certificate.pdf}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex h-full flex-col overflow-hidden rounded-xl border border-line bg-surface transition-colors hover:border-gold/30"
            >
              <Image
                src={certificate.image}
                alt={`LinkedIn Learning certificate awarded to Hoang Nguyen Le Bao for ${certificate.title}`}
                width={certificate.imageWidth}
                height={certificate.imageHeight}
                sizes="(min-width: 1360px) 390px, (min-width: 1024px) 31vw, (min-width: 640px) 46vw, 100vw"
                className="h-auto w-full"
              />
              <h3 className="p-5 font-heading text-[18px] font-semibold leading-[1.4] tracking-tight text-text-primary transition-colors group-hover:text-gold md:p-6 md:text-[20px] lg:text-[18px]">{certificate.title}</h3>
              <span className="sr-only">Open certificate PDF in a new tab</span>
            </a>
          </li>
        ))}
      </ul>
      {filtered.length > initialCount && (
        <div className="mt-8 flex justify-center">
          <button
            type="button"
            aria-expanded={expanded}
            aria-controls="certificate-list"
            onClick={() => setExpanded(!expanded)}
            className="min-h-12 rounded-full border border-gold/25 px-7 py-3 text-[14px] text-gold transition-colors hover:bg-gold/[0.07]"
          >
            {expanded ? "Show fewer certificates" : `Show all ${filtered.length} certificates`}
          </button>
        </div>
      )}
    </SectionWrapper>
  );
}
