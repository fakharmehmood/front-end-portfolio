// ============================================================================
// LAMA SIZE INTELLIGENCE — INTERACTIVE APPLICATION CONTROLLER
// Zero-dependency vanilla JS · 100% English · Ready for VS Code & Netlify Drop
// ============================================================================

const STORAGE_KEY = "lama_fit_passport_v1";

const DEFAULT_PROFILES = {
  woman: {
    gender: "woman",
    heightCm: 164,
    weightKg: 58,
    shape: "average",
    fitPref: "regular",
    inputMode: "body", // body | measure
    flatChestCm: 56,
    bodyChestCm: 89,
    waistIn: 28,
    hipIn: 38,
    shoeInputMode: "length", // length | usual
    footCm: 23.8,
    usualSystem: "uk",
    usualSize: "5",
    footWidth: "standard",
    hasCalculated: false,
  },
  man: {
    gender: "man",
    heightCm: 178,
    weightKg: 76,
    shape: "average",
    fitPref: "regular",
    inputMode: "body",
    flatChestCm: 59,
    bodyChestCm: 99,
    waistIn: 32,
    hipIn: 39,
    shoeInputMode: "length",
    footCm: 26.4,
    usualSystem: "uk",
    usualSize: "8",
    footWidth: "standard",
    hasCalculated: false,
  },
};

const state = {
  activeTab: "pdp",
  filter: "all",
  selectedStyle: LAMA_PRODUCTS[0].style,
  selectedImageIdx: 0,
  selectedSize: null,
  specUnit: "cm",
  passportGender: "man",
  drawerOpen: false,
  profiles: loadProfiles(),
};

function loadProfiles() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      return {
        woman: { ...DEFAULT_PROFILES.woman, ...(parsed.woman || {}) },
        man: { ...DEFAULT_PROFILES.man, ...(parsed.man || {}) },
      };
    }
  } catch (e) {}
  return {
    woman: { ...DEFAULT_PROFILES.woman },
    man: { ...DEFAULT_PROFILES.man },
  };
}

function saveProfiles() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state.profiles));
  } catch (e) {}
}

function t(key) {
  return LABELS[key] || key;
}

function cmToFeetInches(cm) {
  const totalIn = cm / 2.54;
  const ft = Math.floor(totalIn / 12);
  const inch = Math.round(totalIn % 12);
  if (inch === 12) return `${ft + 1}'0"`;
  return `${ft}'${inch}"`;
}

function kgToLbs(kg) {
  return Math.round(kg * 2.20462);
}

function getCurrentProduct() {
  return LAMA_PRODUCTS.find((p) => p.style === state.selectedStyle) || LAMA_PRODUCTS[0];
}

function getActiveProfileForProduct(product) {
  return state.profiles[product.gender] || state.profiles.man;
}

