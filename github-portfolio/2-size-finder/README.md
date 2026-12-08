# LAMA Retail — Smart Interactive "Find My Lama Size" Recommender

A zero-dependency, 100% English interactive portfolio prototype built for **LAMA Retail** (`pk.lamaretail.com`), demonstrating how Lama's existing **2,143 static garment measurement tables** (`/pages/{style}`) can be turned into a live size recommender to reduce exchanges and increase buyer confidence.

> **Disclaimer:** Unofficial, non-commercial portfolio concept prototype created solely for demonstration to LAMA Retail. Search engine indexing is disabled (`noindex, nofollow`).

---

## Project Files
- `index.html` — Application shell (Live Storefront Demo, My Fit Passport, For LAMA Team ROI & Integration Pitch)
- `styles.css` — Minimalist editorial styling (fully responsive on desktop & mobile)
- `data.js` — 18 verified real Lama articles, official CM/Inches measurement tables, Footwear EU/UK/US charts, and editable `PORTFOLIO_OWNER` contact block
- `engine.js` — Silhouette-aware garment + anthropometric sizing algorithm (Apparel Tops, Bottoms, Footwear)
- `app.js` — Interactive UI controller, slide-over size drawer, `localStorage` Fit Passport, and PKR ROI calculator

---

## Step 1: Add Your Name & Contact Info (VS Code)
1. Extract the ZIP and open the `lama-size-finder` folder in **VS Code**.
2. Open `data.js` and edit `PORTFOLIO_OWNER` at the top:
```js
const PORTFOLIO_OWNER = {
  name: "Your Full Name",
  role: "AI-Assisted E-Commerce Web & Tool Builder",
  city: "Lahore, Pakistan",
  email: "your.email@gmail.com",
  phone: "+92-300-1234567",
  linkedin: "https://linkedin.com/in/your-profile",
};
```
3. To test locally in VS Code, right-click `index.html` → **Open with Live Server** (or simply double-click `index.html`).

---

## Step 2: Deploy Live on Netlify (30 Seconds)
No `npm install` or build step required:
1. Go to **`https://app.netlify.com/drop`** (or Netlify Dashboard → **Sites → Add new site → Deploy manually**).
2. Drag and drop the entire `lama-size-finder` folder.
3. Optional: Rename the site under **Site configuration → Change site name** (e.g. `lama-size-concept-demo.netlify.app`).
4. Share the private link directly with Lama Retail's hiring / e-commerce team.
