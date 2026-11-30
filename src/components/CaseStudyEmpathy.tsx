import { UserRound } from "lucide-react";
import styles from "./case-study.module.css";

export type EmpathyQuadrant = { label: string; notes: string[] };

export default function CaseStudyEmpathy({ label, quadrants }: { label: string; quadrants: EmpathyQuadrant[] }) {
  return <figure className={styles.empathyBoard} aria-label={`Empathy map for ${label}`}>
    <figcaption className={styles.empathyCaption}><strong>Empathy map</strong><span>Working persona · {label}</span></figcaption>
    <div className={styles.empathyCanvas}>
      {quadrants.map(quadrant => <section className={`${styles.empathyQuadrant} ${styles[`empathy${quadrant.label}`]}`} key={quadrant.label} aria-label={quadrant.label}>
        <h4>{quadrant.label}</h4><ul>{quadrant.notes.map(note => <li key={note}>{note.replace(/^[“”]|[“”]$/g, "")}</li>)}</ul>
      </section>)}
      <div className={styles.personaCenter}><UserRound size={25} aria-hidden="true" /><strong>{label}</strong></div>
    </div>
    <p className={styles.empathyFootnote}>Synthesized from the documented workflow to make user needs and design priorities explicit.</p>
  </figure>;
}
