// ============================================================================
// LAMA SIZE INTELLIGENCE ENGINE
// Garment-spec + anthropometric sizing algorithm for LAMA Retail
// Uses verified flat-lay CM tables from pk.lamaretail.com/pages/{style}
// ============================================================================

const LABELS = {
  brandSub: "SIZE INTELLIGENCE · DEMO",
  tabPdp: "Live Storefront Demo",
  tabPassport: "My Fit Passport",
  tabPitch: "For LAMA Team (ROI)",
  findMySize: "Find My Lama Size",
  findMySizeSub: "Takes 15 sec · Real garment specs",
  bestMatch: "Best Fit Match",
  recommended: "Recommended Size",
  inStock: "In Stock on pk.lamaretail.com",
  outOfStock: "Currently Sold Out",
  viewLiveProduct: "View Live on pk.lamaretail.com",
  viewSizePage: "Verify Official Lama Spec Page",
  modeBody: "Height & Weight",
  modeMeasure: "Exact Measurements",
  fitSlim: "Fitted / Slim",
  fitRegular: "Regular (Intended)",
  fitOversized: "Relaxed / Loose",
  widthNarrow: "Narrow",
  widthStandard: "Standard",
  widthWide: "Wide",
  fitPerfect: "Ideal Fit",
  fitComfort: "Comfortable Ease",
  fitSnug: "Slightly Snug",
  fitRoomy: "Relaxed / Roomy",
  fitTight: "Tight — Consider Sizing Up",
  fitLoose: "Very Loose — Consider Sizing Down",
  oosFallbackTitle: "Recommended size is Sold Out — Smart Alternative:",
  passportSaved: "Saved to your Lama Fit Passport",
};

