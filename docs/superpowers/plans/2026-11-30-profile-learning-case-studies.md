# Profile case studies and certificates

Goal: update Nguyễn Lê Bảo Hoàng’s existing business profile while keeping the current dark and gold visual style. Retain the local preview requested by the user.

## Final implementation

- 27 original LinkedIn Learning certificates: 25 core courses plus 2 CX/AX courses. Category filters and original PDF links remain. Each card displays only the rendered certificate image and course title, as requested.
- Full standalone pages for MyHealth360, Oscar, and Athena, with 11 narrative sections each based on the supplied case-studies-williens.html. Detailed scope, role, product reasoning, decisions, trade-offs and proposed measurements remain; editorial reconstruction notes and unsupported sample statistics are removed.
- Original Figma exports provide 5 healthcare screens, 3 Athena screens, 4 Oscar screens, and native button/field/badge specimens. Brand marks (including the separate Oscar wordmark bitmap) are replaced with LOGO. Account photos become neutral initials, names/emails use example content, and healthcare clinic values use neutral placeholders. Source layout is retained on temporary copies, which are removed after export. Original Figma designs remain unchanged.
- The Oscar RFQ overview source frame had 50% opacity. The portfolio export uses 100% opacity; PNG pixel checks confirm alpha 255 in the interface. New asset paths ensure browsers load the corrected exports.
- Case pages reuse the actual Navigation component, including Product/Academic controls and working links back to profile sections. The sticky contents header shows ← All projects, the project name, and Project info; the back link and name stay fixed while its section list scrolls.
- User flows use accessible SVG diagrams with terminals, action nodes, decision diamonds, labelled branches, and directed connectors. Diagram regions scroll independently on small screens.
- Empathy maps use four coloured sticky-note quadrants around a central persona, following the user's reference. Working personas are labelled as synthesized from the documented workflows.
- Mobile screens use the user-provided transparent iPhone frame. Long native UI images scroll inside a fixed viewport with overflow clipped by the device; preview cards and hero screens use the same frame. Full-size image links remain available.
- Design-system boards show actual interface colours and original Figma components alongside a typography specimen. No unverified component counts or claimed research outcomes are displayed.
- Williens Creative is the primary/display font and Williens Space is the body and label font across all routes. Fonts are self-hosted from the user's main A-Williens and Williens Space font files; original raster UI exports retain their native type.
- Imported HTML tables are normalized with tbody elements before React rendering. Script, event-handler, and confidential Figma-trace markup is not imported.

## Verification

Production build and TypeScript pass. HTTP checks confirm all three pages have the 11 expected section IDs, screenshot assets and 27 certificate thumbnails exist, and an unknown case returns 404. Browser checks cover desktop and mobile layouts, shared-header navigation, font families, valid table nesting, original UI galleries, and certificate cards with one image plus title. A keyboard PageDown scrolled the lab-results image inside a fixed phone viewport while the outer page stayed at the same scroll position. The phone safe area reserves space below the supplied Dynamic Island artwork.

Preview: http://127.0.0.1:3016/hoang.nguyen/business
