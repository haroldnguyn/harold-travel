# Harold Let’s Go project instructions

Harold Nguyen coordinates Vietnam sourcing remotely and factory visits from Hanoi. The site leads with international buyers, supplier discovery, samples, order coordination, inspection and freight introductions. Private travel is an add-on. Work on the repository in the requested scope. The customer-facing site is in English and the owner can receive explanations in Vietnamese.

## Start here

- Read `README.md` for local preview, test commands and handoff structure.
- Read `docs/ARCHITECTURE.md` for the service, route and inquiry data flow.
- Read `docs/IMAGE-QA.md` before changing photos or image sizing. `dist/image-framing.css` is generated from focal points and measured layout. Re-run the framing tools after substantial crop or layout changes.
- Use `docs/LAUNCH.md` for current account state, verification and deployment steps.

## Preserve working behavior

- The deployable site is buildless HTML, CSS and JavaScript in `dist/`.
- Visitors can combine duration and destination filters, share an itinerary using `?journey=<key>`, and prefill the inquiry service from a journey or service link.
- Inquiry drafts are generated in the visitor’s browser and open the configured email or WhatsApp channel on request. Unconfigured channels are hidden. Preserve the direct email fallback for visitors with JavaScript disabled and update it if the public email changes.
- Keep sample trips distinct from confirmed bookings. Price, provider, availability and terms are confirmed in writing. Use real client reviews, founder photos, license numbers and affiliations only after Harold supplies and approves them.
- Use docs/SOURCING-OPERATIONS.md and docs/BUYER-BRIEF.md to keep buyer intake and service descriptions aligned. Describe samples, inspection, freight and order coordination by agreed scope. Buyer-approved commercial commitments and provider confirmations govern execution. The respective professionals handle inspection, carriage, customs, brokerage and advice in their fields.
- Retain original licenses and credit new photographs. Keep site images local, responsive and appropriately described.
- Use `dist/contact.js` only for public channel details. Tokens and verification codes belong in provider-owned, server-side settings. Public publishing and actions in Harold’s account require his authorization.

## Design (approved by Harold on 22 December 2026)

- `dist/theme.css` sits on top of `dist/styles.css` on every page. The homepage uses `<body class="home">` for the see-through header over the Hạ Long hero; inner pages (buyer guide, credits, privacy) use the solid header and the static footer.
- Fonts are served from `dist/assets`: Fraunces for headings and italics, DM Sans for body text, Archivo for labels and buttons. Licences sit beside them.
- Colours come from the Hạ Long sunset hero: peach, coral, pink-violet, navy and teal. Keep heading text readable on light and dark backgrounds.
- Photos of Harold stay in original colour (no black and white). No photos with other recognisable people. Do not reuse photos that the Harold Edu site already uses, and do not use the doorway photo.

## Finish each change

Run `python3 scripts/check.py` and the browser smoke test for changes affecting user flows. Check the affected sections on a phone and a desktop width. Record key assumptions and verification status. Keep commits reviewable and use the existing Site only when the task includes deployment.
