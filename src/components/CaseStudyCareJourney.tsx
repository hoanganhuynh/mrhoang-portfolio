import styles from "./case-study.module.css";

// Rebuilt from the My Health Mobile App working notes. Partner branding, system names and
// internal references are deliberately left out; only the journey logic is shown.

type Actor = "resident" | "doctor" | "decision";
type Step = { actor: Actor; text: string; isNew?: boolean };

const journey = [
  {
    phase: "Enrolment",
    goal: "Receive an invite and choose a family doctor",
    resident: ["Enrol, with assistance if needed"],
    app: [],
  },
  {
    phase: "Pre-consultation",
    goal: "Get a health recommendation with targeted actions",
    resident: ["Receive recommended actions", "Review health info and instructions", "Schedule the first appointment"],
    app: ["Health questionnaires", "BMI and smoking status", "Screening, subsidy and vaccination eligibility", "Recommended articles", "Enrolled clinic details"],
  },
  {
    phase: "Consultation",
    goal: "Co-create the health plan with the doctor",
    resident: ["Consult the doctor to co-plan"],
    app: ["Screening and immunisation records", "Condition tags and goals (HbA1c, LDL-C, blood pressure, weight)", "Actions: screening, vaccination, exercise, diet, smoking cessation", "One thing to work on, next check-in date"],
  },
  {
    phase: "Post-consultation",
    goal: "Follow the action plan and track progress",
    resident: ["Review the health-plan summary", "Follow through on the plan"],
    app: ["Book vaccinations", "Exercise guides and programmes", "Diet advisory", "Quit-smoking sign-up", "Book the next check-in"],
  },
  {
    phase: "Regular check-ins",
    goal: "Check in with the doctor regularly",
    resident: ["Return for check-ins; the cycle repeats"],
    app: [],
  },
];

const phases = ["Pre-consultation", "Consultation", "Post-consultation", "Next check-in"];

const workflows: { title: string; summary: string; columns: Step[][] }[] = [
  {
    title: "Vaccination",
    summary: "Due vaccinations become a booking prompt, a plan action and, once given, an updated record the resident can see.",
    columns: [
      [{ actor: "resident", text: "Sees a due vaccination and is prompted to book a first health-plan consult", isNew: true }],
      [
        { actor: "doctor", text: "Reviews the resident's vaccination history" },
        { actor: "doctor", text: "Gives recommended vaccines during the visit, if in stock" },
        { actor: "doctor", text: "Adds recommended vaccinations to the health plan for a future visit", isNew: true },
        { actor: "decision", text: "Follow-up appointment issued? Yes: the doctor schedules it. No: the resident books it in the app." },
      ],
      [
        { actor: "resident", text: "Views recommended vaccinations", isNew: true },
        { actor: "resident", text: "Books a vaccination appointment if none was issued", isNew: true },
        { actor: "resident", text: "Gets an SMS reminder and attends as scheduled" },
        { actor: "doctor", text: "Submits the administered vaccines to the national immunisation registry" },
        { actor: "resident", text: "Sees the health plan updated with vaccination records", isNew: true },
      ],
      [{ actor: "doctor", text: "Reviews the health plan and updates vaccination recommendations" }],
    ],
  },
  {
    title: "Lifestyle prescription",
    summary: "Clinical goals turn into exercise and diet actions that connect to programmes the resident can join and track.",
    columns: [
      [
        { actor: "resident", text: "Answers the onboarding questionnaire" },
        { actor: "resident", text: "Views recommended lifestyle articles" },
        { actor: "resident", text: "Goes to the activity app to join lifestyle programmes" },
      ],
      [
        { actor: "doctor", text: "Assesses the resident's health condition" },
        { actor: "doctor", text: "Sets health goals: BMI, HbA1c, LDL-C and/or blood pressure", isNew: true },
        { actor: "doctor", text: "Prescribes lifestyle actions for exercise and diet", isNew: true },
      ],
      [
        { actor: "resident", text: "Views recommended exercise and diet actions", isNew: true },
        { actor: "resident", text: "Uses tools and resources to take the next step", isNew: true },
        { actor: "resident", text: "Joins programmes, logs meals and tracks progress on the activity dashboard" },
      ],
      [
        { actor: "resident", text: "Shares lifestyle progress with the doctor" },
        { actor: "doctor", text: "Updates the health plan based on that progress" },
      ],
    ],
  },
  {
    title: "Smoking cessation",
    summary: "Screening questions route smokers who want to quit either to self-help or to a referred cessation programme.",
    columns: [
      [
        { actor: "resident", text: "Answers the onboarding questionnaire" },
        { actor: "decision", text: "Is the resident a smoker? If yes, a follow-up health questionnaire" },
        { actor: "decision", text: "Intends to quit? If yes:" },
        { actor: "resident", text: "Receives a recommended action to sign up for a quit programme", isNew: true },
      ],
      [
        { actor: "decision", text: "Can the resident self-help? Yes: the doctor advises a quit programme. No: the doctor refers them to a cessation programme." },
        { actor: "doctor", text: "Creates a health plan with cessation goals and programmes", isNew: true },
      ],
      [
        { actor: "resident", text: "Self-help: opens the quit-programme sign-up link", isNew: true },
        { actor: "resident", text: "Signs up and follows through with SMS support" },
        { actor: "resident", text: "Referred: views cessation programmes and is contacted to enrol", isNew: true },
        { actor: "resident", text: "Views quit progress in the app", isNew: true },
      ],
      [
        { actor: "doctor", text: "Views progress and smoking status from programme data" },
        { actor: "doctor", text: "Discusses progress and revises the health plan" },
      ],
    ],
  },
];