function fallbackSvgDataUri(title) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="500" viewBox="0 0 400 500">
    <rect width="400" height="500" fill="#f0ede8"/>
    <text x="50%" y="46%" text-anchor="middle" fill="#111" font-family="sans-serif" font-size="24" font-weight="700" letter-spacing="6">LAMA</text>
    <text x="50%" y="54%" text-anchor="middle" fill="#666" font-family="sans-serif" font-size="13">${escapeHtml(title).slice(0, 28)}</text>
  </svg>`;
  return "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(svg);
}

function escapeHtml(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function showToast(msg) {
  const el = document.getElementById("toast");
  el.textContent = msg;
  el.classList.add("show");
  clearTimeout(window.__toastTimer);
  window.__toastTimer = setTimeout(() => el.classList.remove("show"), 2800);
}

// ============================================================================
// TAB 1: LIVE STOREFRONT DEMO (PDP + RAIL + SPEC TABLE)
// ============================================================================

function renderProductRail() {
  const rail = document.getElementById("product-rail");
  const filtered = LAMA_PRODUCTS.filter((p) => {
    if (state.filter === "all") return true;
    if (state.filter === "shoes") return p.category === "shoes";
    return p.bucket === state.filter;
  });

  rail.innerHTML = filtered
    .map((p) => {
      const active = p.style === state.selectedStyle ? "active" : "";
      const catLabel = `${p.gender.toUpperCase()} · ${p.category.toUpperCase()}`;
      return `
        <button type="button" class="rail-item ${active}" data-style="${p.style}">
          <img class="rail-thumb" src="${p.image}" alt="${escapeHtml(p.title)}" onerror="this.src='${fallbackSvgDataUri(p.title)}'" />
          <div class="rail-meta">
            <div class="rail-style">${p.style}</div>
            <div class="rail-name" title="${escapeHtml(p.title)}">${escapeHtml(p.title)}</div>
            <div class="rail-cat">${catLabel}</div>
          </div>
        </button>
      `;
    })
    .join("");

  rail.querySelectorAll(".rail-item").forEach((btn) => {
    btn.addEventListener("click", () => {
      selectProduct(btn.dataset.style);
    });
  });
}

function selectProduct(styleCode) {
  state.selectedStyle = styleCode;
  state.selectedImageIdx = 0;
  const prod = getCurrentProduct();
  const profile = getActiveProfileForProduct(prod);

  if (profile.hasCalculated) {
    const rec = SizeEngine.recommend(prod, profile);
    const chosen = rec.recommended.inStock
      ? rec.recommended.size
      : rec.fallback
      ? rec.fallback.size
      : rec.recommended.size;
    state.selectedSize = chosen;
  } else {
    const firstAvail = prod.variants.find((v) => v.available);
    state.selectedSize = firstAvail ? firstAvail.size : prod.variants[0].size;
  }

  renderProductRail();
  renderPdp();
}

function renderPdp() {
  const p = getCurrentProduct();
  const profile = getActiveProfileForProduct(p);
  const rec = SizeEngine.recommend(p, profile);
  const recSize = rec.recommended.size;

  // Gallery
  const imgs = [p.image, p.image2].filter((src, i, arr) => src && arr.indexOf(src) === i);
  const activeImg = imgs[state.selectedImageIdx] || imgs[0];
  const mainImgEl = document.getElementById("pdp-main-img");
  mainImgEl.src = activeImg;
  mainImgEl.alt = p.title;
  mainImgEl.onerror = () => (mainImgEl.src = fallbackSvgDataUri(p.title));

  document.getElementById("pdp-gallery-tag").textContent =
    p.style.includes("26") ? "FALL WINTER '26 · VERIFIED SPEC" : "ARCHIVE '25 · VERIFIED SPEC";
  document.getElementById("pdp-silhouette-tag").textContent = p.fitLabel;

  const thumbsEl = document.getElementById("pdp-thumbs");
  thumbsEl.innerHTML = imgs
    .map(
      (src, idx) => `
      <button type="button" class="thumb-btn ${idx === state.selectedImageIdx ? "active" : ""}" data-img-idx="${idx}">
        <img src="${src}" alt="${escapeHtml(p.title)} view ${idx + 1}" onerror="this.src='${fallbackSvgDataUri(p.title)}'" />
      </button>
    `
    )
    .join("");
  thumbsEl.querySelectorAll(".thumb-btn").forEach((b) => {
    b.addEventListener("click", () => {
      state.selectedImageIdx = Number(b.dataset.imgIdx);
      renderPdp();
    });
  });

  // Product info header
  document.getElementById("pdp-crumb").textContent = `${p.gender.toUpperCase()} / ${p.productType.toUpperCase()}`;
  document.getElementById("pdp-sku-chip").textContent = `STYLE: ${p.style}`;
  document.getElementById("pdp-title").textContent = p.rawTitle;
  document.getElementById("pdp-price").textContent = formatPKR(p.price);

  const cmpEl = document.getElementById("pdp-compare");
  if (p.compareAtPrice && p.compareAtPrice > p.price) {
    cmpEl.style.display = "inline";
    cmpEl.textContent = formatPKR(p.compareAtPrice);
  } else {
    cmpEl.style.display = "none";
  }

  const inst = Math.round(p.price / 3);
  document.getElementById("pdp-installment").innerHTML = `Or 3 interest-free installments of <strong>${formatPKR(inst)}</strong> with BaadMay`;
  document.getElementById("pdp-color").textContent = p.color;
  document.getElementById("pdp-cut").textContent = p.fitLabel;
  document.getElementById("pdp-fit-note").textContent = `Lama Fit Spec: ${p.note}`;

  // Native "Find My Size" CTA Bar
  const ctaBtn = document.getElementById("open-size-drawer-btn");
  const ctaHeading = document.getElementById("cta-heading");
  const ctaSub = document.getElementById("cta-sub");
  const ctaArrow = document.getElementById("cta-arrow");

  if (profile.hasCalculated) {
    ctaBtn.classList.add("matched");
    const sizePrefix = p.category === "shoes" ? `EU ${recSize}` : `Size ${recSize}`;
    if (rec.recommended.inStock) {
      ctaHeading.textContent = `Your Best Fit: ${sizePrefix} (${rec.recommended.matchPct}% Match)`;
      ctaSub.textContent = `Based on ${cmToFeetInches(profile.heightCm)}, ${profile.weightKg} kg, ${profile.fitPref} preference`;
    } else if (rec.fallback) {
      const fbPrefix = p.category === "shoes" ? `EU ${rec.fallback.size}` : `Size ${rec.fallback.size}`;
      ctaHeading.textContent = `Ideal ${sizePrefix} Sold Out · Closest In-Stock: ${fbPrefix}`;
      ctaSub.textContent = "Click to inspect exact CM difference & alternatives";
    }
    ctaArrow.textContent = "Edit Fit →";
  } else {
    ctaBtn.classList.remove("matched");
    ctaHeading.textContent = t("findMySize");
    ctaSub.textContent = t("findMySizeSub");
    ctaArrow.textContent = "Launch →";
  }

  // Size Pills
  document.getElementById("selected-size-lbl").textContent =
    p.category === "shoes" ? `EU ${state.selectedSize}` : state.selectedSize;

  const pillsEl = document.getElementById("pdp-size-pills");
  pillsEl.innerHTML = p.variants
    .map((v) => {
      const isSel = String(v.size) === String(state.selectedSize);
      const isRec = profile.hasCalculated && String(v.size) === String(recSize);
      const oosClass = !v.available ? "oos" : "";
      const selClass = isSel ? "selected" : "";
      const recClass = isRec ? "is-recommended" : "";
      const label = p.category === "shoes" ? `EU ${v.size}` : v.size;
      return `
        <button type="button"
          class="size-pill ${selClass} ${oosClass} ${recClass}"
          data-size="${v.size}"
          title="${v.available ? "In Stock" : "Out of Stock on pk.lamaretail.com"}">
          ${label}
        </button>
      `;
    })
    .join("");

  pillsEl.querySelectorAll(".size-pill").forEach((pill) => {
    pill.addEventListener("click", () => {
      state.selectedSize = pill.dataset.size;
      renderPdp();
    });
  });

  // Live Links
  document.getElementById("live-product-link").href = p.url;
  document.getElementById("verify-spec-link").href = p.sizeChartUrl;
  document.getElementById("lbl-view-live").textContent = t("viewLiveProduct");
  document.getElementById("lbl-verify-spec").textContent = t("viewSizePage");

  // Official Spec Table
  renderSpecTable(p, profile.hasCalculated ? recSize : null);
}

function renderSpecTable(p, highlightSize) {
  document.getElementById("spec-title").textContent = `Official Lama Garment Specifications — ${p.style} (${p.rawTitle})`;
  const unitToggle = document.getElementById("spec-unit-toggle");
  const tableEl = document.getElementById("spec-table");

  if (p.category === "shoes") {
    unitToggle.style.display = "none";
    document.getElementById("spec-sub").textContent =
      "Official Lama Footwear EU / UK / US & Foot Length (CM) conversion chart from pk.lamaretail.com.";
    const rows = p.shoeChart
      .map((row) => {
        const v = p.variants.find((x) => String(x.size) === String(row.eu));
        const isRec = highlightSize && String(row.eu) === String(highlightSize);
        const stockHtml = !v
          ? `<span class="stock-dot-pill out">Not Listed</span>`
          : v.available
          ? `<span class="stock-dot-pill in">In Stock</span>`
          : `<span class="stock-dot-pill out">Sold Out</span>`;
        return `
          <tr class="${isRec ? "rec-row" : ""}">
            <td>EU ${row.eu}${isRec ? " ✦" : ""}</td>
            <td>${row.cmMin} – ${row.cmMax} cm</td>
            <td>${round1(row.cmMin / 2.54)}" – ${round1(row.cmMax / 2.54)}"</td>
            <td>UK ${row.uk}</td>
            <td>US ${row.us}</td>
            <td>${stockHtml}</td>
          </tr>
        `;
      })
      .join("");
    tableEl.innerHTML = `
      <thead>
        <tr>
          <th>Lama EU Size</th>
          <th>Foot Length (CM)</th>
          <th>Foot Length (IN)</th>
          <th>UK</th>
          <th>US</th>
          <th>PK Live Stock</th>
        </tr>
      </thead>
      <tbody>${rows}</tbody>
    `;
    return;
  }

  unitToggle.style.display = "inline-flex";
  document.getElementById("spec-sub").textContent =
    `Flat-lay measurements parsed directly from pk.lamaretail.com/pages/${p.style.toLowerCase()}. Toggle CM / Inches anytime.`;

  const unit = state.specUnit;
  const cols = p.specColumns;
  const thead = `
    <thead>
      <tr>
        <th>Size (${unit.toUpperCase()})</th>
        ${cols.map((c) => `<th>${escapeHtml(c)}</th>`).join("")}
        <th>PK Live Stock</th>
      </tr>
    </thead>
  `;

  const tbody = p.specs
    .map((sp) => {
      const v = p.variants.find((x) => String(x.size) === String(sp.size));
      const isRec = highlightSize && String(sp.size) === String(highlightSize);
      const stockHtml = !v
        ? `<span class="stock-dot-pill out">N/A</span>`
        : v.available
        ? `<span class="stock-dot-pill in">In Stock</span>`
        : `<span class="stock-dot-pill out">Sold Out</span>`;
      const cells = cols
        .map((c) => {
          const val = sp[unit][c];
          return `<td>${val !== undefined ? val : "—"}</td>`;
        })
        .join("");
      return `
        <tr class="${isRec ? "rec-row" : ""}">
          <td>${sp.size}${isRec ? " ✦" : ""}</td>
          ${cells}
          <td>${stockHtml}</td>
        </tr>
      `;
    })
    .join("");

  tableEl.innerHTML = thead + `<tbody>${tbody}</tbody>`;
}

// ============================================================================
// SLIDE-OVER SIZE FINDER DRAWER
// ============================================================================

function openDrawer() {
  state.drawerOpen = true;
  document.getElementById("drawer-backdrop").classList.add("open");
  const drawer = document.getElementById("size-drawer");
  drawer.classList.add("open");
  drawer.setAttribute("aria-hidden", "false");
  renderDrawer();
}

function closeDrawer() {
  state.drawerOpen = false;
  document.getElementById("drawer-backdrop").classList.remove("open");
  const drawer = document.getElementById("size-drawer");
  drawer.classList.remove("open");
  drawer.setAttribute("aria-hidden", "true");
}

function renderDrawer() {
  const p = getCurrentProduct();
  const profile = getActiveProfileForProduct(p);

  document.getElementById("drawer-title").textContent = `✦ ${t("findMySize")}`;
  const drImg = document.getElementById("dr-img");
  drImg.src = p.image;
  drImg.onerror = () => (drImg.src = fallbackSvgDataUri(p.title));
  document.getElementById("dr-title").textContent = p.rawTitle;
  document.getElementById("dr-sub").textContent = `${p.style} · ${p.fitLabel}`;

  renderDrawerInputs(p, profile);
  renderDrawerResult(p, profile);
}

function renderDrawerInputs(p, profile) {
  const area = document.getElementById("drawer-inputs-area");

  if (p.category === "shoes") {
    const mode = profile.shoeInputMode || "length";
    const chart = p.shoeChart;
    const sys = profile.usualSystem || "uk";
    const sizeOpts = chart
      .map((r) => `<option value="${r[sys]}" ${String(profile.usualSize) === String(r[sys]) ? "selected" : ""}>${sys.toUpperCase()} ${r[sys]} (EU ${r.eu})</option>`)
      .join("");

    area.innerHTML = `
      <div class="segmented" id="dr-shoe-mode">
        <button type="button" class="seg-btn ${mode === "length" ? "active" : ""}" data-val="length">Foot Length (CM)</button>
        <button type="button" class="seg-btn ${mode === "usual" ? "active" : ""}" data-val="usual">My Usual UK / US Size</button>
      </div>

      ${
        mode === "length"
          ? `
        <div class="foot-guide-box">
          <svg width="42" height="42" viewBox="0 0 42 42" fill="none" style="flex-shrink:0;">
            <rect x="2" y="2" width="38" height="38" rx="4" stroke="#111" stroke-width="1.2" fill="#fff"/>
            <path d="M16 32 C13 24 14 14 19 10 C22 8 26 10 26 15 C26 20 24 26 23 32 Z" stroke="#111" stroke-width="1.4" fill="#f3f1ed"/>
            <line x1="31" y1="10" x2="31" y2="32" stroke="#146b44" stroke-width="1.5" stroke-dasharray="2 2"/>
            <line x1="28" y1="10" x2="34" y2="10" stroke="#146b44" stroke-width="1.5"/>
            <line x1="28" y1="32" x2="34" y2="32" stroke="#146b44" stroke-width="1.5"/>
          </svg>
          <div>
            <strong style="color:var(--ink);">How to measure:</strong> Stand with heel against a wall on paper, mark longest toe, and measure in CM.
          </div>
        </div>
        <div class="form-field">
          <div class="field-label-row">
            <span class="field-label">Foot Length</span>
            <span class="field-val" id="dr-foot-val">${round1(profile.footCm)} cm · ${round1(profile.footCm / 2.54)}"</span>
          </div>
          <input type="range" id="dr-foot-slider" min="${p.gender === "woman" ? 21.5 : 24.1}" max="${p.gender === "woman" ? 26.5 : 29.4}" step="0.1" value="${profile.footCm}" />
        </div>
      `
          : `
        <div class="form-field">
          <div class="field-label-row"><span class="field-label">Sizing System</span></div>
          <div class="segmented cols-3" id="dr-usual-sys">
            <button type="button" class="seg-btn ${sys === "uk" ? "active" : ""}" data-val="uk">UK Size</button>
            <button type="button" class="seg-btn ${sys === "us" ? "active" : ""}" data-val="us">US Size</button>
            <button type="button" class="seg-btn ${sys === "eu" ? "active" : ""}" data-val="eu">EU Size</button>
          </div>
        </div>
        <div class="form-field">
          <div class="field-label-row"><span class="field-label">Select Your Usual Size</span></div>
          <select class="select-input" id="dr-usual-select">${sizeOpts}</select>
        </div>
      `
      }

      <div class="form-field">
        <div class="field-label-row"><span class="field-label">Foot Width</span></div>
        <div class="segmented cols-3" id="dr-foot-width">
          <button type="button" class="seg-btn ${profile.footWidth === "narrow" ? "active" : ""}" data-val="narrow">${t("widthNarrow")}</button>
          <button type="button" class="seg-btn ${profile.footWidth === "standard" ? "active" : ""}" data-val="standard">${t("widthStandard")}</button>
          <button type="button" class="seg-btn ${profile.footWidth === "wide" ? "active" : ""}" data-val="wide">${t("widthWide")}</button>
        </div>
      </div>
    `;

    area.querySelectorAll("#dr-shoe-mode .seg-btn").forEach((b) =>
      b.addEventListener("click", () => {
        profile.shoeInputMode = b.dataset.val;
        profile.hasCalculated = true;
        saveProfiles();
        renderDrawer();
      })
    );
    const footSlider = document.getElementById("dr-foot-slider");
    if (footSlider) {
      footSlider.addEventListener("input", () => {
        profile.footCm = Number(footSlider.value);
        profile.hasCalculated = true;
        document.getElementById("dr-foot-val").textContent = `${round1(profile.footCm)} cm · ${round1(profile.footCm / 2.54)}"`;
        saveProfiles();
        renderDrawerResult(p, profile);
      });
    }
    area.querySelectorAll("#dr-usual-sys .seg-btn").forEach((b) =>
      b.addEventListener("click", () => {
        profile.usualSystem = b.dataset.val;
        const midRow = chart[Math.floor(chart.length / 2)];
        profile.usualSize = midRow[profile.usualSystem];
        profile.hasCalculated = true;
        saveProfiles();
        renderDrawer();
      })
    );
    const usualSel = document.getElementById("dr-usual-select");
    if (usualSel) {
      usualSel.addEventListener("change", () => {
        profile.usualSize = usualSel.value;
        profile.hasCalculated = true;
        saveProfiles();
        renderDrawerResult(p, profile);
      });
    }
    area.querySelectorAll("#dr-foot-width .seg-btn").forEach((b) =>
      b.addEventListener("click", () => {
        profile.footWidth = b.dataset.val;
        profile.hasCalculated = true;
        saveProfiles();
        renderDrawer();
      })
    );
    return;
  }

  // APPAREL INPUTS
  const mode = profile.inputMode || "body";
  area.innerHTML = `
    <div class="segmented" id="dr-apparel-mode">
      <button type="button" class="seg-btn ${mode === "body" ? "active" : ""}" data-val="body">${t("modeBody")}</button>
      <button type="button" class="seg-btn ${mode === "measure" ? "active" : ""}" data-val="measure">${t("modeMeasure")}</button>
    </div>

    ${
      mode === "body"
        ? `
      <div class="form-field">
        <div class="field-label-row">
          <span class="field-label">Height</span>
          <span class="field-val" id="dr-h-val">${cmToFeetInches(profile.heightCm)} · ${profile.heightCm} cm</span>
        </div>
        <input type="range" id="dr-h-slider" min="148" max="202" value="${profile.heightCm}" />
      </div>

      <div class="form-field">
        <div class="field-label-row">
          <span class="field-label">Weight</span>
          <span class="field-val" id="dr-w-val">${profile.weightKg} kg · ${kgToLbs(profile.weightKg)} lbs</span>
        </div>
        <input type="range" id="dr-w-slider" min="42" max="125" value="${profile.weightKg}" />
      </div>

      <div class="form-field">
        <div class="field-label-row"><span class="field-label">Body Build</span></div>
        <div class="segmented cols-4" id="dr-shape-seg">
          <button type="button" class="seg-btn ${profile.shape === "slim" ? "active" : ""}" data-val="slim">Lean</button>
          <button type="button" class="seg-btn ${profile.shape === "average" ? "active" : ""}" data-val="average">Average</button>
          <button type="button" class="seg-btn ${profile.shape === "broad" ? "active" : ""}" data-val="broad">Broad</button>
          <button type="button" class="seg-btn ${profile.shape === "curvy" ? "active" : ""}" data-val="curvy">Curvy</button>
        </div>
      </div>
    `
        : p.category === "tops"
        ? `
      <div class="form-field">
        <div class="field-label-row">
          <span class="field-label">Your Favorite Shirt Flat Chest (Armpit to Armpit)</span>
          <span class="field-val" id="dr-fchest-val">${profile.flatChestCm} cm · ${round1(profile.flatChestCm / 2.54)}"</span>
        </div>
        <input type="range" id="dr-fchest-slider" min="44" max="74" step="0.5" value="${profile.flatChestCm}" />
        <div style="font-size:11px; color:var(--ink-muted); margin-top:4px;">
          Lay your best-fitting top flat and measure across chest under sleeves — directly matched to Lama's CM table.
        </div>
      </div>
    `
        : `
      <div class="form-field">
        <div class="field-label-row">
          <span class="field-label">Your Jeans / Trouser Waist</span>
          <span class="field-val" id="dr-waist-val">${profile.waistIn}" · ${round1(profile.waistIn * 2.54)} cm</span>
        </div>
        <input type="range" id="dr-waist-slider" min="24" max="44" step="0.5" value="${profile.waistIn}" />
      </div>
      <div class="form-field">
        <div class="field-label-row">
          <span class="field-label">Hip Circumference (Optional)</span>
          <span class="field-val" id="dr-hip-val">${profile.hipIn}" · ${round1(profile.hipIn * 2.54)} cm</span>
        </div>
        <input type="range" id="dr-hip-slider" min="32" max="52" step="0.5" value="${profile.hipIn}" />
      </div>
    `
    }

    <div class="form-field" style="margin-bottom:0;">
      <div class="field-label-row"><span class="field-label">Fit Preference</span></div>
      <div class="segmented cols-3" id="dr-fit-seg">
        <button type="button" class="seg-btn ${profile.fitPref === "slim" ? "active" : ""}" data-val="slim">${t("fitSlim")}</button>
        <button type="button" class="seg-btn ${profile.fitPref === "regular" ? "active" : ""}" data-val="regular">${t("fitRegular")}</button>
        <button type="button" class="seg-btn ${profile.fitPref === "oversized" ? "active" : ""}" data-val="oversized">${t("fitOversized")}</button>
      </div>
    </div>
  `;

  area.querySelectorAll("#dr-apparel-mode .seg-btn").forEach((b) =>
    b.addEventListener("click", () => {
      profile.inputMode = b.dataset.val;
      profile.hasCalculated = true;
      saveProfiles();
      renderDrawer();
    })
  );

  const hSlider = document.getElementById("dr-h-slider");
  if (hSlider) {
    hSlider.addEventListener("input", () => {
      profile.heightCm = Number(hSlider.value);
      profile.hasCalculated = true;
      document.getElementById("dr-h-val").textContent = `${cmToFeetInches(profile.heightCm)} · ${profile.heightCm} cm`;
      saveProfiles();
      renderDrawerResult(p, profile);
    });
  }

  const wSlider = document.getElementById("dr-w-slider");
  if (wSlider) {
    wSlider.addEventListener("input", () => {
      profile.weightKg = Number(wSlider.value);
      profile.hasCalculated = true;
      document.getElementById("dr-w-val").textContent = `${profile.weightKg} kg · ${kgToLbs(profile.weightKg)} lbs`;
      saveProfiles();
      renderDrawerResult(p, profile);
    });
  }

  area.querySelectorAll("#dr-shape-seg .seg-btn").forEach((b) =>
    b.addEventListener("click", () => {
      profile.shape = b.dataset.val;
      profile.hasCalculated = true;
      saveProfiles();
      renderDrawer();
    })
  );

  const fcSlider = document.getElementById("dr-fchest-slider");
  if (fcSlider) {
    fcSlider.addEventListener("input", () => {
      profile.flatChestCm = Number(fcSlider.value);
      profile.hasCalculated = true;
      document.getElementById("dr-fchest-val").textContent = `${profile.flatChestCm} cm · ${round1(profile.flatChestCm / 2.54)}"`;
      saveProfiles();
      renderDrawerResult(p, profile);
    });
  }

  const waSlider = document.getElementById("dr-waist-slider");
  if (waSlider) {
    waSlider.addEventListener("input", () => {
      profile.waistIn = Number(waSlider.value);
      profile.hasCalculated = true;
      document.getElementById("dr-waist-val").textContent = `${profile.waistIn}" · ${round1(profile.waistIn * 2.54)} cm`;
      saveProfiles();
      renderDrawerResult(p, profile);
    });
  }

  const hipSlider = document.getElementById("dr-hip-slider");
  if (hipSlider) {
    hipSlider.addEventListener("input", () => {
      profile.hipIn = Number(hipSlider.value);
      profile.hasCalculated = true;
      document.getElementById("dr-hip-val").textContent = `${profile.hipIn}" · ${round1(profile.hipIn * 2.54)} cm`;
      saveProfiles();
      renderDrawerResult(p, profile);
    });
  }

  area.querySelectorAll("#dr-fit-seg .seg-btn").forEach((b) =>
    b.addEventListener("click", () => {
      profile.fitPref = b.dataset.val;
      profile.hasCalculated = true;
      saveProfiles();
      renderDrawer();
    })
  );
}

