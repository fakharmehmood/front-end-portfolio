# THE SUPPORT DESK — LAMA (concept demo)

An independent, browser-only **bilingual (English + Roman Urdu) support chatbot concept** for LAMA Retail. It answers the most repeated shopper questions and, when a human is needed, prepares a clean **handoff brief** with the full transcript.

> **Unofficial portfolio concept by Fakhar Mehmood.** Not affiliated with or endorsed by LAMA Retail. No AI, no API key, no running cost, no live data. It is a proof-of-work demo — it does not provide real customer support.

## What it does

- **Understands both languages.** Type in English, Roman Urdu — or a mix. The keyword engine scores intents from bilingual keyword sets (English, Roman Urdu, and a few Urdu-script greetings).
- **Replies in your chosen language.** The header has **EN / AUTO / اردو**: AUTO detects the language you typed in (Roman Urdu or Urdu script → Roman Urdu reply); EN and اردو force the reply language.
- **12 intents**, each with an English and Roman Urdu answer, quick-reply follow-ups, and sources:
  order & tracking · delivery · size & fit · returns & exchange · payments · price & discounts · catalogue & collections · styling help · complaint · human handoff · thanks · greeting.
- **Transparent engine.** The "The Engine" panel shows the detected intent, score, and matched keywords for every message — the matching logic is visible and editable.
- **Human handoff.** Asking for a human (or filing a complaint) builds a **handoff brief** (transcript + suggested official channels) you can copy. A production build would route this to a support queue or a verified WhatsApp Business line.
- **Open knowledge base.** The page lists every intent with sample questions in both languages; **TRY IT** feeds the question straight into the chat.
- **Official channels linked** (Instagram, Facebook, YouTube, official FAQ) — all taken from the real store.

## Where the answers come from

The knowledge base is a **snapshot** of LAMA's public site:

- Third-party tracking after dispatch — official FAQ
- Free shipping over Rs. 2,500 — current site banner (may change)
- BaadMay pay-in-3-installments at checkout — current site detail
- 2,797 products in the PK store — catalog snapshot (count changes)
- Size charts on product pages and at `/pages/STYLE-CODE` — verified during audit
- **Known discrepancy surfaced honestly:** the FAQ says exchanges within 7 days; the policy page says 30 days under listed conditions. The bot says so instead of guessing.

Every policy detail should be verified against the live site before being trusted.

## Running it

Open `index.html` in a browser, or:

```bash
cd lama-support-desk
python3 -m http.server 8084
# open http://localhost:8084
```

No build step, no dependencies, everything in the browser.

## Deploying to Netlify

Drag the `lama-support-desk` folder into Netlify (or connect a Git repo). If you deploy all the concept demos as subfolders of **one** Netlify site, the cross-links between demos (e.g. The Outfit Edit) work automatically; otherwise they are mentioned in text only.

## What it is NOT

- **Not a real support system.** No live order, payment, delivery or stock data.
- **Not AI.** Transparent keyword scoring — intentionally inspectable and editable in `kb.js`.
- **No verified WhatsApp number.** A real handoff needs the store's verified WhatsApp Business API line.
- **Snapshot content.** Policy facts may be outdated; the demo flags the one known inconsistency it found.

## Files

- `index.html` — the page
- `styles.css` — styling
- `app.js` — intent engine, chat, language switch, handoff brief, demo controls
- `kb.js` — the knowledge base: intents, bilingual keywords, bilingual answers, sample questions (edit here to change behaviour)

## Production path (for the interview conversation)

1. Replace keyword scoring with an NLU model or LLM behind an authorized backend.
2. Connect live order/tracking data (with the customer's consent and order reference).
3. Official WhatsApp Business API with the store's verified number.
4. Reviewed bilingual content workflow (native speaker QA for Urdu).
5. Metrics: resolution rate, handoff rate, CSAT — measured with an A/B test.

---

*Concept demo / proof of work. All content is sample data for demonstration.*
