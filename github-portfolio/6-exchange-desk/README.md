# THE EXCHANGE DESK — LAMA (concept demo)

An independent, browser-only **self-service exchange & claim portal concept** for LAMA Retail. Today, exchanges run through manual email/phone and can take weeks; this demo walks a customer through order → item → reason → replacement → a ticket, automatic policy checks, a status tracker, and a printable exchange label — in a few minutes.

> **Unofficial portfolio concept by Fakhar Mehmood.** Not affiliated with or endorsed by LAMA Retail. It creates **no real request**: no order lookup, no stock check, no courier booking, no money movement. Ticket numbers are illustrative.

## What it does (4-step wizard)

1. **Order & item** — order number (validated format), name, delivery date, plus an item picker from a 144-item public catalog snapshot (Women/Men + role filters). A **Load sample order** button pre-fills a realistic order (delivered 12 days ago) to demo the full flow instantly.
2. **Reason** — Wrong size (pick new size), Wrong color, Damaged/quality (photo-ready declaration), or Changed my mind (per the published policy, “All sales are final — no refunds”, so this path continues as an exchange). Plus the three policy condition confirmations: unworn, tags attached, original packaging.
3. **Replacement** — *Same style* (different size and/or other colors of the same article found in the snapshot) or *Different item* (same category). A **price-difference calculator** shows what's owed or credited.
4. **Checks, ticket & label** — automatic policy validation, a ticket ID (`EX-DEMO-XXXXXX`), a five-stage status tracker (Requested → Approved → Pickup Scheduled → Dispatched → Completed), and a **printable label** (print CSS isolates just the label).

## Policy rules applied (from a public snapshot)

| Rule | Source | How the demo uses it |
|---|---|---|
| 30-day exchange window from delivery | Official policy page | Main eligibility check (pass/fail) |
| **7-day window discrepancy** | Site FAQ page disagrees with the policy page | Shown as an explicit warning whenever a delivery is older than 7 days — the demo surfaces the inconsistency instead of hiding it |
| 2-day online window for damaged/missing claims | Official policy page | Applied when the reason is "Damaged / quality" |
| Unworn + tags + original packaging | Policy conditions | Customer must confirm all three before a ticket |
| Sale/clearance items generally excluded | Policy | Informational note on the label review |

Every rule is marked as a **snapshot** and links to the official policy page. A production build must read policy content from an authorized, maintained source.

## Running it

```bash
cd lama-exchange-desk
python3 -m http.server 8085
# open http://localhost:8085
```

No build step, no dependencies. Open `index.html` directly if you prefer.

## Deploying to Netlify

Drag the `lama-exchange-desk` folder into Netlify (or connect a Git repo).

## What it is NOT

- **Not live.** It cannot see real orders, stock, prices, or customers. "Your item" is picked from the public snapshot as the closest match.
- **Failing checks don't block.** If a window check fails (e.g. delivered 40 days ago), the demo shows a red warning and continues for illustration — a production system would block or route to a human.
- **No photos, no courier, no refunds.** The damaged path records a declaration only; a real build uploads photos, runs QC, books pickups, and settles money.

## Files

- `index.html` — the page
- `styles.css` — styling (includes print CSS for the label)
- `app.js` — wizard state, policy checks, difference math, label rendering
- `catalog.js` — 144-item public catalog snapshot (shared with The Outfit Edit)
- `README.md` — this file

## Production path (for the interview conversation)

1. Authorized order-system integration (real order lookup by number + phone/email OTP).
2. Live stock & price for replacement selection.
3. Photo upload + QC workflow for damaged/quality claims.
4. Courier API for pickup scheduling; store drop-off support.
5. Real status pipeline (webhooks) driving the tracker, with email/WhatsApp notifications.
6. Maintained policy content source, and resolution metrics (time-to-exchange, deflection rate).

---

*Concept demo / proof of work. All data is a static snapshot for demonstration.*