function renderDrawerResult(p, profile) {
  const res = SizeEngine.recommend(p, profile);
  const best = res.recommended;
  const sizeDisp = p.category === "shoes" ? `EU ${best.size}` : best.size;

  const idx = res.allScores.findIndex((s) => String(s.size) === String(best.size));
  const prev = idx > 0 ? res.allScores[idx - 1] : null;
  const next = idx < res.allScores.length - 1 ? res.allScores[idx + 1] : null;

  const adjHtml = [
    prev
      ? `<div class="adj-box"><div class="adj-size">${p.category === "shoes" ? "EU " : ""}${prev.size}</div><div class="adj-desc">Snugger · ${prev.inStock ? "In Stock" : "Sold Out"}</div></div>`
      : `<div class="adj-box" style="opacity:0.45;"><div class="adj-size">—</div><div class="adj-desc">Smallest Size</div></div>`,
    `<div class="adj-box is-best"><div class="adj-size">${sizeDisp}</div><div class="adj-desc">Best Fit (${best.matchPct}%)</div></div>`,
    next
      ? `<div class="adj-box"><div class="adj-size">${p.category === "shoes" ? "EU " : ""}${next.size}</div><div class="adj-desc">Roomier · ${next.inStock ? "In Stock" : "Sold Out"}</div></div>`
      : `<div class="adj-box" style="opacity:0.45;"><div class="adj-size">—</div><div class="adj-desc">Largest Size</div></div>`,
  ].join("");

  const zonesHtml = res.zones
    .map((z) => {
      const statusText = t(z.status);
      const isWarn = z.status !== "fitPerfect" && z.status !== "fitComfort";
      return `
        <div>
          <div class="zone-head">
            <span class="zone-name">${z.label}</span>
            <span class="zone-val">${z.value}</span>
          </div>
          <div class="gauge-track">
            <div class="gauge-center"></div>
            <div class="gauge-pin" style="left:${z.position}%;"></div>
          </div>
          <div class="gauge-labels">
            <span>Snug</span>
            <span class="zone-status-pill ${isWarn ? "warn" : ""}">${statusText}</span>
            <span>Roomy</span>
          </div>
        </div>
      `;
    })
    .join("");

  const fbIdx = res.fallback
    ? res.allScores.findIndex((s) => String(s.size) === String(res.fallback.size))
    : -1;

  const oosHtml =
    !best.inStock && res.fallback
      ? `
      <div class="oos-alert">
        <strong>${t("oosFallbackTitle")} ${p.category === "shoes" ? "EU " : ""}${res.fallback.size} (${res.fallback.matchPct}% match)</strong>
        ${
          p.category === "shoes"
            ? `EU ${best.size} is sold out right now; EU ${res.fallback.size} is the nearest available size on pk.lamaretail.com.`
            : `Size ${best.size} is currently sold out; Size ${res.fallback.size} is available in stock now (${fbIdx > idx ? "slightly roomier" : "slightly snugger"} fit).`
        }
      </div>
    `
      : "";

  document.getElementById("drawer-result-card").innerHTML = `
    <div class="result-top">
      <div>
        <div class="res-kicker">${t("recommended")}</div>
        <div class="res-size-big">${sizeDisp}</div>
      </div>
      <div class="res-right">
        <div class="match-badge">${best.matchPct}% ${t("bestMatch")}</div>
        <div class="res-stock-line ${best.inStock ? "" : "oos"}">
          ${best.inStock ? "● " + t("inStock") : "○ " + t("outOfStock")}
        </div>
      </div>
    </div>
    <div class="result-body">
      ${oosHtml}
      <div class="source-caption">${res.sourceDesc}</div>
      <div class="zone-list">${zonesHtml}</div>
      <div class="adj-strip">${adjHtml}</div>
    </div>
  `;

  const applySize = best.inStock ? best.size : res.fallback ? res.fallback.size : best.size;
  const applyLabel = p.category === "shoes" ? `EU ${applySize}` : `Size ${applySize}`;
  const applyBtn = document.getElementById("apply-size-btn");
  applyBtn.textContent = `Apply ${applyLabel} on Product`;
  applyBtn.dataset.applySize = applySize;
}

