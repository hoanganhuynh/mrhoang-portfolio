export const oscarShots = {
  "dashboard.webp": {
    id: "oscar-buyer-dashboard",
    kind: "dashboard",
    caption: "Filter published events, open the RFQ and check supplier participation.",
  },
  "rfq-creation.webp": {
    id: "oscar-create-rfq",
    kind: "rfq",
    caption: "Review locked purchase-request details and the supplier list, then send the RFQ for approval.",
  },
  "bid-analysis.webp": {
    id: "oscar-bid-analysis",
    kind: "bid",
    caption: "Compare quotes and weighted risk, then send the recommended award for approval.",
  },
  "clarifications.webp": {
    id: "oscar-clarifications",
    kind: "clarification",
    caption: "Filter pending questions and publish a reply visible to invited suppliers.",
  },
  "supplier-response.webp": {
    id: "oscar-supplier-response",
    kind: "response",
    caption: "Accept the sample terms, unlock the drawings, review the full response and submit the sample bid.",
  },
  "contract.webp": {
    id: "oscar-contract-manager",
    kind: "contract",
    caption: "Create a contract from the award and inspect its approval status and documents.",
  },
} as const;

export type OscarShotKind = (typeof oscarShots)[keyof typeof oscarShots]["kind"];

export function getOscarShot(src: string) {
  const file = src.slice(src.lastIndexOf("/") + 1);
  return Object.hasOwn(oscarShots, file) ? oscarShots[file as keyof typeof oscarShots] : undefined;
}