const SizeEngine = {
  /**
   * Estimate body circumferences (in cm) from height, weight, gender, and body build.
   */
  estimateBody(profile) {
    const gender = profile.gender || "man";
    const heightCm = Number(profile.heightCm) || (gender === "woman" ? 164 : 176);
    const weightKg = Number(profile.weightKg) || (gender === "woman" ? 58 : 74);
    const shape = profile.shape || "average"; // slim | average | broad | curvy

    let chestOffset = 0;
    let waistOffset = 0;
    let hipOffset = 0;

    if (shape === "slim") {
      chestOffset = -2.5;
      waistOffset = -3.0;
      hipOffset = -2.5;
    } else if (shape === "broad") {
      chestOffset = 2.5;
      waistOffset = 2.0;
      hipOffset = 1.5;
    } else if (shape === "curvy") {
      chestOffset = 3.0;
      waistOffset = 1.5;
      hipOffset = 5.0;
    }

    let bodyChestCm, bodyWaistCm, bodyHipCm;
    if (gender === "woman") {
      bodyChestCm = 50.0 + 0.68 * weightKg - 0.04 * (heightCm - 164) + chestOffset;
      bodyWaistCm = 35.5 + 0.64 * weightKg - 0.09 * (heightCm - 164) + waistOffset;
      bodyHipCm = 56.0 + 0.70 * weightKg - 0.05 * (heightCm - 164) + hipOffset;
    } else {
      bodyChestCm = 61.0 + 0.50 * weightKg + 0.04 * (heightCm - 175) + chestOffset;
      bodyWaistCm = 45.0 + 0.50 * weightKg - 0.08 * (heightCm - 175) + waistOffset;
      bodyHipCm = 58.0 + 0.52 * weightKg + 0.06 * (heightCm - 175) + hipOffset;
    }

    bodyChestCm = Math.max(74, Math.min(136, bodyChestCm));
    bodyWaistCm = Math.max(58, Math.min(126, bodyWaistCm));
    bodyHipCm = Math.max(80, Math.min(140, bodyHipCm));

    return {
      heightCm,
      weightKg,
      chestCm: round1(bodyChestCm),
      halfChestCm: round1(bodyChestCm / 2),
      waistCm: round1(bodyWaistCm),
      halfWaistCm: round1(bodyWaistCm / 2),
      waistIn: round1(bodyWaistCm / 2.54),
      hipCm: round1(bodyHipCm),
      halfHipCm: round1(bodyHipCm / 2),
    };
  },

  /**
   * Find first matching column value from a spec row's CM table.
   */
  getSpecVal(specRow, patterns) {
    if (!specRow || !specRow.cm) return null;
    const keys = Object.keys(specRow.cm);
    for (const pat of patterns) {
      const found = keys.find((k) => k.includes(pat));
      if (found && typeof specRow.cm[found] === "number" && specRow.cm[found] > 0) {
        return specRow.cm[found];
      }
    }
    return null;
  },

  /**
   * Main recommendation dispatcher for tops, bottoms, and shoes.
   */
  recommend(product, profile) {
    if (product.category === "shoes") {
      return this.recommendShoe(product, profile);
    }
    if (product.category === "bottoms") {
      return this.recommendBottom(product, profile);
    }
    return this.recommendTop(product, profile);
  },

  /**
   * TOPS (Sweaters, Pullovers, Hoodies, Puffer Jackets, Shirts, Shackets, Cardigans)
   */
  recommendTop(product, profile) {
    const body = this.estimateBody({ ...profile, gender: product.gender });
    const fitPref = profile.fitPref || "regular";
    const prefShiftCm = fitPref === "slim" ? -2.2 : fitPref === "oversized" ? 2.6 : 0;

    let targetFlatChestCm;
    let sourceDesc;

    if (profile.inputMode === "measure" && Number(profile.flatChestCm) > 0) {
      targetFlatChestCm = Number(profile.flatChestCm) + (fitPref === "slim" ? -1.5 : fitPref === "oversized" ? 2.0 : 0);
      sourceDesc = `Direct garment comparison (${round1(Number(profile.flatChestCm))} cm flat chest)`;
    } else if (profile.inputMode === "measure" && Number(profile.bodyChestCm) > 0) {
      const halfBody = Number(profile.bodyChestCm) / 2;
      targetFlatChestCm = halfBody + (product.easeCm || 10) + prefShiftCm;
      sourceDesc = `Body chest ${round1(Number(profile.bodyChestCm))} cm + ${product.fitLabel} ease`;
    } else {
      targetFlatChestCm = body.halfChestCm + (product.easeCm || 10) + prefShiftCm;
      sourceDesc = `Estimated body chest ${body.chestCm} cm + ${product.fitLabel} ease`;
    }

    const scored = product.specs.map((sp) => {
      const garmentChest = this.getSpecVal(sp, ["CHEST"]);
      const garmentLen = this.getSpecVal(sp, ["FRONT LENGTH", "TOTAL LENGTH", "LENGTH"]);
      const garmentShoulder = this.getSpecVal(sp, ["SHOULDER"]);
      const variant = product.variants.find((v) => v.size === sp.size);
      const inStock = variant ? Boolean(variant.available) : false;
      const existsInStore = Boolean(variant);

      const diffChest = garmentChest - targetFlatChestCm;
      const chestPenalty = diffChest < 0 ? Math.abs(diffChest) * 1.25 : Math.abs(diffChest) * 0.95;

      const idealLen = product.gender === "woman"
        ? 57 + (body.heightCm - 160) * 0.35
        : 64 + (body.heightCm - 170) * 0.35;
      const lenDiff = garmentLen ? garmentLen - idealLen : 0;
      const lenPenalty = garmentLen ? Math.max(0, Math.abs(lenDiff) - 4) * 0.18 : 0;

      const totalPenalty = chestPenalty + lenPenalty;
      const matchPct = Math.round(Math.max(58, Math.min(98, 98 - totalPenalty * 4.2)));

      return {
        size: sp.size,
        spec: sp,
        inStock,
        existsInStore,
        diffChest: round1(diffChest),
        garmentChest,
        garmentLen,
        garmentShoulder,
        lenDiff: round1(lenDiff),
        penalty: totalPenalty,
        matchPct,
        fitFeel: this.classifyDelta(diffChest, 1.8, 3.8),
      };
    });

    const validCandidates = scored.filter((s) => s.existsInStore);
    const pool = validCandidates.length ? validCandidates : scored;
    const sorted = [...pool].sort((a, b) => a.penalty - b.penalty);
    const best = sorted[0];

    let fallback = null;
    if (!best.inStock) {
      const inStockSorted = sorted.filter((s) => s.inStock);
      if (inStockSorted.length) {
        fallback = inStockSorted[0];
      }
    }

    const zones = [
      {
        label: "Chest / Torso",
        value: `${best.garmentChest} cm flat (${round1(best.garmentChest / 2.54)}")`,
        status: best.fitFeel,
        position: this.deltaToGauge(best.diffChest, 5),
      },
      {
        label: best.garmentShoulder ? "Shoulder Drop" : "Garment Ease",
        value: best.garmentShoulder
          ? `${best.garmentShoulder} cm (${round1(best.garmentShoulder / 2.54)}")`
          : `+${round1(best.garmentChest - body.halfChestCm)} cm flat ease`,
        status: this.classifyDelta(best.diffChest * 0.85, 2.0, 4.0),
        position: this.deltaToGauge((best.garmentChest - body.halfChestCm) - (product.easeCm || 10), 5),
      },
      {
        label: "Length vs Height",
        value: best.garmentLen ? `${best.garmentLen} cm (${round1(best.garmentLen / 2.54)}")` : "Standard",
        status: this.classifyLengthDelta(best.lenDiff),
        position: this.deltaToGauge(best.lenDiff * 0.5, 5),
      },
    ];

    return {
      type: "tops",
      recommended: best,
      fallback,
      allScores: scored,
      body,
      targetText: `Target flat chest: ${round1(targetFlatChestCm)} cm`,
      sourceDesc,
      zones,
    };
  },

  /**
   * BOTTOMS (Pants, Trousers, Slacks, Chinos, Wide-Leg)
   */
  recommendBottom(product, profile) {
    const body = this.estimateBody({ ...profile, gender: product.gender });
    const fitPref = profile.fitPref || "regular";
    const prefShiftCm = fitPref === "slim" ? -1.0 : fitPref === "oversized" ? 1.5 : 0;

    let userHalfWaistCm;
    let userHalfHipCm = body.halfHipCm;
    let sourceDesc;

    if (profile.inputMode === "measure" && Number(profile.waistIn) > 0) {
      const waistFullCm = Number(profile.waistIn) * 2.54;
      userHalfWaistCm = waistFullCm / 2;
      sourceDesc = `Direct waist ${round1(Number(profile.waistIn))}" (${round1(waistFullCm)} cm)`;
      if (Number(profile.hipIn) > 0) {
        userHalfHipCm = (Number(profile.hipIn) * 2.54) / 2;
      }
    } else {
      userHalfWaistCm = body.halfWaistCm;
      sourceDesc = `Estimated waist ${body.waistIn}" (${body.waistCm} cm) · Hip ${body.hipCm} cm`;
    }

    const targetFlatWaistCm = userHalfWaistCm + (product.waistEaseCm || 0.5) + prefShiftCm;

    const scored = product.specs.map((sp) => {
      const garmentWaist = this.getSpecVal(sp, ["WAIST", "W/B"]);
      const rawHip = this.getSpecVal(sp, ["HIP"]);
      const garmentHalfHip = rawHip ? (product.hipMode === "full" || rawHip > 80 ? rawHip / 2 : rawHip) : null;
      const garmentOutseam = this.getSpecVal(sp, ["OUTSEAM", "LENGTH", "INSEAM"]);

      const variant = product.variants.find((v) => v.size === sp.size);
      const inStock = variant ? Boolean(variant.available) : false;
      const existsInStore = Boolean(variant);

      const diffWaist = garmentWaist - targetFlatWaistCm;
      const isElastic = product.stretch === "elastic_waist" || product.stretch === "drawstring";
      const tightMult = isElastic ? 1.15 : 1.5;
      const waistPenalty = diffWaist < 0 ? Math.abs(diffWaist) * tightMult : Math.abs(diffWaist) * 1.05;

      let hipPenalty = 0;
      let hipEase = 0;
      if (garmentHalfHip) {
        hipEase = garmentHalfHip - userHalfHipCm;
        if (hipEase < 0.5) {
          hipPenalty = Math.abs(hipEase - 0.5) * 0.9;
        }
      }

      const totalPenalty = waistPenalty + hipPenalty;
      const matchPct = Math.round(Math.max(58, Math.min(98, 98 - totalPenalty * 5.2)));

      const isInseam = sp.cm && Object.keys(sp.cm).some((k) => k.includes("INSEAM"));
      const idealLen = isInseam
        ? (product.gender === "woman" ? 73 + (body.heightCm - 164) * 0.45 : 77 + (body.heightCm - 175) * 0.48)
        : (product.gender === "woman" ? 100 + (body.heightCm - 164) * 0.55 : 106 + (body.heightCm - 175) * 0.58);
      const lenDiff = garmentOutseam ? garmentOutseam - idealLen : 0;

      return {
        size: sp.size,
        spec: sp,
        inStock,
        existsInStore,
        diffWaist: round1(diffWaist),
        garmentWaist,
        garmentHalfHip: garmentHalfHip ? round1(garmentHalfHip) : null,
        hipEase: round1(hipEase),
        garmentOutseam,
        lenDiff: round1(lenDiff),
        penalty: totalPenalty,
        matchPct,
        fitFeel: this.classifyDelta(diffWaist, 1.3, 2.8),
      };
    });

    const validCandidates = scored.filter((s) => s.existsInStore);
    const pool = validCandidates.length ? validCandidates : scored;
    const sorted = [...pool].sort((a, b) => a.penalty - b.penalty);
    const best = sorted[0];

    let fallback = null;
    if (!best.inStock) {
      const inStockSorted = sorted.filter((s) => s.inStock);
      if (inStockSorted.length) fallback = inStockSorted[0];
    }

    const zones = [
      {
        label: product.stretch === "elastic_waist" ? "Waistband (Relaxed)" : "Waist Fit",
        value: `${best.garmentWaist} cm flat (${round1((best.garmentWaist * 2) / 2.54)}" full)`,
        status: best.fitFeel,
        position: this.deltaToGauge(best.diffWaist, 4),
      },
      {
        label: "Hip & Thigh Ease",
        value: best.garmentHalfHip ? `${best.garmentHalfHip} cm flat` : "Relaxed Cut",
        status: best.hipEase < 0 ? "fitSnug" : best.hipEase > 7 ? "fitRoomy" : "fitPerfect",
        position: this.deltaToGauge((best.hipEase - 3) * 0.6, 5),
      },
      {
        label: "Trouser Length",
        value: best.garmentOutseam ? `${best.garmentOutseam} cm (${round1(best.garmentOutseam / 2.54)}")` : "Standard",
        status: this.classifyLengthDelta(best.lenDiff),
        position: this.deltaToGauge(best.lenDiff * 0.45, 5),
      },
    ];

    return {
      type: "bottoms",
      recommended: best,
      fallback,
      allScores: scored,
      body,
      targetText: `Target flat waist: ${round1(targetFlatWaistCm)} cm`,
      sourceDesc,
      zones,
    };
  },

  /**
   * SHOES (Exact Lama Foot-Length CM / UK / US -> EU Chart)
   */
  recommendShoe(product, profile) {
    const chart = product.shoeChart || LAMA_SHOE_CHARTS[product.gender];
    const footWidth = profile.footWidth || "standard";
    let targetCm;
    let sourceDesc;

    if (profile.shoeInputMode === "usual" && profile.usualSize) {
      const sys = profile.usualSystem || "uk";
      const row = chart.find((r) => String(r[sys]) === String(profile.usualSize));
      if (row) {
        targetCm = (row.cmMin + row.cmMax) / 2;
        sourceDesc = `Converted from ${sys.toUpperCase()} ${profile.usualSize} (${row.cmMin}–${row.cmMax} cm)`;
      } else {
        targetCm = product.gender === "woman" ? 23.8 : 26.4;
        sourceDesc = `Standard ${product.gender} reference`;
      }
    } else {
      targetCm = Number(profile.footCm) || (product.gender === "woman" ? 23.8 : 26.4);
      sourceDesc = `Measured foot length: ${round1(targetCm)} cm (${round1(targetCm / 2.54)}")`;
    }

    const widthAdj = footWidth === "wide" ? 0.35 : footWidth === "narrow" ? -0.15 : 0;
    const effectiveCm = targetCm + widthAdj;

    const scored = chart.map((row) => {
      const mid = (row.cmMin + row.cmMax) / 2;
      const diff = mid - effectiveCm;
      const inRange = effectiveCm >= row.cmMin && effectiveCm <= row.cmMax;
      const variant = product.variants.find((v) => String(v.size) === String(row.eu));
      const inStock = variant ? Boolean(variant.available) : false;
      const existsInStore = Boolean(variant);

      const penalty = inRange ? Math.abs(diff) * 0.5 : (diff < 0 ? Math.abs(diff) * 2.2 : Math.abs(diff) * 1.4);
      const matchPct = Math.round(Math.max(60, Math.min(99, inRange ? 97 - Math.abs(diff) * 5 : 93 - penalty * 10)));

      return {
        size: row.eu,
        row,
        inStock,
        existsInStore,
        diffCm: round1(diff),
        penalty,
        matchPct,
        fitFeel: inRange ? "fitPerfect" : this.classifyDelta(diff, 0.35, 0.8),
      };
    });

    const validCandidates = scored.filter((s) => s.existsInStore);
    const pool = validCandidates.length ? validCandidates : scored;
    const sorted = [...pool].sort((a, b) => a.penalty - b.penalty);
    const best = sorted[0];

    let fallback = null;
    if (!best.inStock) {
      const inStockSorted = sorted.filter((s) => s.inStock);
      if (inStockSorted.length) fallback = inStockSorted[0];
    }

    const zones = [
      {
        label: "Foot Length Range",
        value: `${best.row.cmMin} – ${best.row.cmMax} cm`,
        status: best.fitFeel,
        position: this.deltaToGauge(best.diffCm * 3.5, 5),
      },
      {
        label: "Global Conversion",
        value: `EU ${best.row.eu} · UK ${best.row.uk} · US ${best.row.us}`,
        status: "fitPerfect",
        position: 50,
      },
      {
        label: "Toe & Instep Width",
        value: footWidth === "wide" ? "Wide-adjusted (+3.5 mm)" : footWidth === "narrow" ? "Snug heel fit" : "Standard Lama Last",
        status: footWidth === "wide" && product.silhouette === "heels" ? "fitSnug" : "fitComfort",
        position: footWidth === "wide" ? 38 : footWidth === "narrow" ? 60 : 50,
      },
    ];

    return {
      type: "shoes",
      recommended: best,
      fallback,
      allScores: scored,
      targetText: `Effective length: ${round1(effectiveCm)} cm`,
      sourceDesc,
      zones,
    };
  },

  classifyDelta(diff, mild, strong) {
    if (Math.abs(diff) <= mild) return "fitPerfect";
    if (diff > strong) return "fitLoose";
    if (diff > mild) return "fitRoomy";
    if (diff < -strong) return "fitTight";
    return "fitSnug";
  },

  classifyLengthDelta(diffCm) {
    if (Math.abs(diffCm) <= 3.5) return "fitPerfect";
    if (diffCm > 3.5) return "fitRoomy";
    return "fitSnug";
  },

  deltaToGauge(diff, maxRange) {
    const pct = 50 + (diff / maxRange) * 40;
    return Math.round(Math.max(10, Math.min(90, pct)));
  },
};

function round1(n) {
  return Math.round(n * 10) / 10;
}

function formatPKR(n) {
  return "Rs. " + Number(n).toLocaleString("en-PK");
}

if (typeof module !== "undefined") {
  module.exports = { SizeEngine, LABELS };
}