// ============================================================================
// TAB 2: MY LAMA FIT PASSPORT
// ============================================================================

function renderPassport() {
  const g = state.passportGender;
  const prof = state.profiles[g];
  const body = SizeEngine.estimateBody(prof);

  document.querySelectorAll("#pp-gender-seg .seg-btn").forEach((b) =>
    b.classList.toggle("active", b.dataset.gender === g)
  );
  document.getElementById("pp-height-slider").value = prof.heightCm;
  document.getElementById("pp-height-readout").textContent = `${cmToFeetInches(prof.heightCm)} · ${prof.heightCm} cm`;

  document.getElementById("pp-weight-slider").value = prof.weightKg;
  document.getElementById("pp-weight-readout").textContent = `${prof.weightKg} kg · ${kgToLbs(prof.weightKg)} lbs`;

  document.getElementById("pp-foot-slider").value = prof.footCm;
  document.getElementById("pp-foot-readout").textContent = `${round1(prof.footCm)} cm · ${round1(prof.footCm / 2.54)}"`;

  document.querySelectorAll("#pp-shape-seg .seg-btn").forEach((b) =>
    b.classList.toggle("active", b.dataset.shape === prof.shape)
  );
  document.querySelectorAll("#pp-fit-seg .seg-btn").forEach((b) =>
    b.classList.toggle("active", b.dataset.fit === prof.fitPref)
  );
  document.querySelectorAll("#pp-width-seg .seg-btn").forEach((b) =>
    b.classList.toggle("active", b.dataset.width === prof.footWidth)
  );

  const items = LAMA_PRODUCTS.filter((p) => p.gender === g);
  const scoredItems = items.map((p) => ({
    product: p,
    rec: SizeEngine.recommend(p, { ...prof, inputMode: "body", shoeInputMode: "length" }),
  }));

  const firstTop = scoredItems.find((x) => x.product.category === "tops");
  const firstBot = scoredItems.find((x) => x.product.category === "bottoms");
  const firstShoe = scoredItems.find((x) => x.product.category === "shoes");

  document.getElementById("pp-summary-heading").textContent =
    `${g === "woman" ? "Woman" : "Man"} · ${cmToFeetInches(prof.heightCm)} · ${prof.weightKg} kg · ${prof.fitPref.toUpperCase()} FIT`;
  document.getElementById("pp-summary-body").textContent =
    `Est. Body Chest: ${body.chestCm} cm · Waist: ${body.waistIn}" (${body.waistCm} cm) · Hip: ${body.hipCm} cm · Foot: ${round1(prof.footCm)} cm`;

  document.getElementById("pp-quick-top").textContent = firstTop ? firstTop.rec.recommended.size : "—";
  document.getElementById("pp-quick-bottom").textContent = firstBot ? firstBot.rec.recommended.size : "—";
  document.getElementById("pp-quick-shoe").textContent = firstShoe ? `EU ${firstShoe.rec.recommended.size}` : "—";

  const grid = document.getElementById("passport-grid");
  grid.innerHTML = scoredItems
    .map(({ product: p, rec }) => {
      const r = rec.recommended;
      const szText = p.category === "shoes" ? `EU ${r.size}` : `Size ${r.size}`;
      const stockTag = r.inStock
        ? `<span style="color:#7ee2b0;">In Stock</span>`
        : `<span style="color:#f6b26b;">Sold Out · Try ${rec.fallback ? rec.fallback.size : "Notify"}</span>`;
      return `
        <article class="p-card">
          <div class="p-card-img-wrap">
            <img src="${p.image}" alt="${escapeHtml(p.title)}" onerror="this.src='${fallbackSvgDataUri(p.title)}'" />
            <div class="p-card-fit-chip">
              <span>YOUR FIT: <span class="sz">${szText}</span></span>
              <span>${r.matchPct}% · ${stockTag}</span>
            </div>
          </div>
          <div class="p-card-body">
            <div class="p-card-sku">${p.style} · ${p.productType}</div>
            <div class="p-card-title">${escapeHtml(p.rawTitle)}</div>
            <div class="p-card-sub">${p.fitLabel}</div>
            <div class="p-card-foot">
              <span class="p-card-price">${formatPKR(p.price)}</span>
              <button type="button" class="p-card-btn" data-jump-style="${p.style}">Inspect Fit →</button>
            </div>
          </div>
        </article>
      `;
    })
    .join("");

  grid.querySelectorAll(".p-card-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      prof.hasCalculated = true;
      saveProfiles();
      state.filter = "all";
      updateFilterPills();
      switchTab("pdp");
      selectProduct(btn.dataset.jumpStyle);
    });
  });
}

