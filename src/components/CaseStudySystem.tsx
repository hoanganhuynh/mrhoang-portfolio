import Image from "next/image";
import type { CSSProperties } from "react";
import styles from "./case-study.module.css";

const systems = {
  myhealth360: { accent: "#107DA3", sourceFont: "Work Sans", purpose: "A calm healthcare interface with clear service choices and a readable hierarchy for appointments, records and follow-up.", colors: [["Primary", "#107DA3"], ["Sky", "#52B8E8"], ["Care", "#7ABF99"], ["Accent", "#A77BCA"], ["Surface", "#F5F5F1"], ["Text", "#272A2C"]], component: "/assets/projects/myhealth360/clinic-field-anonymized.png", width: 554, height: 77, componentTitle: "Clinic selection", componentCopy: "A labelled dropdown keeps the selected clinic explicit before the member continues.", screen: "/assets/projects/myhealth360/teleconsult-anonymized.jpg", screenWidth: 375, screenHeight: 812 },
  oscar: { accent: "#004E50", sourceFont: "Inter", purpose: "A restrained enterprise language that gives dense sourcing information structure, with consistent actions, fields and status cues.", colors: [["Primary", "#004E50"], ["Action", "#005E60"], ["Tint", "#E0F3F3"], ["Warning", "#F79009"], ["Error", "#D92D20"], ["Text", "#414651"]], component: "/assets/projects/oscar/input-field.png", width: 443, height: 70, componentTitle: "Form anatomy", componentCopy: "Label, required indicator and field container establish a consistent rhythm through a complex RFQ.", screen: "/assets/projects/oscar/bid-comparison.png", screenWidth: 1415, screenHeight: 490 },
  athena: { accent: "#005E60", sourceFont: "Inter", purpose: "A shared visual language for sourcing and field operations, with compact controls, resource feedback and clear actions.", colors: [["Primary", "#005E60"], ["Deep teal", "#003F41"], ["Success", "#12B76A"], ["Warning", "#F97316"], ["Error", "#D92D20"], ["Surface", "#FAFAFA"]], component: "/assets/projects/athena/resource-state.png", width: 214, height: 28, componentTitle: "Impact feedback", componentCopy: "A compact badge quantifies appointment impact within the resource conflict warning.", screen: "/assets/projects/athena/scheduling-conflict-anonymized.png", screenWidth: 1439, screenHeight: 1000 },
};

export default function CaseStudySystem({ slug }: { slug: keyof typeof systems }) {
  const system = systems[slug];
  const action = { athena: [228, 40], oscar: [158, 40], myhealth360: [245, 38] }[slug];
  return <div className={styles.systemSection}>
    <p className={styles.eyebrow}>03 · Design system</p><h2>Visual foundations & reusable patterns</h2><p className={styles.systemIntro}>{system.purpose}</p>
    <div className={styles.systemBoard} style={{ "--system-accent": system.accent } as CSSProperties}>
      <div className={styles.systemTop}><span>Interface foundations</span><span>{slug === "myhealth360" ? "MyHealth360" : slug === "oscar" ? "Oscar" : "Athena"}</span></div>
      <div className={styles.systemGrid}>
        <section className={styles.typeSpecimen} aria-label="Portfolio typography"><h3>Typography</h3><div className={styles.largeAa}>Aa<span>Aa</span></div><h4>Williens Creative</h4><p>Primary · Headings & display</p><div className={styles.bodySample}>Design that brings clarity.</div><h4>Williens Space</h4><p>Body · Labels & supporting text</p><small>Portfolio typography. Original UI exports retain {system.sourceFont}.</small></section>
        <section className={styles.colorSpecimen} aria-label="Interface color palette"><h3>Color palette</h3><p>Core colors sampled from the original interface.</p><div className={styles.systemColors}>{system.colors.map(([label, color]) => <div key={label}><div className={styles.systemColor} style={{ background: color }} /><strong>{label}</strong><code>{color}</code></div>)}</div></section>
        <section className={styles.componentSpecimen} aria-label="Original Figma components"><div><h3>Components</h3><span className={styles.sourcePill}>Original Figma UI</span></div><p>{system.componentCopy}</p><div className={styles.componentStage}><div className={styles.componentSample}><h4>Primary action</h4><Image src={`/assets/projects/${slug}/primary-action.png`} alt="Primary action button from the original Figma design" width={action[0]} height={action[1]} unoptimized /></div><div className={styles.componentSample}><h4>{system.componentTitle}</h4><Image src={system.component} alt={`${system.componentTitle} from the original Figma design`} width={system.width} height={system.height} unoptimized /></div></div></section>
        <section className={styles.patternSpecimen} aria-label="Components in context"><h3>Patterns in context</h3><p>{slug === "myhealth360" ? "Progressive disclosure makes suitability and preparation visible before payment." : slug === "athena" ? "Resource feedback appears within the appointment flow, before saving." : "Aligned rows and clear grouping support comparing supplier responses."}</p><a href={system.screen} target="_blank" rel="noopener noreferrer" aria-label="Open the original interface pattern at full size"><Image src={system.screen} alt="Original interface showing reusable patterns in context" width={system.screenWidth} height={system.screenHeight} unoptimized /></a></section>
      </div>
    </div>
  </div>;
}
