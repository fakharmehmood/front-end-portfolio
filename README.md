# Front-End Portfolio — Six Working Web Apps

Self-taught front-end developer. Six complete, browser-only web applications — each built around a real retail workflow, with real logic, validation, and honest failure handling. No backend, no API keys, no framework: plain HTML, CSS, and JavaScript, deployable anywhere in minutes.

**Everything below is live and clickable — no install needed.**

| # | Project | What it does | Live demo |
|---|---------|--------------|-----------|
| 0 | [Portfolio Hub](https://lama-portfolio-hub.netlify.app) | Single page linking all six demos | https://lama-portfolio-hub.netlify.app |
| 1 | [Multi-Store Stock, Sales & Catalog Dashboard](https://1ama-catalog-dashboard.netlify.app) | Store-management view over a 2,797-item catalog snapshot: stock levels, low-stock alerts, sales summary, category & search filters across store views | https://1ama-catalog-dashboard.netlify.app |
| 2 | [Size Finder](https://lama-size-finder-demo.netlify.app) | Fit quiz mapped to real SKU size logic — recommended size for tops, bottoms, and shoes, with confidence note and full reasoning shown | https://lama-size-finder-demo.netlify.app |
| 3 | [Outfit Matcher & Complete the Look](https://3-lama-outfit-stylist.netlify.app) | Pick any catalog item and get a coordinated outfit with occasion context, presented on an illustrated model with transparent labeling | https://3-lama-outfit-stylist.netlify.app |
| 4 | [Listing / SKU / SEO Studio](https://4lama-listing-studio.netlify.app) | Draft tool for product listings: real ARTICLE-SIZE-COLOR SKUs, title, description, and SEO copy — with a review workflow. Drafts only, never auto-publish | https://4lama-listing-studio.netlify.app |
| 5 | [Support Desk — Bilingual Chatbot](https://5lama-support-desk.netlify.app) | English/Urdu customer-support chatbot with keyword-weighted intent detection across 13 topics, knowledge-base answers, and a human-handoff brief | https://5lama-support-desk.netlify.app |
| 6 | [Exchange Desk — Self-Service Portal](https://6lama-exchange-desk.netlify.app) | 4-step exchange wizard: order & item, reason, replacement with price-difference calculator, automatic policy validation (30-day window, damaged-claim window, no-refund rule), ticket ID, status tracker, printable label | https://6lama-exchange-desk.netlify.app |

## How to read the code

Each project is self-contained (`index.html` + `styles.css` + `app.js` + data modules) and ships with its own `README.md` explaining the problem, the design decisions, and the production path (framework choice, APIs, real data) if it were taken to market.

Suggested reading order:
1. `2-size-finder/engine.js` — deterministic rule engine + confidence scoring
2. `6-exchange-desk/app.js` — multi-step wizard state machine + policy validation
3. `5-support-desk/kb.js` — knowledge base + intent ranking
4. `1-catalog-dashboard/app.js` — aggregation, alerting, and filtering over a large snapshot

## Notes

- These are independent concept demos (unofficial, not affiliated with any retail brand); product data is a public catalog snapshot used for demonstration only.
- Every button, filter, and validation rule is real running logic — the apps validate, calculate, and fail honestly.
- Built and deployed 2026. All six are live on Netlify.

**Fakhar Mehmood** — Lahore, Pakistan · +92 304 7149419 · fakharmehmood806@gmail.com