// ============================================================================
// TAB 3: FOR LAMA TEAM — INTERACTIVE ROI & OWNER CARD
// ============================================================================

function updateRoi() {
  const orders = Number(document.getElementById("roi-orders").value);
  const aov = Number(document.getElementById("roi-aov").value);
  const retPct = Number(document.getElementById("roi-ret").value);
  const cost = Number(document.getElementById("roi-cost").value);
  const redPct = Number(document.getElementById("roi-red").value);

  document.getElementById("roi-orders-val").textContent = orders.toLocaleString("en-PK");
  document.getElementById("roi-aov-val").textContent = formatPKR(aov);
  document.getElementById("roi-ret-val").textContent = `${retPct}%`;
  document.getElementById("roi-cost-val").textContent = formatPKR(cost);
  document.getElementById("roi-red-val").textContent = `${redPct}%`;

  const monthlyReturns = orders * (retPct / 100);
  const sizeReturns = monthlyReturns * 0.55;
  const exchangesAvoided = Math.round(sizeReturns * (redPct / 100));
  const monthlySavings = exchangesAvoided * cost;
  const annualSavings = monthlySavings * 12;
  const monthlyConvLift = Math.round(orders * aov * 0.02);

  document.getElementById("roi-annual-savings").textContent = `${formatPKR(annualSavings)} / yr`;
  document.getElementById("roi-monthly-savings").textContent = formatPKR(monthlySavings);
  document.getElementById("roi-exchanges-saved").textContent = `${exchangesAvoided.toLocaleString("en-PK")} / mo`;
  document.getElementById("roi-conv-lift").textContent = `+Rs. ${(monthlyConvLift / 1000000).toFixed(2)}M / mo`;
}

