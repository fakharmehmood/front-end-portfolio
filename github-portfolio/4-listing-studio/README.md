# THE LISTING STUDIO — LAMA (concept demo)

An independent, browser-only drafting tool for the **merchandising & content team**. Give it an article code and a few details; it assembles the repeatable parts of a product listing so a human can review and publish.

> **Unofficial portfolio concept by Fakhar Mehmood.** Not affiliated with or endorsed by LAMA Retail. It drafts — it never publishes. Everything runs in the browser; nothing is uploaded.

## What it generates

From one listing, in a single pass:

1. **SKU codes** — every selected size × colour, built as `ARTICLE-SIZE-COLOR` (e.g. `WAW26TP205-SML-COF`). The size and colour code tables are derived from the article codes observed in LAMA's public catalog snapshot.
2. **Standardised SEO** — a `product_type`, a URL handle, meta title, meta description, tags and collections.
3. **Bilingual copy** — website descriptions in **English and Roman Urdu**, plus an **Instagram caption** and a **WhatsApp caption**. This is **template-based** writing (not AI); an editor's pass is expected.
4. **Size chart** — clean, self-contained **HTML** for apparel (XS–XXL) or footwear (UK 36–44).
5. **Shopify-style CSV** — a one-product, multi-variant CSV you can review and import.

Each block has a **Copy** button, and there are **Download CSV** and **Download size chart** actions.

## Article-code structure

The tool parses codes as **Dept + Season + Year + Category + 3-digit style**, matching the pattern seen in the public catalog (example: `WAW26TP205` = Women, A/W, 2026, Tops, style 205). You can paste a full code or build it from its parts. If a code does not match the structure, the studio tells you instead of guessing.

## Running it

Open `index.html` in a browser, or serve the folder:

```bash
cd lama-listing-studio
python3 -m http.server 8083
# open http://localhost:8083
```

There is no build step and no dependencies. All data (`data.js`) is a static snapshot.

## Deploying to Netlify

1. Zip or drag the `lama-listing-studio` folder.
2. Drag the folder into Netlify's deploy, or push to Git and connect the repo.
3. Publish URL: pick any.

## What it is NOT (read this)

- **Not a publisher.** No listing, price, or stock is written anywhere.
- **Not live.** It does not check LAMA's current stock, price, or internal code tables. Confirm every output against internal standards before use.
- **Template copy, not AI.** The English and Roman Urdu text is generated from templates using your inputs. It needs human editing for tone and accuracy.
- **Structure, not proof.** The article-code and colour-code logic is derived from a public snapshot for demonstration and is a starting point, not a guarantee of LAMA's internal coding rules.
- **Size measurements** in the chart are illustrative defaults and must be replaced with the approved chart.

## Files

- `index.html` — the single-page UI
- `styles.css` — styling
- `app.js` — parsing, SKU/SEO/copy/chart/CSV generation, copy & download
- `data.js` — reference tables (colours, seasons, categories, sizes) from the catalog snapshot

## Suggested next steps for a real build

- Connect to an **authorized** catalog feed and validate against the store's exact code tables.
- Add **live price/stock** and a **review/approval** workflow with audit log.
- Replace template copy with an **approved copy system** or a reviewed AI pass, with a human in the loop.
- Add **bulk import** and per-brand tone presets.
- Ship the size chart from the **approved measurement source**, not defaults.

---

*Concept demo / proof of work. All outputs are drafts for human review.*