const actorLabel: Record<Actor, string> = { resident: "Resident", doctor: "Doctor", decision: "Decision" };

export default function CaseStudyCareJourney() {
  return (
    <>
      <h3>Service journey: the resident health plan</h3>
      <p>The health plan runs as a cycle across five phases. Each phase pairs what the resident does with what the app has to provide at that moment.</p>
      <figure className={styles.careBoard} aria-label="Resident health-plan service journey">
        <ol className={styles.journeyGrid}>
          {journey.map((col, i) => (
            <li key={col.phase} className={styles.journeyCol}>
              <span className={styles.journeyPhase}>{String(i + 1).padStart(2, "0")} · {col.phase}</span>
              <h4>{col.goal}</h4>
              <span className={styles.careLabel}>Resident</span>
              <ul>{col.resident.map((r) => <li key={r} className={styles.careResident}>{r}</li>)}</ul>
              {col.app.length > 0 && (
                <>
                  <span className={styles.careLabel}>{col.phase === "Consultation" ? "Doctor records" : "In the app"}</span>
                  <ul className={styles.careApp}>{col.app.map((a) => <li key={a}>{a}</li>)}</ul>
                </>
              )}
            </li>
          ))}
        </ol>
      </figure>

      <h3>Care-programme workflows</h3>
      <p>Three programmes run through the same four phases. Marked steps are new in this design; the rest existed in the clinic workflow.</p>
      <div className={styles.careLegend} aria-hidden="true">
        <span><i className={styles.legendResident} />Resident</span>
        <span><i className={styles.legendDoctor} />Doctor</span>
        <span><i className={styles.legendDecisionCare} />Decision</span>
        <span><b className={styles.newBadge}>New</b>Introduced by this design</span>
      </div>
      {workflows.map((wf, i) => (
        <details key={wf.title} name="care-workflow" open={i === 0} className={styles.careBoard}>
          <summary><span>{wf.title}</span><small>{wf.summary}</small></summary>
          <div className={styles.careGrid}>
            {wf.columns.map((steps, c) => (
              <section key={phases[c]} aria-label={phases[c]}>
                <h4 className={styles.journeyPhase}>{phases[c]}</h4>
                <ol>
                  {steps.map((s) => (
                    <li key={s.text} className={styles[`care_${s.actor}`]}>
                      <span className={styles.srOnly}>{actorLabel[s.actor]}: </span>
                      {s.text}
                      {s.isNew && <b className={styles.newBadge}>New</b>}
                    </li>
                  ))}
                </ol>
              </section>
            ))}
          </div>
        </details>
      ))}
    </>
  );
}