function renderOwnerCard() {
  document.getElementById("owner-name").textContent = PORTFOLIO_OWNER.name;
  document.getElementById("owner-meta").textContent = `${PORTFOLIO_OWNER.role} · ${PORTFOLIO_OWNER.city}`;
  const linksEl = document.getElementById("owner-links");
  linksEl.innerHTML = `
    <a class="btn-secondary" href="mailto:${PORTFOLIO_OWNER.email}">${PORTFOLIO_OWNER.email}</a>
    <a class="btn-secondary" href="${PORTFOLIO_OWNER.linkedin}" target="_blank" rel="noopener">LinkedIn ↗</a>
  `;
}

// ============================================================================
// NAVIGATION & EVENT WIRING
// ============================================================================

function switchTab(tabName) {
  state.activeTab = tabName;
  document.querySelectorAll(".nav-tab").forEach((b) =>
    b.classList.toggle("active", b.dataset.tab === tabName)
  );
  document.querySelectorAll(".tab-panel").forEach((p) =>
    p.classList.toggle("active", p.id === `panel-${tabName}`)
  );
  if (tabName === "passport") renderPassport();
  if (tabName === "pitch") updateRoi();
}

function updateFilterPills() {
  document.querySelectorAll("#pdp-filters .filter-pill").forEach((b) =>
    b.classList.toggle("active", b.dataset.filter === state.filter)
  );
}

