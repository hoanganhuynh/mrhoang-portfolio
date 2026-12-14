import styles from "./case-study.module.css";

type Node = { id: string; label: string[]; kind: "terminal" | "action" | "decision"; x: number; y: number };
type Edge = { from: string; to: string; label?: string; points?: [number, number][] };
type Flow = { title: string; description: string; nodes: Node[]; edges: Edge[]; height: number };
const n = (id: string, label: string, kind: Node["kind"], x: number, y: number): Node => ({ id, label: label.split("|"), kind, x, y });
const e = (from: string, to: string, label?: string, points?: [number, number][]): Edge => ({ from, to, label, points });

const flows: Record<string, Flow> = {
  "my-health-app-care": {
    title: "From care intent to the right next step",
    description: "Triage comes before payment. Members who need an in-person visit return to the booking path.",
    height: 570,
    nodes: [n("start", "Home", "terminal", 130, 75), n("choose", "Choose|TeleConsult", "action", 430, 75), n("triage", "Complete triage", "action", 730, 75), n("suitable", "Suitable for|remote care?", "decision", 730, 250), n("service", "Choose service|& medications", "action", 430, 250), n("pay", "Payment &|waiting room", "action", 130, 250), n("consult", "Video consult", "action", 130, 440), n("end", "History &|follow-up plan", "terminal", 430, 440), n("clinic", "Book GP /|Specialist visit", "action", 730, 440)],
    edges: [e("start", "choose"), e("choose", "triage"), e("triage", "suitable"), e("suitable", "service", "Yes"), e("service", "pay"), e("pay", "consult"), e("consult", "end"), e("suitable", "clinic", "No"), e("clinic", "end", "After visit")],
  },
  "assure-claim": {
    title: "A claim, from receipt to HR",
    description: "The member confirms what was read from the receipt; a missing document is asked for on the claim itself.",
    height: 500,
    nodes: [n("start", "Choose|claim type", "terminal", 130, 75), n("scan", "Scan or upload|receipt", "action", 430, 75), n("apply", "Check & apply|details", "action", 730, 75), n("submit", "Submit claim", "action", 730, 245), n("complete", "Documents|complete?", "decision", 430, 245), n("missing", "Member adds|document", "action", 130, 245), n("endorse", "HR reviews|& endorses", "action", 430, 415), n("end", "Status shows|in the app", "terminal", 730, 415)],
    edges: [e("start", "scan"), e("scan", "apply"), e("apply", "submit"), e("submit", "complete"), e("complete", "missing", "No"), e("missing", "complete", undefined, [[130, 160], [430, 160]]), e("complete", "endorse", "Yes"), e("endorse", "end")],
  },
  "aircraft-parts-dispatch": {
    title: "Appointment creation & scheduling",
    description: "Resolve scheduling conflicts at resource selection, before the appointment is created.",
    height: 610,
    nodes: [n("start", "Appointment list", "terminal", 130, 75), n("details", "Appointment|details", "action", 430, 75), n("work", "Work order|details", "action", 730, 75), n("resource", "Select resource", "action", 730, 245), n("conflict", "Scheduling|conflict?", "decision", 430, 245), n("change", "Change resource|or time slot", "action", 130, 245), n("create", "Create|appointment", "action", 430, 440), n("gantt", "Assign work on|maintenance board", "action", 730, 440), n("end", "Work scheduled", "terminal", 730, 555)],
    edges: [e("start", "details"), e("details", "work"), e("work", "resource"), e("resource", "conflict"), e("conflict", "change", "Yes"), e("change", "resource", undefined, [[130, 340], [730, 340]]), e("conflict", "create", "No"), e("create", "gantt"), e("gantt", "end")],
  },
  "aircraft-parts-rfq": {
    title: "Supplier response & submission",
    description: "A guided response leads to one review point and a visible post-submission timeline.",
    height: 590,
    nodes: [n("start", "RFQ Portal", "terminal", 130, 75), n("event", "Select event &|read requirements", "action", 430, 75), n("response", "Response|steps 1–3", "action", 730, 75), n("cost", "Cost breakdown|& pricing", "action", 730, 245), n("docs", "Documents &|clarifications", "action", 430, 245), n("review", "Review response", "action", 130, 245), n("ready", "Ready to|submit?", "decision", 130, 435), n("submit", "Submit bid", "action", 430, 435), n("end", "Track submission|timeline", "terminal", 730, 435)],
    edges: [e("start", "event"), e("event", "response"), e("response", "cost"), e("cost", "docs"), e("docs", "review"), e("review", "ready"), e("ready", "submit", "Yes"), e("submit", "end"), e("ready", "docs", "Revise", [[130, 550], [870, 550], [870, 340], [430, 340]])],
  },
  "aircraft-parts-contract": {
    title: "Contract review & approvals",
    description: "Search, review and approval share an auditable trail through to reporting.",
    height: 410,
    nodes: [n("start", "Search contract", "terminal", 130, 75), n("results", "Review results|& contract details", "action", 430, 75), n("approval", "Approval|decision", "decision", 730, 75), n("revise", "Revise contract", "action", 430, 285), n("end", "Approved contract|& report summary", "terminal", 730, 285)],
    edges: [e("start", "results"), e("results", "approval"), e("approval", "end", "Approved"), e("approval", "revise", "Changes needed", [[870, 75], [870, 365], [430, 365]]), e("revise", "results")],
  },
  "source-to-pay-buyer": {
    title: "Buyer — from requirements to award",
    description: "The creation flow feeds one sourcing event, with clarifications and bid comparison kept in context.",
    height: 590,
    nodes: [n("start", "My Portfolio", "terminal", 130, 75), n("create", "Basic information|& requirements", "action", 430, 75), n("setup", "Documents, rules|& supplier invite", "action", 730, 75), n("review", "Review event", "action", 730, 245), n("ready", "Ready to|publish?", "decision", 430, 245), n("revise", "Complete missing|requirements", "action", 130, 245), n("clarify", "Publish & manage|clarifications", "action", 430, 440), n("compare", "Bid analysis|& scorecard", "action", 730, 440), n("end", "Award", "terminal", 730, 550)],
    edges: [e("start", "create"), e("create", "setup"), e("setup", "review"), e("review", "ready"), e("ready", "revise", "No"), e("revise", "create", undefined, [[130, 160], [430, 160]]), e("ready", "clarify", "Yes"), e("clarify", "compare"), e("compare", "end")],
  },
  "source-to-pay-supplier": {
    title: "Supplier — from invitation to submission",
    description: "Technical, commercial and supporting information converge on a review step before submission.",
    height: 590,
    nodes: [n("start", "My Event", "terminal", 130, 75), n("terms", "Terms & NDA", "action", 430, 75), n("technical", "Technical|response", "action", 730, 75), n("commercial", "Pricing &|cost breakdown", "action", 730, 245), n("docs", "Documents &|clarifications", "action", 430, 245), n("review", "Review response", "action", 130, 245), n("ready", "Ready to|submit?", "decision", 130, 435), n("submit", "Submit bid", "action", 430, 435), n("end", "Post-submission|timeline", "terminal", 730, 435)],
    edges: [e("start", "terms"), e("terms", "technical"), e("technical", "commercial"), e("commercial", "docs"), e("docs", "review"), e("review", "ready"), e("ready", "submit", "Yes"), e("submit", "end"), e("ready", "docs", "Revise", [[130, 550], [870, 550], [870, 340], [430, 340]])],
  },
  "source-to-pay-post-award": {
    title: "Post-award handoff",
    description: "The awarded sourcing event continues into contract management and order confirmation.",
    height: 300,
    nodes: [n("start", "Award", "terminal", 130, 75), n("contract", "Create contract", "action", 430, 75), n("manage", "Contract Manager|dashboard", "action", 730, 75), n("end", "Order confirmation|& ship notices", "terminal", 730, 225)],
    edges: [e("start", "contract"), e("contract", "manage"), e("manage", "end")],
  },
};

