import Image from "next/image";
import type { CSSProperties } from "react";
import styles from "./case-study.module.css";

const systems = {
  myhealth360: { accent: "#7A48A8", sourceFont: "Work Sans", purpose: "A calm healthcare interface: a blue-to-green header, violet for the main action, soft cards and large choices.", colors: [["Action", "#7A48A8"], ["Header blue", "#0D668A"], ["Header green", "#2A8565"], ["Link", "#0B6A8F"], ["Surface", "#F3F7F8"], ["Text", "#1F2A30"]], componentTitle: "Person switch", componentCopy: "A two-option switch keeps it clear whose records and bookings are on screen.", width: 355, height: 44, screen: "/assets/projects/myhealth360/redesign/tele-triage.webp", screenWidth: 375, screenHeight: 812 },
  oscar: { accent: "#005E60", sourceFont: "Inter", purpose: "An enterprise language for dense sourcing work: a teal header and sidebar, quiet tables, and one primary action per screen.", colors: [["Primary", "#005E60"], ["Deep teal", "#003F41"], ["Highlight", "#12875A"], ["Tint", "#E0F3F3"], ["Error", "#D92D20"], ["Text", "#101828"]], componentTitle: "Form anatomy", componentCopy: "Label, required indicator and field container keep a consistent rhythm through a complex RFQ.", width: 836, height: 71, screen: "/assets/projects/oscar/redesign/bid-analysis.webp", screenWidth: 1440, screenHeight: 900 },
  athena: { accent: "#0B5F7A", sourceFont: "Inter", purpose: "A shared language for sourcing and field operations, with compact controls, resource feedback and clear status.", colors: [["Primary", "#005E60"], ["Navy", "#022C3D"], ["Blue teal", "#0B5F7A"], ["Success", "#067647"], ["Warning", "#B54708"], ["Error", "#D92D20"]], componentTitle: "Conflict warning", componentCopy: "The warning names the affected appointments and offers the next available resource.", width: 836, height: 108, screen: "/assets/projects/athena/redesign/conflict.webp", screenWidth: 1440, screenHeight: 900 },
};

export default function CaseStudySystem({ slug }: { slug: keyof typeof systems }) {
  const system = systems[slug];
  const action = { athena: [204, 44], oscar: [168, 44], myhealth360: [355, 48] }[slug];
  return <div className={styles.systemSection}>
    <p className={styles.eyebrow}>03 · Design system</p><h2>Visual foundations & reusable patterns</h2><p className={styles.systemIntro}>{system.purpose}</p>
    <div className={styles.systemBoard} style={{ "--system-accent": system.accent } as CSSProperties}>
      <div className={styles.systemTop}><span>Interface foundations</span><span>{slug === "myhealth360" ? "MyHealth360" : slug === "oscar" ? "Oscar" : "Athena"}</span></div>
      <div className={styles.systemGrid}>
        <section className={styles.typeSpecimen} aria-label="Portfolio typography"><h3>Typography</h3><div className={styles.largeAa}>Aa<span>Aa</span></div><h4>Williens Creative</h4><p>Primary · Headings & display</p><div className={styles.bodySample}>Design that brings clarity.</div><h4>Williens Space</h4><p>Body · Labels & supporting text</p><small>Portfolio typography. Interface screens use {system.sourceFont}.</small></section>
        <section className={styles.colorSpecimen} aria-label="Interface color palette"><h3>Color palette</h3><p>Core colors of the redesigned interface.</p><div className={styles.systemColors}>{system.colors.map(([label, color]) => <div key={label}><div className={styles.systemColor} style={{ background: color }} /><strong>{label}</strong><code>{color}</code></div>)}</div></section>
        <section className={styles.componentSpecimen} aria-label="Redesigned components"><div><h3>Components</h3><span className={styles.sourcePill}>Redesign UI</span></div><p>{system.componentCopy}</p><div className={styles.componentStage}><div className={styles.componentSample}><h4>Primary action</h4><Image src={`/assets/projects/${slug}/redesign/primary-action.webp`} alt="Primary action button from the redesign" width={action[0]} height={action[1]} unoptimized /></div><div className={styles.componentSample}><h4>{system.componentTitle}</h4><Image src={`/assets/projects/${slug}/redesign/component.webp`} alt={`${system.componentTitle} from the redesign`} width={system.width} height={system.height} unoptimized /></div></div></section>
        <section className={styles.patternSpecimen} aria-label="Components in context"><h3>Patterns in context</h3><p>{slug === "myhealth360" ? "Progressive disclosure makes suitability and preparation visible before payment." : slug === "athena" ? "Resource feedback appears within the appointment flow, before saving." : "Aligned rows and clear grouping support comparing supplier responses."}</p><a href={system.screen} target="_blank" rel="noopener noreferrer" aria-label="Open the interface pattern at full size"><Image src={system.screen} alt="Redesigned interface showing reusable patterns in context" width={system.screenWidth} height={system.screenHeight} unoptimized /></a></section>
      </div>
    </div>
  </div>;
}