function init() {
  // Nav tabs
  document.querySelectorAll(".nav-tab").forEach((btn) => {
    btn.addEventListener("click", () => switchTab(btn.dataset.tab));
  });

  // Catalog filters
  document.querySelectorAll("#pdp-filters .filter-pill").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.filter = btn.dataset.filter;
      updateFilterPills();
      renderProductRail();
      const firstInGroup = LAMA_PRODUCTS.find((p) => {
        if (state.filter === "all") return true;
        if (state.filter === "shoes") return p.category === "shoes";
        return p.bucket === state.filter;
      });
      if (firstInGroup) selectProduct(firstInGroup.style);
    });
  });

  // Spec CM / IN toggle
  document.querySelectorAll("#spec-unit-toggle .unit-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.specUnit = btn.dataset.unit;
      document.querySelectorAll("#spec-unit-toggle .unit-btn").forEach((x) => x.classList.toggle("active", x === btn));
      renderPdp();
    });
  });

  // PDP buttons
  document.getElementById("open-size-drawer-btn").addEventListener("click", openDrawer);
  document.getElementById("close-drawer-btn").addEventListener("click", closeDrawer);
  document.getElementById("drawer-backdrop").addEventListener("click", closeDrawer);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && state.drawerOpen) closeDrawer();
  });

  document.getElementById("jump-spec-btn").addEventListener("click", () => {
    document.getElementById("spec-section").scrollIntoView({ behavior: "smooth" });
  });

  document.getElementById("mock-add-bag-btn").addEventListener("click", () => {
    const p = getCurrentProduct();
    const v = p.variants.find((x) => String(x.size) === String(state.selectedSize));
    if (v && !v.available) {
      showToast(`Size ${state.selectedSize} is Sold Out on pk.lamaretail.com — try Find My Size for closest in-stock fit!`);
      return;
    }
    showToast(`Added ${p.rawTitle} (${p.category === "shoes" ? "EU " : "Size "}${state.selectedSize}) to Demo Bag!`);
  });

  document.getElementById("apply-size-btn").addEventListener("click", (e) => {
    const p = getCurrentProduct();
    const prof = getActiveProfileForProduct(p);
    prof.hasCalculated = true;
    saveProfiles();
    state.selectedSize = e.currentTarget.dataset.applySize;
    closeDrawer();
    renderPdp();
    showToast(`${t("passportSaved")} · Selected ${p.category === "shoes" ? "EU " : "Size "}${state.selectedSize}`);
  });

  // Passport controls
  document.querySelectorAll("#pp-gender-seg .seg-btn").forEach((b) =>
    b.addEventListener("click", () => {
      state.passportGender = b.dataset.gender;
      renderPassport();
    })
  );
  document.getElementById("pp-height-slider").addEventListener("input", (e) => {
    state.profiles[state.passportGender].heightCm = Number(e.target.value);
    state.profiles[state.passportGender].hasCalculated = true;
    saveProfiles();
    renderPassport();
  });
  document.getElementById("pp-weight-slider").addEventListener("input", (e) => {
    state.profiles[state.passportGender].weightKg = Number(e.target.value);
    state.profiles[state.passportGender].hasCalculated = true;
    saveProfiles();
    renderPassport();
  });
  document.getElementById("pp-foot-slider").addEventListener("input", (e) => {
    state.profiles[state.passportGender].footCm = Number(e.target.value);
    state.profiles[state.passportGender].hasCalculated = true;
    saveProfiles();
    renderPassport();
  });
  document.querySelectorAll("#pp-shape-seg .seg-btn").forEach((b) =>
    b.addEventListener("click", () => {
      state.profiles[state.passportGender].shape = b.dataset.shape;
      state.profiles[state.passportGender].hasCalculated = true;
      saveProfiles();
      renderPassport();
    })
  );
  document.querySelectorAll("#pp-fit-seg .seg-btn").forEach((b) =>
    b.addEventListener("click", () => {
      state.profiles[state.passportGender].fitPref = b.dataset.fit;
      state.profiles[state.passportGender].hasCalculated = true;
      saveProfiles();
      renderPassport();
    })
  );
  document.querySelectorAll("#pp-width-seg .seg-btn").forEach((b) =>
    b.addEventListener("click", () => {
      state.profiles[state.passportGender].footWidth = b.dataset.width;
      state.profiles[state.passportGender].hasCalculated = true;
      saveProfiles();
      renderPassport();
    })
  );

  // Pitch ROI sliders & buttons
  ["roi-orders", "roi-aov", "roi-ret", "roi-cost", "roi-red"].forEach((id) => {
    document.getElementById(id).addEventListener("input", updateRoi);
  });
  document.getElementById("jump-demo-from-pitch").addEventListener("click", () => switchTab("pdp"));
  document.getElementById("copy-shopify-btn").addEventListener("click", () => {
    const code = document.getElementById("shopify-code-block").textContent;
    if (navigator.clipboard) {
      navigator.clipboard.writeText(code).then(() => showToast("Shopify Liquid snippet copied!"));
    } else {
      showToast("Select and copy the snippet above.");
    }
  });

  // Initial render
  renderOwnerCard();
  updateRoi();
  selectProduct(LAMA_PRODUCTS[0].style);
}

document.addEventListener("DOMContentLoaded", init);