function size(node: Node): [number, number] {
  return node.kind === "decision" ? [178, 132] : node.kind === "terminal" ? [178, 62] : [200, 68];
}

function route(edge: Edge, nodes: Node[]) {
  const source = nodes.find(node => node.id === edge.from)!;
  const target = nodes.find(node => node.id === edge.to)!;
  const [sw, sh] = size(source), [tw, th] = size(target);
  const points = edge.points ?? [];
  const next = points[0] ?? [target.x, target.y];
  const prev = points.at(-1) ?? [source.x, source.y];
  const anchor = (node: Node, other: number[], w: number, h: number) => Math.abs(other[0] - node.x) > Math.abs(other[1] - node.y)
    ? [node.x + Math.sign(other[0] - node.x) * w / 2, node.y]
    : [node.x, node.y + Math.sign(other[1] - node.y) * h / 2];
  const start = anchor(source, next, sw, sh), end = anchor(target, prev, tw, th);
  const all = [start, ...points, end];
  return { path: all.map((p, i) => `${i ? "L" : "M"}${p[0]},${p[1]}`).join(" "), labelX: (all[0][0] + all[1][0]) / 2, labelY: (all[0][1] + all[1][1]) / 2 - 12 };
}

export default function CaseStudyFlow({ flowKey }: { flowKey: string }) {
  const flow = flows[flowKey];
  if (!flow) return null;
  const markerId = `arrow-${flowKey}`;
  return (
    <figure className={styles.flowFigure}>
      <figcaption className={styles.flowHeading}><h3>{flow.title}</h3><p>{flow.description}</p></figcaption>
      <div className={styles.flowLegend} aria-label="Flowchart legend"><span><i className={styles.legendTerminal} />Start / end</span><span><i className={styles.legendAction} />User action</span><span><i className={styles.legendDecision} />Decision</span></div>
      <div className={styles.flowCanvas} role="region" aria-label={`${flow.title} diagram. Scroll horizontally on smaller screens.`} tabIndex={0}>
        <svg viewBox={`0 0 900 ${flow.height}`} role="img" aria-labelledby={`title-${flowKey} desc-${flowKey}`}>
          <title id={`title-${flowKey}`}>{flow.title}</title>
          <desc id={`desc-${flowKey}`}>{flow.edges.map(edge => `${flow.nodes.find(n => n.id === edge.from)!.label.join(" ")}${edge.label ? ` (${edge.label})` : ""} → ${flow.nodes.find(n => n.id === edge.to)!.label.join(" ")}`).join(". ")}</desc>
          <defs><marker id={markerId} markerWidth="9" markerHeight="9" refX="8" refY="4.5" orient="auto"><path d="M1 1 L7 4.5 L1 8" fill="none" stroke="#929ba4" strokeWidth="1.5" /></marker></defs>
          {flow.edges.map((edge, i) => { const r = route(edge, flow.nodes); return <g key={i}><path d={r.path} fill="none" stroke="#929ba4" strokeWidth="1.6" strokeLinejoin="round" markerEnd={`url(#${markerId})`} />{edge.label && <text x={r.labelX} y={r.labelY} textAnchor="middle" className={styles.edgeLabel}>{edge.label}</text>}</g>; })}
          {flow.nodes.map(node => { const [w, h] = size(node); return <g key={node.id} transform={`translate(${node.x},${node.y})`} className={styles[`flow${node.kind}`]}>{node.kind === "decision" ? <polygon points={`0,${-h/2} ${w/2},0 0,${h/2} ${-w/2},0`} /> : <rect x={-w/2} y={-h/2} width={w} height={h} rx={node.kind === "terminal" ? 31 : 12} />}<text textAnchor="middle" dominantBaseline="middle">{node.label.map((line, i) => <tspan key={i} x="0" y={(i - (node.label.length - 1) / 2) * 21}>{line}</tspan>)}</text></g>; })}
        </svg>
      </div>
    </figure>
  );
}
