# Catalog Intelligence — LAMA Retail Concept

An independent, unofficial, non-commercial portfolio prototype by Fakhar Mehmood. LAMA Retail has not endorsed or commissioned this project. Do not present it as an official LAMA tool.

## Run in VS Code

1. Extract the ZIP, then open the `lama-catalog-dashboard` folder in VS Code.
2. Open `index.html` in a browser or run with the VS Code Live Server extension.
3. No build tools or npm installation are required. `snapshot.js` contains the static public catalog snapshot. The optional web font needs internet; system fonts are used as a fallback.
4. For Netlify Drop, drag the **folder that directly contains `index.html`** to https://app.netlify.com/drop. Test the deployed link in a private browser window before sharing. A public URL is accessible to anyone with the link; use Netlify access controls if available for genuinely private sharing.

## Dashboard guide

- **Overview:** Counts of published products, storefront availability, and review signals.
- **Stock alerts:** Pakistan products with at least 4 distinct listed size options and exactly 1 available size option. Export the filtered list. Products with no named Size option are excluded.
- **Store comparison:** Pakistan product available and UAE product completely unavailable, linked by at least one exact SKU. Counts are product pairs, not necessarily unique products; product availability does not imply the same size is available. Review before taking action.
- **Catalog hygiene:** One/no-image and unavailable product signals, not confirmed defects. Root-store counts refer to public feed listings, not indexed URLs.
- **Sales analysis:** Upload a UTF-8 CSV with `category,units,revenue`. Each data row has a nonempty category and nonnegative numerical units and revenue (without numeric commas). The file stays in the browser; nothing is sent to a server. Clear or refresh to remove it. Category units are not sell-through, and discounts cannot be responsibly recommended without cost, margins, stock and business context. The optional sample data is fictional, not LAMA's.

## Data and limitations

Public product feeds from `pk.lamaretail.com`, `uae.lamaretail.com`, and `lamaretail.com` were captured at prototype build time. Initial capture time was not reliably recorded. This is a **static snapshot**, not real-time stock, inventory quantities, revenue, order counts, or access to internal company data. Counts and availability can change. Exact-SKU matches and audit signals require human validation. The dashboard does not access `int.lamaretail.com` as a separate store. No real orders or payment data are handled.

The source files' refresh script is optional: run `python refresh_snapshot.py` from this folder with Python 3 and internet access. It downloads public product JSON from the three domains and replaces `snapshot.js`. Refresh timestamps rely on the computer's clock. Confirm access, use rights, and the store's applicable terms before refreshing or publishing.

The `noindex, nofollow` tag requests that compliant search engines not index/follow the page. It is **not** access control and does not guarantee search removal or legal permission to reuse brand assets or data. Prefer private review, obtain permission when needed, and take down or change content if requested.

## Demo vs production

This is a proof of concept. A production solution needs authorized integrations, verified matching rules, secure access, fresh data pipelines, business-defined metrics, testing, and review by LAMA's technical and legal teams.
