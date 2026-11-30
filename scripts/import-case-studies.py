"""Import complete narrative sections from the supplied standalone case study HTML.

Usage: python3 scripts/import-case-studies.py /path/to/case-studies-williens.html
Product mockup markup is replaced by original Figma exports in the page renderer.
"""
from html.parser import HTMLParser
from pathlib import Path
import json
import re
import sys

ROOT = Path(__file__).resolve().parents[1]
VOID = {"area", "base", "br", "col", "embed", "hr", "img", "input", "link", "meta", "param", "source", "track", "wbr"}
ALLOWED = {"div", "p", "h2", "h3", "h4", "h5", "strong", "b", "em", "i", "span", "small", "ul", "ol", "li", "table", "thead", "tbody", "tr", "th", "td", "br", "hr", "a"}
LABELS = {
    "intro": "Project intro", "audience": "Audience & workflow", "design-system": "Design system",
    "mockups": "Interface screens", "problem": "The problem", "role": "Role & scope",
    "process": "Design process", "decisions": "Decisions & trade-offs", "principles": "Design principles",
    "impact": "Measurement plan", "learned": "Lessons learned",
}


class Parser(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.root = {"tag": "root", "attrs": {}, "children": []}
        self.stack = [self.root]

    def handle_starttag(self, tag, attrs):
        node = {"tag": tag, "attrs": dict(attrs), "children": []}
        self.stack[-1]["children"].append(node)
        if tag not in VOID:
            self.stack.append(node)

    def handle_endtag(self, tag):
        for i in range(len(self.stack)-1, 0, -1):
            if self.stack[i]["tag"] == tag:
                self.stack = self.stack[:i]
                break

    def handle_data(self, value):
        self.stack[-1]["children"].append(value)


def nodes(node):
    if isinstance(node, str):
        return
    yield node
    for child in node["children"]:
        yield from nodes(child)


def plain(node):
    return node if isinstance(node, str) else "".join(plain(c) for c in node["children"])


def publication_text(value):
    value = re.sub(r"\s+", " ", value)
    value = re.sub(r"(?:about |only |around )?\d+(?:[–-]\d+)?\s+(?:hi-fi |unique |page-local |local )?(?:screens|frames|Figma pages|components|colour variables|color variables)(?:\s*\(SAMPLE\))?", lambda m: 'the ' + re.sub(r"^(?:about |only |around )?\d+(?:[–-]\d+)?\s+", '', m[0]).replace('(SAMPLE)', '').strip(), value)
    value = value.replace("(SAMPLE)", "").replace("SAMPLE count from file survey", "").replace("SAMPLE", "")
    return value


def workflow_steps(node):
    result = []
    for child in node["children"]:
        if isinstance(child, str): continue
        if not set(child["attrs"].get("class", "").split()) & {"step", "ls-step"}: continue
        heading = next((n for n in child["children"] if isinstance(n, dict) and n["tag"] in {"b", "strong"}), None)
        title = plain(heading) if heading else plain(child)
        description = plain(child).replace(plain(heading), "", 1).strip() if heading else ""
        title = re.sub(r"^\d+\s*[·:.—-]\s*", "", title).strip()
        result.append({"title": publication_text(title), "description": publication_text(description)})
    return result


def clean(node):
    if isinstance(node, str):
        value = publication_text(node)
        value = value.replace("All mockups are rebuilt clean in HTML/CSS. No screenshots, no Figma embeds. All data is fake demo data.", "The interface gallery uses original screens exported from the Figma working files.")
        return value if value.strip() else None
    tag, attrs = node["tag"], node["attrs"]
    classes = attrs.get("class", "").split()
    text = plain(node)
    if "empathy" in classes:
        quadrants = []
        for child in node["children"]:
            if isinstance(child, str): continue
            heading = next((n for n in child["children"] if isinstance(n, dict) and n["tag"] == "h4"), None)
            if not heading: continue
            items = [plain(n).strip() for n in nodes(child) if n["tag"] == "li"]
            if not items:
                body = " ".join(plain(n).strip() for n in child["children"] if isinstance(n, dict) and n["tag"] == "p")
                quotes = re.findall(r"“([^”]+)”", body)
                items = quotes if quotes else [t.strip() + "." for t in re.split(r"\.\s+", body.rstrip(".")) if t.strip()]
            quadrants.append({"label": plain(heading).strip(), "notes": items})
        return {"tag": "empathy-map", "label": "Working persona", "quadrants": quadrants, "children": []}
    if (set(classes) & {"fact-grid", "grid4"} or ("grid" in classes and "g4" in classes)) and "SAMPLE" in text:
        return None
    if "sample" in classes or "sample-tag" in classes:
        return None
    if set(classes) & {"note", "ls-note"} and ("SAMPLE" in text or "sample" in text.lower()):
        return None
    if tag == "p" and any(phrase in text for phrase in ["What this case study does not show:", "About the numbers in this case study:", "Every number in the Status column"]):
        return None
    if tag == "p" and any(text.strip().startswith(phrase) for phrase in ["What it is, who it is for", "What was left out, on purpose:", "Selection note, stated plainly:", "Curation rule applied here:", "Filtered on purpose.", "Reports here are a short summary", "Honest notes, not a victory lap."]):
        return None
    if tag == "tr" and any(phrase in text for phrase in ["Brand in this rebuild", "What this case study is", "Duration / stage", "Cut generic screens", "One consistent 12-step wizard", "One dark teal sidebar everywhere", "Keep the Gantt, drop the plain lists"]):
        return None
    if tag == "tr" and "Team & stakeholders" in text and "SAMPLE" in text:
        stakeholders = text.split("Stakeholders:", 1)[-1].strip()
        return {"tag": "tr", "children": [{"tag": "th", "children": ["Stakeholders"]}, {"tag": "td", "children": [stakeholders]}]}
    if tag == "tr" and "Local components" in text and "SAMPLE" in text:
        return None
    if "swatch" in classes:
        colored = next((n for n in nodes(node) if "background:" in n["attrs"].get("style", "")), None)
        label_node = next((n for n in nodes(node) if n["tag"] in {"b", "strong", "h4"}), None)
        if colored:
            color = re.search(r"background:([^;]+)", colored["attrs"]["style"])[1].strip()
            label = plain(label_node).strip() if label_node else "Colour"
            return {"tag": "color-swatch", "color": color, "label": label, "description": text.replace(label, "", 1).strip(), "children": []}
    if set(classes) & {"flow", "ls-process"}:
        steps = workflow_steps(node)
        if steps: return {"tag": "workflow", "steps": steps, "children": []}
    if tag == "table":
        rows = [n for n in nodes(node) if n["tag"] == "tr"]
        if rows:
            headings = [plain(c).strip() for c in rows[0]["children"] if isinstance(c, dict)]
            if "Status" in headings:
                index = headings.index("Status")
                for row in rows:
                    cells = [c for c in row["children"] if isinstance(c, dict)]
                    row["children"] = [c for i, c in enumerate(cells) if i != index]
    if tag in {"script", "style", "button", "input"} or any(c in classes for c in ("phone", "mock-body", "mock-bar")):
        return None
    children = [value for child in node["children"] if (value := clean(child)) is not None]
    if children and all(isinstance(child, dict) and child.get("tag") == "color-swatch" for child in children):
        return {"tag": "palette", "children": children}
    if not children and tag not in {"br", "hr", "i"}:
        return None
    if tag == "table":
        normalized, rows = [], []
        for child in children:
            if isinstance(child, dict) and child["tag"] == "tr":
                rows.append(child)
            else:
                if rows:
                    normalized.append({"tag": "tbody", "children": rows})
                    rows = []
                normalized.append(child)
        if rows:
            normalized.append({"tag": "tbody", "children": rows})
        children = normalized
    if tag not in ALLOWED:
        return {"tag": "div", "children": children} if children else None
    out = {"tag": tag, "children": children}
    safe = {}
    if attrs.get("class"):
        safe["className"] = attrs["class"]
    for original, prop in [("colspan", "colSpan"), ("rowspan", "rowSpan")]:
        if attrs.get(original, "").isdigit(): safe[prop] = int(attrs[original])
    if tag == "a":
        href = attrs.get("href", "")
        if href.startswith("#"): safe["href"] = href
        else: out["tag"] = "span"
    if safe: out["attrs"] = safe
    if tag == "i":
        style = dict(part.split(":", 1) for part in attrs.get("style", "").split(";") if ":" in part)
        background = style.get("background", "").strip()
        if re.fullmatch(r"#[0-9a-fA-F]{3,8}|linear-gradient\([#a-zA-Z0-9(),.%\s-]+\)", background):
            out["style"] = {"background": background}
    return out


FLOW_KEYS = {"myhealth360": ["myhealth360-care"], "oscar": ["oscar-buyer", "oscar-supplier", "oscar-post-award"], "athena": ["athena-rfq", "athena-dispatch", "athena-contract"]}
PROCESS = {
    "myhealth360": [
        ("Discover", "Review onboarding, booking, TeleConsult, lab results and health-plan journeys to identify gaps between access, care and follow-up."),
        ("Define", "Map member and dependent access, appointment-booking needs and the suitability decision before a remote consultation."),
        ("Design", "Make triage explicit before payment; connect lab trends to context and reminders to the next care action."),
        ("Review", "Check journey consistency against the working designs. Usability testing and live outcome measurement remain next steps."),
        ("Hand off", "Document the interaction rules, visual hierarchy and shared patterns across care journeys."),
    ],
    "oscar": [
        ("Discover", "Review RFQ creation, supplier response, clarification and bid analysis as one sourcing lifecycle."),
        ("Define", "Map the buyer, supplier and approver perspectives, with clear responsibilities and handoffs at each event state."),
        ("Design", "Keep progress visible through complex creation forms and bring bids into an aligned comparison workspace."),
        ("Review", "Check the end-to-end flow against the working designs. User testing and production metrics remain next steps."),
        ("Hand off", "Document field patterns, event statuses, table structure and the transition into contract management."),
    ],
    "athena": [
        ("Discover", "Review sourcing, supplier response, appointment creation and field dispatch as connected operational workflows."),
        ("Define", "Map sourcing staff, suppliers, dispatch coordinators and approvers, focusing on shared status and scheduling certainty."),
        ("Design", "Keep appointment, work-order and resource details connected. Surface conflicts while a resource is selected."),
        ("Review", "Check the appointment and dispatch paths against the working designs. User testing and live operational measurement remain next steps."),
        ("Hand off", "Document resource states, conflict feedback, scheduling patterns and the shared language for event progress."),
    ],
}


def prepare_publication(slug, sections):
    def prepare_list(items, heading="Working persona", audience=False):
        out = []
        for node in items:
            if isinstance(node, str):
                out.append(node.replace("The rebuild keeps one shared truth:", "The design connects the work through one shared truth:").replace("across the rebuild, each with one concrete example from the mockups", "across the experience, each with one concrete example from the interface").replace("Fake persona, no real person.", "Working persona based on the documented workflow.").replace("and the curation of the four distinctive mockups in this case study", "and the shared patterns connecting these care journeys").replace("keep it to 3 quick questions, as rebuilt", "keep eligibility questions focused on the suitability decision"))
                continue
            tag = node["tag"]
            text = plain(node)
            cls = node.get("attrs", {}).get("className", "").split()
            if audience and (tag == "workflow" or "flow" in cls or "subflow" in cls or (tag in {"h3", "h4"} and text.startswith("Workflow"))): continue
            if tag in {"h3", "h4"}:
                heading = text.replace("Empathy map — ", "").replace(" persona", "")
                if "Maya," in heading: heading = "Appointment booker"
                if "Daniel," in heading: heading = "TeleConsult user"
            if tag == "empathy-map": node["label"] = heading
            if tag == "p" and any(text.startswith(prefix) for prefix in ["What was removed, and why:", "What was dropped, and why:", "Why this one is kept:"]): continue
            if tag == "tr" and "Bid comparison as relative indexes" in text: continue
            node["children"] = prepare_list(node.get("children", []), heading, audience)
            out.append(node)
        return out
    for section in sections:
        key = section["key"]
        section["body"] = prepare_list(section["body"], audience=key == "audience")
        if key == "audience":
            section["body"] += [{"tag": "flowchart", "flowKey": flow, "children": []} for flow in FLOW_KEYS[slug]]
        elif key == "design-system":
            section["body"] = []  # Native component and palette board is rendered by CaseStudySystem.
        elif key == "process":
            section["body"] = [{"tag": "p", "attrs": {"className": "kicker"}, "children": ["07 · Design process"]}, {"tag": "h2", "children": ["From workflow complexity to a clear interface"]}, {"tag": "workflow", "steps": [{"title": title, "description": description} for title, description in PROCESS[slug]], "children": []}]
        elif key == "mockups":
            rationale = {
                "myhealth360": [("Suitability before commitment", "TeleConsult places eligibility and service selection before payment. The important design boundary is deciding whether remote care is appropriate before asking a member to commit."), ("Health information with context", "Detailed lab results and trends answer different questions. The result view supports checking a measurement; the trend view supports understanding change over time without repeatedly opening earlier records."), ("Follow-up as a next action", "The health-planner onboarding introduces reminders in context. Booking keeps clinic, date and time choices visible as the member moves toward confirmation.")],
                "oscar": [("Structure a complex sourcing event", "RFQ creation groups basic information, requirements, documents, rules and supplier participation. Persistent context helps the buyer understand both the current task and what is still required."), ("Compare within one workspace", "Supplier bid comparison aligns the information evaluators need to review side by side. This reduces the need to reconstruct the same comparison across separate documents."), ("Keep clarification in the event", "A shared clarification centre keeps questions, responses and their status attached to the sourcing event, so communication remains part of the decision record.")],
                "athena": [("Keep creation steps connected", "Appointment creation relates the appointment to its work order and resource requirements. Separating the steps controls form density while retaining the context of the task."), ("Make conflicts actionable", "The resource-selection screen places a conflict warning beside the choices that caused it. Appointment-impact feedback helps the coordinator understand the scope before proceeding."), ("Bring time, people and work together", "The Dispatch Console places work orders beside an assignment timeline. Availability, workload and work status can be read in one operational view rather than reconciled between isolated lists.")],
            }
            section["body"] = [{"tag": "h3", "children": [title]} if i % 2 == 0 else {"tag": "p", "children": [body]} for title, body in rationale[slug] for i in range(2)]
        elif key == "principles":
            principles = {
                "myhealth360": [("Make the next step explicit", "Eligibility, service choice and preparation should be visible before payment or a visit."), ("Connect information over time", "Pair detailed results with trends so a member can understand change, not only read a value."), ("Support continuity of care", "Keep booking, reminders, records and follow-up connected around the member’s task.")],
                "oscar": [("Show progress through complexity", "Long sourcing forms need a clear structure and visible requirements at every stage."), ("Align information for comparison", "Use consistent table structure so evaluators can compare bids without carrying details between documents."), ("Keep communication in context", "Questions and responses belong to the sourcing event and should retain a visible status.")],
                "athena": [("Prevent errors at the point of choice", "Surface resource conflicts while the coordinator can still change the assignment."), ("Make operational status visible", "Relate time, people, workload and work-order state in the dispatch workspace."), ("Use a shared interaction language", "Reuse clear controls and feedback across sourcing, appointments and approvals.")],
            }
            section["body"] = [{"tag": "p", "attrs": {"className": "kicker"}, "children": ["09 · Design principles"]}, {"tag": "h2", "children": ["Principles behind the interface"]}] + [{"tag": "div", "attrs": {"className": "card"}, "children": [{"tag": "h3", "children": [title]}, {"tag": "p", "children": [body]}]} for title, body in principles[slug]]
        elif key == "learned":
            lessons = {
                "myhealth360": ["Connect records to a next action: a result, reminder or care plan is most useful when the member knows what to do with it.", "Document access rules early, especially when members manage care for dependents.", "Prioritize testing the handoff between booking, consultation and follow-up before adding more entry points."],
                "oscar": ["Treat sourcing as one conversation across buyer, supplier and approver rather than a collection of forms.", "Keep progress and outstanding requirements visible through long creation flows.", "Validate the comparison workspace with real evaluation tasks before adding more dashboard summaries."],
                "athena": ["Shared resource states and interaction patterns reduce drift between sourcing and field operations.", "Scheduling confidence depends on feedback before assignment, with enough context to resolve a conflict.", "Prioritize the handoff between appointments and dispatch when planning the next usability study."],
            }
            section["body"] = [{"tag": "p", "attrs": {"className": "kicker"}, "children": ["11 · Reflection"]}, {"tag": "h2", "children": ["Lessons & next steps"]}, {"tag": "ul", "children": [{"tag": "li", "children": [lesson]} for lesson in lessons[slug]]}]
    return sections


source = Path(sys.argv[1]).read_text()
parser = Parser()
parser.feed(source)
by_id = {n["attrs"]["id"]: n for n in nodes(parser.root) if n["attrs"].get("id")}
result = {}
for slug, prefix, name in [("myhealth360", "mh360", "MyHealth360"), ("oscar", "oscar", "Oscar"), ("athena", "athena", "Athena")]:
    sections = []
    for suffix, label in LABELS.items():
        section_id = f"{prefix}-{suffix}"
        section = by_id[section_id]
        children = [value for child in section["children"] if (value := clean(child)) is not None]
        if suffix == "mockups":
            children = [{"tag": "p", "children": ["Selected interfaces from the original product design work, followed by the detailed screen rationale from the case study."]}] + children
        sections.append({"id": section_id, "key": suffix, "label": label, "body": children})
    result[slug] = {"name": name, "sections": prepare_publication(slug, sections)}
    assert len(sections) == 11
    print(name, "11 sections;", sum(len(plain(by_id[f'{prefix}-{suffix}']).split()) for suffix in LABELS), "source words")
(ROOT / "src/data/caseStudyContent.json").write_text(json.dumps(result, ensure_ascii=False, separators=(",", ":")) + "\n")
