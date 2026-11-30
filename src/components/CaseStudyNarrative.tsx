import { createElement, type CSSProperties, type ReactNode } from "react";
import styles from "./case-study.module.css";
import CaseStudyFlow from "./CaseStudyFlow";
import CaseStudyEmpathy, { type EmpathyQuadrant } from "./CaseStudyEmpathy";
import CaseStudyCareJourney from "./CaseStudyCareJourney";

export type NarrativeNode = string | {
  tag: string;
  attrs?: Record<string, string | number>;
  style?: CSSProperties;
  color?: string;
  label?: string;
  description?: string;
  steps?: { title: string; description: string }[];
  flowKey?: string;
  quadrants?: EmpathyQuadrant[];
  children: NarrativeNode[];
};

const allowedTags = new Set(["div", "p", "h2", "h3", "h4", "h5", "strong", "b", "em", "i", "span", "small", "ul", "ol", "li", "table", "thead", "tbody", "tr", "th", "td", "br", "hr", "a"]);

function renderNode(node: NarrativeNode, key: number): ReactNode {
  if (typeof node === "string") return node;
  if (node.tag === "flowchart") return <CaseStudyFlow flowKey={node.flowKey!} key={key} />;
  if (node.tag === "empathy-map") return <CaseStudyEmpathy label={node.label!} quadrants={node.quadrants!} key={key} />;
  if (node.tag === "care-journey") return <CaseStudyCareJourney key={key} />;
  if (node.tag === "palette") return <div className={styles.paletteGrid} key={key}>{node.children.map(renderNode)}</div>;
  if (node.tag === "color-swatch") {
    const colors = node.color?.match(/#[a-fA-F0-9]{3,8}\b/g) ?? [];
    const label = node.label?.replace(/#[a-fA-F0-9]{3,8}\b/g, "").replace(/^[\s—–-]+|[\s—–-]+$/g, "");
    return <figure className={styles.colorCard} key={key}><div className={styles.colorBlock} style={{background: node.color}} /><figcaption><h4>{label}</h4><code>{colors.join(" / ")}</code><p>{node.description}</p></figcaption></figure>;
  }
  if (node.tag === "workflow") return <ol className={styles.workflow} key={key}>{node.steps?.map((step, i) => <li key={`${i}-${step.title}`}><span className={styles.stepNumber}>{String(i + 1).padStart(2, "0")}</span><div><h4 className={styles.stepTitle}>{step.title}</h4>{step.description && <p className={styles.stepDescription}>{step.description}</p>}</div></li>)}</ol>;
  if (!allowedTags.has(node.tag)) return null;
  const element = createElement(node.tag, { ...node.attrs, style: node.style, key },
    ...node.children.map((child, index) => renderNode(child, index)));
  if (node.tag === "table") {
    return <div className={styles.tableScroll} role="region" aria-label="Case study detail table" tabIndex={0} key={key}>{element}</div>;
  }
  return element;
}

export default function CaseStudyNarrative({ body }: { body: NarrativeNode[] }) {
  return <div className={styles.content}>{body.map(renderNode)}</div>;
}
