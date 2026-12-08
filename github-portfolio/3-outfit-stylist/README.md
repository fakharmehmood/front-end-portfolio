# The Outfit Edit — LAMA Retail portfolio concept

An independent, unofficial and non-commercial proof of work by Fakhar Mehmood. Not affiliated with or endorsed by LAMA Retail. Product imagery and information are from the public Pakistan catalog; obtain permission as appropriate before sharing or reuse, and remove content if requested.

## Open in VS Code and deploy

1. Extract the ZIP and open the extracted folder in VS Code.
2. Open `index.html` in a browser or with the VS Code Live Server extension. No npm, framework, or build step is required. Images and the optional web font require an internet connection.
3. To deploy, drag the folder directly containing `index.html` to https://app.netlify.com/drop. Open the deployed link in an incognito browser and on a phone to check it.
4. A public Netlify link can be shared by anyone who has it. `noindex` is a request to search engines, not security, a guarantee of deindexing, or permission to use protected assets. Use suitable access controls if private access is needed.

## Interactive illustrated mannequin and matching a product

The builder always shows a consistent female or male mannequin for an outfit. It switches the color and generic garment shape when the recommendation changes. This is a **schematic illustration** made with SVG: it is not animation/video, an actual product image, virtual try-on, a precise garment pattern, or a size/fit representation. Color detection and category shapes are approximate; unknown colors use a neutral fallback. Product images and links below are the reference, and the 2 fixed AI concept images in the lookbook remain separate.

To match a product from the catalog dashboard or the LAMA storefront, copy its Pakistan product URL, paste it into **Match a LAMA Product**, and select **MATCH**. The tool switches to the correct department and makes that product the starting item. It works only for the 144 product handles in `catalog.js`. Unsupported products show an error rather than displaying incorrect matches. If your budget is too low, increase it to see a complete look. This is a paste-link workflow, not a direct dashboard integration or live catalog access.

For a future integration, the page can be opened with `?product=PRODUCT-HANDLE` or a URL-encoded Pakistan product URL as the product parameter. Only matching snapshot products work. An authorized store integration, current stock data, suitable rights, and proper product image processing or a virtual-try-on service would be needed to show exact garments on a mannequin.

## AI model lookbook (fixed examples)

The Visual Lookbook has two pre-generated AI illustrations: a women's office look and a men's casual look. Each illustration is inspired by the three explicitly named original LAMA product photos listed alongside it. The actual fit, details, cut and color may differ. Always use the linked official photos and pages to verify.

Choose WOMEN or MEN to switch the model and occasion, then select **Try this look in builder** to load those three products into the builder. The budget increases if needed. The builder shows an approximate illustrated mannequin for all combinations. Photorealistic AI concept images are available in the lookbook only: the static site cannot generate fresh images or accurately display arbitrary products on a model. For real-time image generation, an authorized image API and secure backend would need to be added, with potential usage fees and review of image rights.

Images in `assets/` are AI-generated for this concept. They are not real catalog photos. Product thumbnails are external images from the public catalog; an internet connection is needed for those.

## How it works

- **By occasion:** Pick a department, occasion, budget and optional accessory. The demo suggests a top, bottom and footwear combination within the budget and adds an accessory if one fits.
- **With an item:** Pick the starting product; it will be included in the generated outfit. An accessory chosen as the starting product is included even if the optional-accessory box is unchecked.
- **Another look:** Cycles through other matching combinations. Product links open the official store.
- Styling uses basic title/type-based occasion tags and a simple color compatibility rule. It is an illustrative heuristic, not AI styling or a guarantee of taste, fit or individual product availability. Some occasion labels may be imperfect. No accounts, shopping carts, payments, or real-time store integration are connected.
- Totals use the first available variant price captured in the snapshot. Prices, color and availability may change, and the user must check official product pages. This is a limited sample, not the whole catalog.
- `catalog.js` contains the selected product data. To refresh it, run `python build_catalog.py` in this folder with Python 3 and internet access. Refreshing replaces the sample; it selects up to 18 public products per department and category and applies basic occasion tags. Check access rights and the store's terms first.
- The initial snapshot capture date was not reliably recorded. Do not claim the data is live or current without refreshing and verifying it.

## Production next steps

Secure permission and an authorized, regularly refreshed product feed; verify sizing, regional currency, stock and variant prices; improve rules with merchandisers; implement accessible UX and analytics; and run an A/B test to assess any effect on discovery or average order value. Benefits are hypotheses, not measured results.
