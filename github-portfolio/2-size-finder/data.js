// ============================================================================
// LAMA RETAIL — VERIFIED LIVE CATALOG & SIZE SPECIFICATION DATASET
// Source: pk.lamaretail.com/products.json & pk.lamaretail.com/pages/{style}
// Snapshot verified: 29 Nov 2026 | 18 real in-stock articles across 6 categories
// ============================================================================

const PORTFOLIO_OWNER = {
  // Update your name and contact details below in VS Code before deploying
  name: "Your Name Here",
  role: "AI-Assisted E-Commerce Web & Tool Builder",
  city: "Lahore, Pakistan",
  email: "your.email@example.com",
  phone: "+92-3XX-XXXXXXX",
  linkedin: "https://linkedin.com/in/your-profile",
};

const LAMA_AUDIT_STATS = {
  pkTotalArticles: 2790,
  pkInStockArticles: 2479,
  pkStaticSizeCharts: 2143,
  pkInteractiveSizeFinders: 0,
  pkBrokenSizeArticles: 350,
  pkBrokenSizePct: 15.7,
  uaeTotalArticles: 4066,
  uaeOutOfStockPct: 53.8,
  exchangeLeadTimeWeeks: 3,
  freeShippingThresholdPKR: 2500,
};

const LAMA_SHOE_CHARTS = {
  "man": [
    {
      "size": "39",
      "cmMin": 24.1,
      "cmMax": 24.7,
      "eu": "39",
      "uk": "5",
      "us": "6"
    },
    {
      "size": "40",
      "cmMin": 24.8,
      "cmMax": 25.4,
      "eu": "40",
      "uk": "6",
      "us": "7"
    },
    {
      "size": "41",
      "cmMin": 25.5,
      "cmMax": 26.0,
      "eu": "41",
      "uk": "7",
      "us": "8"
    },
    {
      "size": "42",
      "cmMin": 26.1,
      "cmMax": 26.7,
      "eu": "42",
      "uk": "8",
      "us": "9"
    },
    {
      "size": "43",
      "cmMin": 26.8,
      "cmMax": 27.4,
      "eu": "43",
      "uk": "9",
      "us": "10"
    },
    {
      "size": "44",
      "cmMin": 27.5,
      "cmMax": 28.0,
      "eu": "44",
      "uk": "10",
      "us": "11"
    },
    {
      "size": "45",
      "cmMin": 28.1,
      "cmMax": 28.7,
      "eu": "45",
      "uk": "11",
      "us": "12"
    },
    {
      "size": "46",
      "cmMin": 28.8,
      "cmMax": 29.4,
      "eu": "46",
      "uk": "12",
      "us": "13"
    }
  ],
  "woman": [
    {
      "size": "35",
      "cmMin": 21.5,
      "cmMax": 22.0,
      "eu": "35",
      "uk": "2",
      "us": "5"
    },
    {
      "size": "36",
      "cmMin": 22.1,
      "cmMax": 22.7,
      "eu": "36",
      "uk": "3",
      "us": "6"
    },
    {
      "size": "37",
      "cmMin": 22.8,
      "cmMax": 23.4,
      "eu": "37",
      "uk": "4",
      "us": "7"
    },
    {
      "size": "38",
      "cmMin": 23.5,
      "cmMax": 24.0,
      "eu": "38",
      "uk": "5",
      "us": "8"
    },
    {
      "size": "39",
      "cmMin": 24.1,
      "cmMax": 24.7,
      "eu": "39",
      "uk": "6",
      "us": "9"
    },
    {
      "size": "40",
      "cmMin": 24.8,
      "cmMax": 25.4,
      "eu": "40",
      "uk": "7",
      "us": "10"
    },
    {
      "size": "41",
      "cmMin": 25.5,
      "cmMax": 26.0,
      "eu": "41",
      "uk": "8",
      "us": "11"
    }
  ]
};

const LAMA_PRODUCTS = [
  {
    "style": "WAW26TP226",
    "id": 8978300403890,
    "title": "Cable Crew Pullover",
    "rawTitle": "CABLE CREW PULLOVER",
    "handle": "cable-crew-pullover-waw26tp226-ivory",
    "url": "https://pk.lamaretail.com/products/cable-crew-pullover-waw26tp226-ivory",
    "sizeChartUrl": "https://pk.lamaretail.com/pages/waw26tp226",
    "productType": "Pullovers",
    "color": "IVORY",
    "price": 8950,
    "compareAtPrice": 8950,
    "image": "https://cdn.shopify.com/s/files/1/0537/9771/6146/files/WAW26TP226-IVOREY-CABLE-CREW-PULLOVER-a88f72_4.jpg?v=1793777004",
    "image2": "https://cdn.shopify.com/s/files/1/0537/9771/6146/files/WAW26TP226-IVOREY-CABLE-CREW-PULLOVER-a88f72_3.jpg?v=1793777004",
    "gender": "woman",
    "category": "tops",
    "bucket": "woman_tops",
    "silhouette": "relaxed",
    "fitLabel": "Relaxed Drop-Shoulder Knit",
    "stretch": "medium",
    "note": "Drop-shoulder relaxed knit \u2014 naturally roomy across chest & shoulders.",
    "variants": [
      {
        "size": "XS",
        "sku": "WAW26TP226-XSM-IVR",
        "available": false
      },
      {
        "size": "S",
        "sku": "WAW26TP226-SML-IVR",
        "available": true
      },
      {
        "size": "M",
        "sku": "WAW26TP226-MED-IVR",
        "available": true
      },
      {
        "size": "L",
        "sku": "WAW26TP226-LRG-IVR",
        "available": true
      },
      {
        "size": "XL",
        "sku": "WAW26TP226-XLG-IVR",
        "available": true
      }
    ],
    "specColumns": [
      "CHEST",
      "BOTTOM",
      "SHOULDER",
      "FRONT LENGTH",
      "SLEEVE LENGTH"
    ],
    "specs": [
      {
        "size": "XS",
        "rawSize": "XS",
        "cm": {
          "CHEST": 59.0,
          "BOTTOM": 49.0,
          "SHOULDER": 64.0,
          "FRONT LENGTH": 62.0,
          "SLEEVE LENGTH": 45.0
        },
        "in": {
          "CHEST": 23.2,
          "BOTTOM": 19.3,
          "SHOULDER": 25.2,
          "FRONT LENGTH": 24.4,
          "SLEEVE LENGTH": 17.7
        }
      },
      {
        "size": "S",
        "rawSize": "S",
        "cm": {
          "CHEST": 62.0,
          "BOTTOM": 51.0,
          "SHOULDER": 66.0,
          "FRONT LENGTH": 64.0,
          "SLEEVE LENGTH": 47.0
        },
        "in": {
          "CHEST": 24.4,
          "BOTTOM": 20.1,
          "SHOULDER": 26.0,
          "FRONT LENGTH": 25.2,
          "SLEEVE LENGTH": 18.5
        }
      },
      {
        "size": "M",
        "rawSize": "M",
        "cm": {
          "CHEST": 64.0,
          "BOTTOM": 54.0,
          "SHOULDER": 69.0,
          "FRONT LENGTH": 66.0,
          "SLEEVE LENGTH": 50.0
        },
        "in": {
          "CHEST": 25.2,
          "BOTTOM": 21.3,
          "SHOULDER": 27.2,
          "FRONT LENGTH": 26.0,
          "SLEEVE LENGTH": 19.7
        }
      },
      {
        "size": "L",
        "rawSize": "L",
        "cm": {
          "CHEST": 66.0,
          "BOTTOM": 56.0,
          "SHOULDER": 71.0,
          "FRONT LENGTH": 69.0,
          "SLEEVE LENGTH": 52.0
        },
        "in": {
          "CHEST": 26.0,
          "BOTTOM": 22.0,
          "SHOULDER": 28.0,
          "FRONT LENGTH": 27.2,
          "SLEEVE LENGTH": 20.5
        }
      },
      {
        "size": "XL",
        "rawSize": "XL",
        "cm": {
          "CHEST": 69.0,
          "BOTTOM": 59.0,
          "SHOULDER": 74.0,
          "FRONT LENGTH": 71.0,
          "SLEEVE LENGTH": 55.0
        },
        "in": {
          "CHEST": 27.2,
          "BOTTOM": 23.2,
          "SHOULDER": 29.1,
          "FRONT LENGTH": 28.0,
          "SLEEVE LENGTH": 21.7
        }
      }
    ],
    "easeCm": 18.5
  },
  {
    "style": "WAW26TP205",
    "id": 8941035028658,
    "title": "Quilted Puffer",
    "rawTitle": "QUILTED PUFFER",
    "handle": "quilted-puffer-waw26tp205-coffee",
    "url": "https://pk.lamaretail.com/products/quilted-puffer-waw26tp205-coffee",
    "sizeChartUrl": "https://pk.lamaretail.com/pages/waw26tp205",
    "productType": "Puffer Jackets",
    "color": "COFFEE",
    "price": 11950,
    "compareAtPrice": 11950,
    "image": "https://cdn.shopify.com/s/files/1/0537/9771/6146/files/WAW26TP205-CHOCOLATE-QUILTED-PUFFER-4b372e_1.jpg?v=1794481793",
    "image2": "https://cdn.shopify.com/s/files/1/0537/9771/6146/files/WAW26TP205-CHOCOLATE-QUILTED-PUFFER-4b372e_2.jpg?v=1794481794",
    "gender": "woman",
    "category": "tops",
    "bucket": "woman_tops",
    "silhouette": "outerwear",
    "fitLabel": "Structured Outerwear Puffer",
    "stretch": "none",
    "note": "Padded puffer designed to layer smoothly over sweaters & hoodies.",
    "variants": [
      {
        "size": "S",
        "sku": "WAW26TP205-SML-COF",
        "available": true
      },
      {
        "size": "M",
        "sku": "WAW26TP205-MED-COF",
        "available": true
      },
      {
        "size": "L",
        "sku": "WAW26TP205-LRG-COF",
        "available": true
      },
      {
        "size": "XL",
        "sku": "WAW26TP205-XLG-COF",
        "available": true
      }
    ],
    "specColumns": [
      "CHEST",
      "BOTTOM",
      "SHOULDER",
      "FRONT LENGTH",
      "BACK LENGTH",
      "SLEEVE LENGTH"
    ],
    "specs": [
      {
        "size": "XS",
        "rawSize": "XS",
        "cm": {
          "CHEST": 56.5,
          "BOTTOM": 56.5,
          "SHOULDER": 61.5,
          "FRONT LENGTH": 61.5,
          "BACK LENGTH": 63.5,
          "SLEEVE LENGTH": 46.0
        },
        "in": {
          "CHEST": 22.2,
          "BOTTOM": 22.2,
          "SHOULDER": 24.2,
          "FRONT LENGTH": 24.2,
          "BACK LENGTH": 25.0,
          "SLEEVE LENGTH": 18.1
        }
      },
      {
        "size": "S",
        "rawSize": "S",
        "cm": {
          "CHEST": 59.0,
          "BOTTOM": 59.0,
          "SHOULDER": 63.0,
          "FRONT LENGTH": 62.5,
          "BACK LENGTH": 65.5,
          "SLEEVE LENGTH": 47.0
        },
        "in": {
          "CHEST": 23.2,
          "BOTTOM": 23.2,
          "SHOULDER": 24.8,
          "FRONT LENGTH": 24.6,
          "BACK LENGTH": 25.8,
          "SLEEVE LENGTH": 18.5
        }
      },
      {
        "size": "M",
        "rawSize": "M",
        "cm": {
          "CHEST": 61.5,
          "BOTTOM": 61.5,
          "SHOULDER": 64.5,
          "FRONT LENGTH": 63.5,
          "BACK LENGTH": 67.5,
          "SLEEVE LENGTH": 48.0
        },
        "in": {
          "CHEST": 24.2,
          "BOTTOM": 24.2,
          "SHOULDER": 25.4,
          "FRONT LENGTH": 25.0,
          "BACK LENGTH": 26.6,
          "SLEEVE LENGTH": 18.9
        }
      },
      {
        "size": "L",
        "rawSize": "L",
        "cm": {
          "CHEST": 64.0,
          "BOTTOM": 64.0,
          "SHOULDER": 66.0,
          "FRONT LENGTH": 64.5,
          "BACK LENGTH": 69.5,
          "SLEEVE LENGTH": 49.0
        },
        "in": {
          "CHEST": 25.2,
          "BOTTOM": 25.2,
          "SHOULDER": 26.0,
          "FRONT LENGTH": 25.4,
          "BACK LENGTH": 27.4,
          "SLEEVE LENGTH": 19.3
        }
      },
      {
        "size": "XL",
        "rawSize": "XL",
        "cm": {
          "CHEST": 66.5,
          "BOTTOM": 66.5,
          "SHOULDER": 67.5,
          "FRONT LENGTH": 65.5,
          "BACK LENGTH": 71.5,
          "SLEEVE LENGTH": 50.0
        },
        "in": {
          "CHEST": 26.2,
          "BOTTOM": 26.2,
          "SHOULDER": 26.6,
          "FRONT LENGTH": 25.8,
          "BACK LENGTH": 28.1,
          "SLEEVE LENGTH": 19.7
        }
      }
    ],
    "easeCm": 16.0
  },
  {
    "style": "WAW25TP111",
    "id": 15511494885554,
    "title": "Teddy Knit Cardigan",
    "rawTitle": "TEDDY KNIT CARDIGAN",
    "handle": "teddy-knit-cardigan-waw25tp111-grey",
    "url": "https://pk.lamaretail.com/products/teddy-knit-cardigan-waw25tp111-grey",
    "sizeChartUrl": "https://pk.lamaretail.com/pages/waw25tp111",
    "productType": "Sweater & Cardigan",
    "color": "GREY",
    "price": 11950,
    "compareAtPrice": 11950,
    "image": "https://cdn.shopify.com/s/files/1/0537/9771/6146/files/WAW25TP111-GREY-TEDDYKNITCARDIGAN-4e555d_5.jpg?v=1795607954",
    "image2": "https://cdn.shopify.com/s/files/1/0537/9771/6146/files/WAW25TP111-GREY-TEDDYKNITCARDIGAN-4e555d_4.jpg?v=1795607954",
    "gender": "woman",
    "category": "tops",
    "bucket": "woman_tops",
    "silhouette": "fitted",
    "fitLabel": "Regular / Tailored Knit",
    "stretch": "medium",
    "note": "Cleaner, closer-to-body knit profile \u2014 size up for a looser layered fit.",
    "variants": [
      {
        "size": "XS",
        "sku": "WAW25TP111-XSM-GRY",
        "available": false
      },
      {
        "size": "S",
        "sku": "WAW25TP111-SML-GRY",
        "available": true
      },
      {
        "size": "M",
        "sku": "WAW25TP111-MED-GRY",
        "available": true
      },
      {
        "size": "L",
        "sku": "WAW25TP111-LRG-GRY",
        "available": true
      },
      {
        "size": "XL",
        "sku": "WAW25TP111-XLG-GRY",
        "available": true
      }
    ],
    "specColumns": [
      "SHOULDER",
      "CHEST",
      "SLEEVE LENGTH",
      "BOTTOM",
      "TOTAL LENGTH"
    ],
    "specs": [
      {
        "size": "XS",
        "rawSize": "XS",
        "cm": {
          "SHOULDER": 48.0,
          "CHEST": 49.0,
          "SLEEVE LENGTH": 53.0,
          "BOTTOM": 42.0,
          "TOTAL LENGTH": 61.0
        },
        "in": {
          "SHOULDER": 18.9,
          "CHEST": 19.3,
          "SLEEVE LENGTH": 20.9,
          "BOTTOM": 16.5,
          "TOTAL LENGTH": 24.0
        }
      },
      {
        "size": "S",
        "rawSize": "S",
        "cm": {
          "SHOULDER": 50.0,
          "CHEST": 51.0,
          "SLEEVE LENGTH": 54.0,
          "BOTTOM": 44.0,
          "TOTAL LENGTH": 63.0
        },
        "in": {
          "SHOULDER": 19.7,
          "CHEST": 20.1,
          "SLEEVE LENGTH": 21.3,
          "BOTTOM": 17.3,
          "TOTAL LENGTH": 24.8
        }
      },
      {
        "size": "M",
        "rawSize": "M",
        "cm": {
          "SHOULDER": 52.0,
          "CHEST": 53.0,
          "SLEEVE LENGTH": 55.0,
          "BOTTOM": 46.0,
          "TOTAL LENGTH": 65.0
        },
        "in": {
          "SHOULDER": 20.5,
          "CHEST": 20.9,
          "SLEEVE LENGTH": 21.7,
          "BOTTOM": 18.1,
          "TOTAL LENGTH": 25.6
        }
      },
      {
        "size": "L",
        "rawSize": "L",
        "cm": {
          "SHOULDER": 54.0,
          "CHEST": 55.0,
          "SLEEVE LENGTH": 56.0,
          "BOTTOM": 48.0,
          "TOTAL LENGTH": 67.0
        },
        "in": {
          "SHOULDER": 21.3,
          "CHEST": 21.7,
          "SLEEVE LENGTH": 22.0,
          "BOTTOM": 18.9,
          "TOTAL LENGTH": 26.4
        }
      },
      {
        "size": "XL",
        "rawSize": "XL",
        "cm": {
          "SHOULDER": 56.0,
          "CHEST": 57.0,
          "SLEEVE LENGTH": 57.0,
          "BOTTOM": 50.0,
          "TOTAL LENGTH": 69.0
        },
        "in": {
          "SHOULDER": 22.0,
          "CHEST": 22.4,
          "SLEEVE LENGTH": 22.4,
          "BOTTOM": 19.7,
          "TOTAL LENGTH": 27.2
        }
      }
    ],
    "easeCm": 7.8
  },
  {
    "style": "WAW26TP216",
    "id": 9008354230450,
    "title": "Easyday Hoodie",
    "rawTitle": "EASYDAY HOODIE",
    "handle": "easyday-hoodie-waw26tp216-off-white",
    "url": "https://pk.lamaretail.com/products/easyday-hoodie-waw26tp216-off-white",
    "sizeChartUrl": "https://pk.lamaretail.com/pages/waw26tp216",
    "productType": "Hoodies",
    "color": "OFF WHITE",
    "price": 8450,
    "compareAtPrice": 8450,
    "image": "https://cdn.shopify.com/s/files/1/0537/9771/6146/files/WAW26TP216-OFFWHITE-EASYDAY-HOODIE-ebebeb_1.jpg?v=1793706350",
    "image2": "https://cdn.shopify.com/s/files/1/0537/9771/6146/files/WAW26TP216-OFFWHITE-EASYDAY-HOODIE-ebebeb_2.jpg?v=1793706350",
    "gender": "woman",
    "category": "tops",
    "bucket": "woman_tops",
    "silhouette": "relaxed",
    "fitLabel": "Everyday Relaxed Hoodie",
    "stretch": "low",
    "note": "Cozy relaxed hoodie cut with ribbed hem and comfortable chest ease.",
    "variants": [
      {
        "size": "XS",
        "sku": "WAW26TP216-XSM-OWT",
        "available": true
      },
      {
        "size": "S",
        "sku": "WAW26TP216-SML-OWT",
        "available": true
      },
      {
        "size": "M",
        "sku": "WAW26TP216-MED-OWT",
        "available": true
      },
      {
        "size": "L",
        "sku": "WAW26TP216-LRG-OWT",
        "available": true
      },
      {
        "size": "XL",
        "sku": "WAW26TP216-XLG-OWT",
        "available": true
      }
    ],
    "specColumns": [
      "CHEST",
      "BOTTOM",
      "SHOULDER",
      "FRONT LENGTH",
      "SLEEVE LENGTH"
    ],
    "specs": [
      {
        "size": "XS",
        "rawSize": "XS",
        "cm": {
          "CHEST": 56.0,
          "BOTTOM": 44.0,
          "SHOULDER": 62.0,
          "FRONT LENGTH": 65.0,
          "SLEEVE LENGTH": 51.0
        },
        "in": {
          "CHEST": 22.0,
          "BOTTOM": 17.3,
          "SHOULDER": 24.4,
          "FRONT LENGTH": 25.6,
          "SLEEVE LENGTH": 20.1
        }
      },
      {
        "size": "S",
        "rawSize": "S",
        "cm": {
          "CHEST": 58.0,
          "BOTTOM": 46.0,
          "SHOULDER": 64.0,
          "FRONT LENGTH": 67.0,
          "SLEEVE LENGTH": 52.0
        },
        "in": {
          "CHEST": 22.8,
          "BOTTOM": 18.1,
          "SHOULDER": 25.2,
          "FRONT LENGTH": 26.4,
          "SLEEVE LENGTH": 20.5
        }
      },
      {
        "size": "M",
        "rawSize": "M",
        "cm": {
          "CHEST": 60.0,
          "BOTTOM": 48.0,
          "SHOULDER": 66.0,
          "FRONT LENGTH": 69.0,
          "SLEEVE LENGTH": 53.0
        },
        "in": {
          "CHEST": 23.6,
          "BOTTOM": 18.9,
          "SHOULDER": 26.0,
          "FRONT LENGTH": 27.2,
          "SLEEVE LENGTH": 20.9
        }
      },
      {
        "size": "L",
        "rawSize": "L",
        "cm": {
          "CHEST": 62.0,
          "BOTTOM": 50.0,
          "SHOULDER": 68.0,
          "FRONT LENGTH": 71.0,
          "SLEEVE LENGTH": 54.0
        },
        "in": {
          "CHEST": 24.4,
          "BOTTOM": 19.7,
          "SHOULDER": 26.8,
          "FRONT LENGTH": 28.0,
          "SLEEVE LENGTH": 21.3
        }
      },
      {
        "size": "XL",
        "rawSize": "XL",
        "cm": {
          "CHEST": 64.0,
          "BOTTOM": 52.0,
          "SHOULDER": 70.0,
          "FRONT LENGTH": 73.0,
          "SLEEVE LENGTH": 55.0
        },
        "in": {
          "CHEST": 25.2,
          "BOTTOM": 20.5,
          "SHOULDER": 27.6,
          "FRONT LENGTH": 28.7,
          "SLEEVE LENGTH": 21.7
        }
      }
    ],
    "easeCm": 14.8
  },
  {
    "style": "WAS26BT054",
    "id": 8905358540978,
    "title": "Flowy Wide Pants",
    "rawTitle": "FLOWY WIDE PANTS",
    "handle": "flowy-wide-pants-was26bt054-wine",
    "url": "https://pk.lamaretail.com/products/flowy-wide-pants-was26bt054-wine",
    "sizeChartUrl": "https://pk.lamaretail.com/pages/was26bt054",
    "productType": "Pants",
    "color": "WINE",
    "price": 4470,
    "compareAtPrice": 7450,
    "image": "https://cdn.shopify.com/s/files/1/0537/9771/6146/files/WAS26BT054-WINE-FLOWY-WIDE-PANTS-421212_5_d3369e09-a1d9-4f9b-b566-0d023e162f65.jpg?v=1781075240",
    "image2": "https://cdn.shopify.com/s/files/1/0537/9771/6146/files/WAS26BT054-WINE-FLOWY-WIDE-PANTS-41121c_2.jpg?v=1781089735",
    "gender": "woman",
    "category": "bottoms",
    "bucket": "woman_bottoms",
    "silhouette": "wide",
    "fitLabel": "Elasticated Wide-Leg Fit",
    "stretch": "elastic_waist",
    "note": "Elasticated waistband (relaxed spec shown) with generous flowy wide leg.",
    "variants": [
      {
        "size": "XS",
        "sku": "WAS26BT054-XSM-WNE",
        "available": false
      },
      {
        "size": "S",
        "sku": "WAS26BT054-SML-WNE",
        "available": true
      },
      {
        "size": "M",
        "sku": "WAS26BT054-MED-WNE",
        "available": true
      },
      {
        "size": "L",
        "sku": "WAS26BT054-LRG-WNE",
        "available": true
      },
      {
        "size": "XL",
        "sku": "WAS26BT054-XLG-WNE",
        "available": true
      }
    ],
    "specColumns": [
      "W/B RELAX",
      "HIP",
      "FRONT RISE",
      "BACK RISE",
      "OUTSEAM LENGTH"
    ],
    "specs": [
      {
        "size": "XS",
        "rawSize": "XS",
        "cm": {
          "W/B RELAX": 31.0,
          "HIP": 112.0,
          "FRONT RISE": 32.0,
          "BACK RISE": 38.0,
          "OUTSEAM LENGTH": 99.0
        },
        "in": {
          "W/B RELAX": 12.2,
          "HIP": 44.1,
          "FRONT RISE": 12.6,
          "BACK RISE": 15.0,
          "OUTSEAM LENGTH": 39.0
        }
      },
      {
        "size": "S",
        "rawSize": "S",
        "cm": {
          "W/B RELAX": 33.0,
          "HIP": 116.0,
          "FRONT RISE": 33.0,
          "BACK RISE": 39.0,
          "OUTSEAM LENGTH": 100.0
        },
        "in": {
          "W/B RELAX": 13.0,
          "HIP": 45.7,
          "FRONT RISE": 13.0,
          "BACK RISE": 15.4,
          "OUTSEAM LENGTH": 39.4
        }
      },
      {
        "size": "M",
        "rawSize": "M",
        "cm": {
          "W/B RELAX": 35.0,
          "HIP": 120.0,
          "FRONT RISE": 34.0,
          "BACK RISE": 40.0,
          "OUTSEAM LENGTH": 101.0
        },
        "in": {
          "W/B RELAX": 13.8,
          "HIP": 47.2,
          "FRONT RISE": 13.4,
          "BACK RISE": 15.7,
          "OUTSEAM LENGTH": 39.8
        }
      },
      {
        "size": "L",
        "rawSize": "L",
        "cm": {
          "W/B RELAX": 37.0,
          "HIP": 124.0,
          "FRONT RISE": 35.0,
          "BACK RISE": 41.0,
          "OUTSEAM LENGTH": 102.0
        },
        "in": {
          "W/B RELAX": 14.6,
          "HIP": 48.8,
          "FRONT RISE": 13.8,
          "BACK RISE": 16.1,
          "OUTSEAM LENGTH": 40.2
        }
      },
      {
        "size": "XL",
        "rawSize": "XL",
        "cm": {
          "W/B RELAX": 39.0,
          "HIP": 128.0,
          "FRONT RISE": 36.0,
          "BACK RISE": 42.0,
          "OUTSEAM LENGTH": 103.0
        },
        "in": {
          "W/B RELAX": 15.4,
          "HIP": 50.4,
          "FRONT RISE": 14.2,
          "BACK RISE": 16.5,
          "OUTSEAM LENGTH": 40.6
        }
      }
    ],
    "waistEaseCm": -3.0,
    "hipMode": "full"
  },
  {
    "style": "WAS25BT160",
    "id": 8514493579442,
    "title": "Straight Pants",
    "rawTitle": "STRAIGHT PANTS",
    "handle": "straight-loose-trousers-was25bt160-khaki",
    "url": "https://pk.lamaretail.com/products/straight-loose-trousers-was25bt160-khaki",
    "sizeChartUrl": "https://pk.lamaretail.com/pages/was25bt160",
    "productType": "Pants",
    "color": "KHAKI",
    "price": 6950,
    "compareAtPrice": 6950,
    "image": "https://cdn.shopify.com/s/files/1/0537/9771/6146/files/WAS25BT160-KHAKI-STRAIGHT-LOOSE-TROUSERS-8c7468_1_1a7843b5-09c8-4c6f-bd54-7892a385e2c5.jpg?v=1755801065",
    "image2": "https://cdn.shopify.com/s/files/1/0537/9771/6146/files/WAS25BT160-KHAKI-STRAIGHT-LOOSE-TROUSERS-8c7468_3.jpg?v=1755801065",
    "gender": "woman",
    "category": "bottoms",
    "bucket": "woman_bottoms",
    "silhouette": "straight",
    "fitLabel": "Classic Straight Tailored Fit",
    "stretch": "low",
    "note": "Structured straight waist & sleek hip silhouette \u2014 true to waist spec.",
    "variants": [
      {
        "size": "XS",
        "sku": "WAS25BT160-XSM-KHI",
        "available": true
      },
      {
        "size": "S",
        "sku": "WAS25BT160-SML-KHI",
        "available": true
      },
      {
        "size": "M",
        "sku": "WAS25BT160-MED-KHI",
        "available": true
      },
      {
        "size": "L",
        "sku": "WAS25BT160-LRG-KHI",
        "available": true
      },
      {
        "size": "XL",
        "sku": "WAS25BT160-XLG-KHI",
        "available": true
      }
    ],
    "specColumns": [
      "WAIST",
      "HIP",
      "FRONT RISE",
      "BACK RISE",
      "LENGTH"
    ],
    "specs": [
      {
        "size": "XS",
        "rawSize": "XS",
        "cm": {
          "WAIST": 33.0,
          "HIP": 44.0,
          "FRONT RISE": 32.0,
          "BACK RISE": 37.5,
          "LENGTH": 99.0
        },
        "in": {
          "WAIST": 13.0,
          "HIP": 17.3,
          "FRONT RISE": 12.6,
          "BACK RISE": 14.8,
          "LENGTH": 39.0
        }
      },
      {
        "size": "S",
        "rawSize": "S",
        "cm": {
          "WAIST": 35.0,
          "HIP": 46.0,
          "FRONT RISE": 33.0,
          "BACK RISE": 38.5,
          "LENGTH": 100.0
        },
        "in": {
          "WAIST": 13.8,
          "HIP": 18.1,
          "FRONT RISE": 13.0,
          "BACK RISE": 15.2,
          "LENGTH": 39.4
        }
      },
      {
        "size": "M",
        "rawSize": "M",
        "cm": {
          "WAIST": 37.0,
          "HIP": 48.0,
          "FRONT RISE": 34.0,
          "BACK RISE": 39.5,
          "LENGTH": 101.0
        },
        "in": {
          "WAIST": 14.6,
          "HIP": 18.9,
          "FRONT RISE": 13.4,
          "BACK RISE": 15.6,
          "LENGTH": 39.8
        }
      },
      {
        "size": "L",
        "rawSize": "L",
        "cm": {
          "WAIST": 39.0,
          "HIP": 50.0,
          "FRONT RISE": 35.0,
          "BACK RISE": 40.5,
          "LENGTH": 102.0
        },
        "in": {
          "WAIST": 15.4,
          "HIP": 19.7,
          "FRONT RISE": 13.8,
          "BACK RISE": 15.9,
          "LENGTH": 40.2
        }
      },
      {
        "size": "XL",
        "rawSize": "XL",
        "cm": {
          "WAIST": 41.0,
          "HIP": 52.0,
          "FRONT RISE": 36.0,
          "BACK RISE": 41.5,
          "LENGTH": 103.0
        },
        "in": {
          "WAIST": 16.1,
          "HIP": 20.5,
          "FRONT RISE": 14.2,
          "BACK RISE": 16.3,
          "LENGTH": 40.6
        }
      }
    ],
    "waistEaseCm": 0.5,
    "hipMode": "half"
  },
  {
    "style": "WAW26BT198",
    "id": 9008353902770,
    "title": "Straight-Leg Pants",
    "rawTitle": "STRAIGHT-LEG PANTS",
    "handle": "straight-leg-pants-waw26bt198-black",
    "url": "https://pk.lamaretail.com/products/straight-leg-pants-waw26bt198-black",
    "sizeChartUrl": "https://pk.lamaretail.com/pages/waw26bt198",
    "productType": "Pants",
    "color": "BLACK",
    "price": 6950,
    "compareAtPrice": 6950,
    "image": "https://cdn.shopify.com/s/files/1/0537/9771/6146/files/WAW26BT198-BLACK-000000_3.jpg?v=1794555626",
    "image2": "https://cdn.shopify.com/s/files/1/0537/9771/6146/files/WAW26BT198-BLACK-000000_2.jpg?v=1794555626",
    "gender": "woman",
    "category": "bottoms",
    "bucket": "woman_bottoms",
    "silhouette": "relaxed_straight",
    "fitLabel": "Relaxed Straight-Leg Fit",
    "stretch": "low",
    "note": "Modern straight-leg cut with relaxed room through hip and thigh.",
    "variants": [
      {
        "size": "XS",
        "sku": "WAW26BT198-XSM-BLK",
        "available": false
      },
      {
        "size": "S",
        "sku": "WAW26BT198-SML-BLK",
        "available": true
      },
      {
        "size": "M",
        "sku": "WAW26BT198-MED-BLK",
        "available": true
      },
      {
        "size": "L",
        "sku": "WAW26BT198-LRG-BLK",
        "available": true
      },
      {
        "size": "XL",
        "sku": "WAW26BT198-XLG-BLK",
        "available": false
      }
    ],
    "specColumns": [
      "WAIST",
      "HIP",
      "FRONT RISE",
      "BACK RISE",
      "OUTSEAM"
    ],
    "specs": [
      {
        "size": "XS",
        "rawSize": "XS",
        "cm": {
          "WAIST": 32.0,
          "HIP": 54.0,
          "FRONT RISE": 29.0,
          "BACK RISE": 38.0,
          "OUTSEAM": 100.0
        },
        "in": {
          "WAIST": 12.6,
          "HIP": 21.3,
          "FRONT RISE": 11.4,
          "BACK RISE": 15.0,
          "OUTSEAM": 39.4
        }
      },
      {
        "size": "S",
        "rawSize": "S",
        "cm": {
          "WAIST": 35.0,
          "HIP": 57.0,
          "FRONT RISE": 30.0,
          "BACK RISE": 39.0,
          "OUTSEAM": 100.0
        },
        "in": {
          "WAIST": 13.8,
          "HIP": 22.4,
          "FRONT RISE": 11.8,
          "BACK RISE": 15.4,
          "OUTSEAM": 39.4
        }
      },
      {
        "size": "M",
        "rawSize": "M",
        "cm": {
          "WAIST": 38.0,
          "HIP": 60.0,
          "FRONT RISE": 31.0,
          "BACK RISE": 40.0,
          "OUTSEAM": 101.0
        },
        "in": {
          "WAIST": 15.0,
          "HIP": 23.6,
          "FRONT RISE": 12.2,
          "BACK RISE": 15.7,
          "OUTSEAM": 39.8
        }
      },
      {
        "size": "L",
        "rawSize": "L",
        "cm": {
          "WAIST": 41.0,
          "HIP": 63.0,
          "FRONT RISE": 32.0,
          "BACK RISE": 41.0,
          "OUTSEAM": 102.0
        },
        "in": {
          "WAIST": 16.1,
          "HIP": 24.8,
          "FRONT RISE": 12.6,
          "BACK RISE": 16.1,
          "OUTSEAM": 40.2
        }
      },
      {
        "size": "XL",
        "rawSize": "XL",
        "cm": {
          "WAIST": 44.0,
          "HIP": 66.0,
          "FRONT RISE": 33.0,
          "BACK RISE": 42.0,
          "OUTSEAM": 103.0
        },
        "in": {
          "WAIST": 17.3,
          "HIP": 26.0,
          "FRONT RISE": 13.0,
          "BACK RISE": 16.5,
          "OUTSEAM": 40.6
        }
      }
    ],
    "waistEaseCm": 1.5,
    "hipMode": "half"
  },
  {
    "style": "MAW26TP139",
    "id": 15419237400754,
    "title": "Raglan Cut & Sew Sweat",
    "rawTitle": "RAGLAN CUT & SEW SWEAT",
    "handle": "raglan-cut-sew-sweat-maw26tp139-ivory",
    "url": "https://pk.lamaretail.com/products/raglan-cut-sew-sweat-maw26tp139-ivory",
    "sizeChartUrl": "https://pk.lamaretail.com/pages/maw26tp139",
    "productType": "Sweatshirts",
    "color": "IVORY",
    "price": 8450,
    "compareAtPrice": 8450,
    "image": "https://cdn.shopify.com/s/files/1/0537/9771/6146/files/MAW26TP139-IVORY-RAGLAN-CUT-_-SEW-SWEAT-ede9e0_1.jpg?v=1793711262",
    "image2": "https://cdn.shopify.com/s/files/1/0537/9771/6146/files/MAW26TP139-IVORY-RAGLAN-CUT-_-SEW-SWEAT-ede9e0_2.jpg?v=1793711262",
    "gender": "man",
    "category": "tops",
    "bucket": "man_tops",
    "silhouette": "regular",
    "fitLabel": "Regular Raglan Sweatshirt",
    "stretch": "low",
    "note": "Balanced everyday sweatshirt silhouette with comfortable shoulder mobility.",
    "variants": [
      {
        "size": "S",
        "sku": "MAW26TP139-SML-IVR",
        "available": true
      },
      {
        "size": "M",
        "sku": "MAW26TP139-MED-IVR",
        "available": true
      },
      {
        "size": "L",
        "sku": "MAW26TP139-LRG-IVR",
        "available": true
      },
      {
        "size": "XL",
        "sku": "MAW26TP139-XLG-IVR",
        "available": true
      },
      {
        "size": "XXL",
        "sku": "MAW26TP139-XXL-IVR",
        "available": true
      }
    ],
    "specColumns": [
      "CHEST",
      "NECK WIDTH",
      "ARMHOLE DROP FROM NECK",
      "SLEEVE LENGTH FROM NECK",
      "TOTAL LENGTH FROM HPS"
    ],
    "specs": [
      {
        "size": "S",
        "rawSize": "S",
        "cm": {
          "CHEST": 56.0,
          "NECK WIDTH": 21.5,
          "ARMHOLE DROP FROM NECK": 28.0,
          "SLEEVE LENGTH FROM NECK": 73.5,
          "TOTAL LENGTH FROM HPS": 66.0
        },
        "in": {
          "CHEST": 22.0,
          "NECK WIDTH": 8.5,
          "ARMHOLE DROP FROM NECK": 11.0,
          "SLEEVE LENGTH FROM NECK": 28.9,
          "TOTAL LENGTH FROM HPS": 26.0
        }
      },
      {
        "size": "M",
        "rawSize": "M",
        "cm": {
          "CHEST": 58.0,
          "NECK WIDTH": 22.5,
          "ARMHOLE DROP FROM NECK": 29.0,
          "SLEEVE LENGTH FROM NECK": 74.5,
          "TOTAL LENGTH FROM HPS": 68.0
        },
        "in": {
          "CHEST": 22.8,
          "NECK WIDTH": 8.9,
          "ARMHOLE DROP FROM NECK": 11.4,
          "SLEEVE LENGTH FROM NECK": 29.3,
          "TOTAL LENGTH FROM HPS": 26.8
        }
      },
      {
        "size": "L",
        "rawSize": "L",
        "cm": {
          "CHEST": 60.0,
          "NECK WIDTH": 23.5,
          "ARMHOLE DROP FROM NECK": 30.0,
          "SLEEVE LENGTH FROM NECK": 75.5,
          "TOTAL LENGTH FROM HPS": 70.0
        },
        "in": {
          "CHEST": 23.6,
          "NECK WIDTH": 9.3,
          "ARMHOLE DROP FROM NECK": 11.8,
          "SLEEVE LENGTH FROM NECK": 29.7,
          "TOTAL LENGTH FROM HPS": 27.6
        }
      },
      {
        "size": "XL",
        "rawSize": "XL",
        "cm": {
          "CHEST": 62.0,
          "NECK WIDTH": 24.5,
          "ARMHOLE DROP FROM NECK": 31.0,
          "SLEEVE LENGTH FROM NECK": 76.5,
          "TOTAL LENGTH FROM HPS": 72.0
        },
        "in": {
          "CHEST": 24.4,
          "NECK WIDTH": 9.6,
          "ARMHOLE DROP FROM NECK": 12.2,
          "SLEEVE LENGTH FROM NECK": 30.1,
          "TOTAL LENGTH FROM HPS": 28.3
        }
      },
      {
        "size": "XXL",
        "rawSize": "XXL",
        "cm": {
          "CHEST": 64.0,
          "NECK WIDTH": 25.5,
          "ARMHOLE DROP FROM NECK": 32.0,
          "SLEEVE LENGTH FROM NECK": 77.5,
          "TOTAL LENGTH FROM HPS": 74.0
        },
        "in": {
          "CHEST": 25.2,
          "NECK WIDTH": 10.0,
          "ARMHOLE DROP FROM NECK": 12.6,
          "SLEEVE LENGTH FROM NECK": 30.5,
          "TOTAL LENGTH FROM HPS": 29.1
        }
      }
    ],
    "easeCm": 9.0
  },
  {
    "style": "MAS26TP049",
    "id": 8779966480562,
    "title": "90's DAD SHIRT",
    "rawTitle": "90's DAD SHIRT",
    "handle": "90s-dad-shirt-mas26tp049-white",
    "url": "https://pk.lamaretail.com/products/90s-dad-shirt-mas26tp049-white",
    "sizeChartUrl": "https://pk.lamaretail.com/pages/mas26tp049",
    "productType": "Basic Collar Shirts",
    "color": "WHITE",
    "price": 6950,
    "compareAtPrice": 6950,
    "image": "https://cdn.shopify.com/s/files/1/0537/9771/6146/files/MAS26TP049-WHITE-90_s-DAD-SHIRT-FFFFFF_4.jpg?v=1778679156",
    "image2": "https://cdn.shopify.com/s/files/1/0537/9771/6146/files/MAS26TP049-WHITE-90_s-DAD-SHIRT-FFFFFF_58.jpg?v=1778736086",
    "gender": "man",
    "category": "tops",
    "bucket": "man_tops",
    "silhouette": "relaxed",
    "fitLabel": "Relaxed 90's Dad Fit Shirt",
    "stretch": "none",
    "note": "Boxy vintage-inspired woven shirt \u2014 intentionally generous chest drape.",
    "variants": [
      {
        "size": "S",
        "sku": "MAS26TP049-SML-WHT",
        "available": false
      },
      {
        "size": "M",
        "sku": "MAS26TP049-MED-WHT",
        "available": true
      },
      {
        "size": "L",
        "sku": "MAS26TP049-LRG-WHT",
        "available": true
      },
      {
        "size": "XL",
        "sku": "MAS26TP049-XLG-WHT",
        "available": true
      },
      {
        "size": "XXL",
        "sku": "MAS26TP049-XXL-WHT",
        "available": true
      }
    ],
    "specColumns": [
      "SHOULDER",
      "CHEST",
      "BOTTOM",
      "SLEEVE LENGTH",
      "FRONT LENGTH",
      "BACK LENGTH"
    ],
    "specs": [
      {
        "size": "S",
        "rawSize": "S",
        "cm": {
          "SHOULDER": 48.5,
          "CHEST": 61.0,
          "BOTTOM": 61.0,
          "SLEEVE LENGTH": 61.0,
          "FRONT LENGTH": 74.4,
          "BACK LENGTH": 76.4
        },
        "in": {
          "SHOULDER": 19.1,
          "CHEST": 24.0,
          "BOTTOM": 24.0,
          "SLEEVE LENGTH": 24.0,
          "FRONT LENGTH": 29.3,
          "BACK LENGTH": 30.1
        }
      },
      {
        "size": "M",
        "rawSize": "M",
        "cm": {
          "SHOULDER": 50.5,
          "CHEST": 63.5,
          "BOTTOM": 63.5,
          "SLEEVE LENGTH": 62.0,
          "FRONT LENGTH": 75.7,
          "BACK LENGTH": 77.7
        },
        "in": {
          "SHOULDER": 19.9,
          "CHEST": 25.0,
          "BOTTOM": 25.0,
          "SLEEVE LENGTH": 24.4,
          "FRONT LENGTH": 29.8,
          "BACK LENGTH": 30.6
        }
      },
      {
        "size": "L",
        "rawSize": "L",
        "cm": {
          "SHOULDER": 52.5,
          "CHEST": 66.0,
          "BOTTOM": 66.0,
          "SLEEVE LENGTH": 63.0,
          "FRONT LENGTH": 77.0,
          "BACK LENGTH": 79.0
        },
        "in": {
          "SHOULDER": 20.7,
          "CHEST": 26.0,
          "BOTTOM": 26.0,
          "SLEEVE LENGTH": 24.8,
          "FRONT LENGTH": 30.3,
          "BACK LENGTH": 31.1
        }
      },
      {
        "size": "XL",
        "rawSize": "XL",
        "cm": {
          "SHOULDER": 54.5,
          "CHEST": 68.5,
          "BOTTOM": 68.5,
          "SLEEVE LENGTH": 64.0,
          "FRONT LENGTH": 78.3,
          "BACK LENGTH": 80.3
        },
        "in": {
          "SHOULDER": 21.5,
          "CHEST": 27.0,
          "BOTTOM": 27.0,
          "SLEEVE LENGTH": 25.2,
          "FRONT LENGTH": 30.8,
          "BACK LENGTH": 31.6
        }
      },
      {
        "size": "XXL",
        "rawSize": "2XL",
        "cm": {
          "SHOULDER": 56.5,
          "CHEST": 71.0,
          "BOTTOM": 71.0,
          "SLEEVE LENGTH": 64.0,
          "FRONT LENGTH": 79.6,
          "BACK LENGTH": 81.6
        },
        "in": {
          "SHOULDER": 22.2,
          "CHEST": 28.0,
          "BOTTOM": 28.0,
          "SLEEVE LENGTH": 25.2,
          "FRONT LENGTH": 31.3,
          "BACK LENGTH": 32.1
        }
      }
    ],
    "easeCm": 14.0
  },
  {
    "style": "MAW26TP134",
    "id": 8999925121202,
    "title": "Baggy Zip-Up Hoodie",
    "rawTitle": "BAGGY ZIP-UP HOODIE",
    "handle": "baggy-zip-up-hoodie-maw26tp134-black",
    "url": "https://pk.lamaretail.com/products/baggy-zip-up-hoodie-maw26tp134-black",
    "sizeChartUrl": "https://pk.lamaretail.com/pages/maw26tp134",
    "productType": "Hoodies",
    "color": "BLACK",
    "price": 6950,
    "compareAtPrice": 6950,
    "image": "https://cdn.shopify.com/s/files/1/0537/9771/6146/files/MAW26TP134-BLACK-BAGGY-ZIP-UP-HOODIE-000000_1.jpg?v=1793711230",
    "image2": "https://cdn.shopify.com/s/files/1/0537/9771/6146/files/MAW26TP134-BLACK-BAGGY-ZIP-UP-HOODIE-000000_2.jpg?v=1793711230",
    "gender": "man",
    "category": "tops",
    "bucket": "man_tops",
    "silhouette": "baggy",
    "fitLabel": "Baggy Streetwear Zip Hoodie",
    "stretch": "low",
    "note": "Signature oversized/baggy drop-shoulder silhouette \u2014 stay true to size for intended drape.",
    "variants": [
      {
        "size": "S",
        "sku": "MAW26TP134-SML-BLK",
        "available": false
      },
      {
        "size": "M",
        "sku": "MAW26TP134-MED-BLK",
        "available": true
      },
      {
        "size": "L",
        "sku": "MAW26TP134-LRG-BLK",
        "available": true
      },
      {
        "size": "XL",
        "sku": "MAW26TP134-XLG-BLK",
        "available": true
      },
      {
        "size": "XXL",
        "sku": "MAW26TP134-XXL-BLK",
        "available": false
      }
    ],
    "specColumns": [
      "CHEST",
      "SHOULDER",
      "1 / 2 ARMHOLE",
      "SLEEVE LENGTH",
      "TOTAL LENGTH FROM HPS"
    ],
    "specs": [
      {
        "size": "S",
        "rawSize": "S",
        "cm": {
          "CHEST": 63.0,
          "SHOULDER": 58.0,
          "1 / 2 ARMHOLE": 26.0,
          "SLEEVE LENGTH": 58.0,
          "TOTAL LENGTH FROM HPS": 66.0
        },
        "in": {
          "CHEST": 24.8,
          "SHOULDER": 22.8,
          "1 / 2 ARMHOLE": 10.2,
          "SLEEVE LENGTH": 22.8,
          "TOTAL LENGTH FROM HPS": 26.0
        }
      },
      {
        "size": "M",
        "rawSize": "M",
        "cm": {
          "CHEST": 65.0,
          "SHOULDER": 60.0,
          "1 / 2 ARMHOLE": 27.0,
          "SLEEVE LENGTH": 59.0,
          "TOTAL LENGTH FROM HPS": 68.0
        },
        "in": {
          "CHEST": 25.6,
          "SHOULDER": 23.6,
          "1 / 2 ARMHOLE": 10.6,
          "SLEEVE LENGTH": 23.2,
          "TOTAL LENGTH FROM HPS": 26.8
        }
      },
      {
        "size": "L",
        "rawSize": "L",
        "cm": {
          "CHEST": 67.0,
          "SHOULDER": 62.0,
          "1 / 2 ARMHOLE": 28.0,
          "SLEEVE LENGTH": 60.0,
          "TOTAL LENGTH FROM HPS": 70.0
        },
        "in": {
          "CHEST": 26.4,
          "SHOULDER": 24.4,
          "1 / 2 ARMHOLE": 11.0,
          "SLEEVE LENGTH": 23.6,
          "TOTAL LENGTH FROM HPS": 27.6
        }
      },
      {
        "size": "XL",
        "rawSize": "XL",
        "cm": {
          "CHEST": 69.0,
          "SHOULDER": 64.0,
          "1 / 2 ARMHOLE": 29.0,
          "SLEEVE LENGTH": 61.0,
          "TOTAL LENGTH FROM HPS": 72.0
        },
        "in": {
          "CHEST": 27.2,
          "SHOULDER": 25.2,
          "1 / 2 ARMHOLE": 11.4,
          "SLEEVE LENGTH": 24.0,
          "TOTAL LENGTH FROM HPS": 28.3
        }
      },
      {
        "size": "XXL",
        "rawSize": "XXL",
        "cm": {
          "CHEST": 71.0,
          "SHOULDER": 66.0,
          "1 / 2 ARMHOLE": 30.0,
          "SLEEVE LENGTH": 62.0,
          "TOTAL LENGTH FROM HPS": 74.0
        },
        "in": {
          "CHEST": 28.0,
          "SHOULDER": 26.0,
          "1 / 2 ARMHOLE": 11.8,
          "SLEEVE LENGTH": 24.4,
          "TOTAL LENGTH FROM HPS": 29.1
        }
      }
    ],
    "easeCm": 16.0
  },
  {
    "style": "MAW26TP382",
    "id": 8999925678258,
    "title": "Everyday Utility Shacket",
    "rawTitle": "EVERYDAY UTILITY SHACKET",
    "handle": "everyday-utility-shacket-maw26tp382-ivory",
    "url": "https://pk.lamaretail.com/products/everyday-utility-shacket-maw26tp382-ivory",
    "sizeChartUrl": "https://pk.lamaretail.com/pages/maw26tp382",
    "productType": "Shackets",
    "color": "IVORY",
    "price": 8450,
    "compareAtPrice": 8450,
    "image": "https://cdn.shopify.com/s/files/1/0537/9771/6146/files/MAW26TP382-IVORY-EVERYDAY-UTILITY-SHACKET-e9e6e1_1.jpg?v=1793705322",
    "image2": "https://cdn.shopify.com/s/files/1/0537/9771/6146/files/MAW26TP382-IVORY-EVERYDAY-UTILITY-SHACKET-e9e6e1_2.jpg?v=1793705322",
    "gender": "man",
    "category": "tops",
    "bucket": "man_tops",
    "silhouette": "outerwear",
    "fitLabel": "Relaxed Utility Shacket",
    "stretch": "none",
    "note": "Layering overshirt/shacket engineered to sit comfortably over tees or knits.",
    "variants": [
      {
        "size": "S",
        "sku": "MAW26TP382-SML-IVR",
        "available": false
      },
      {
        "size": "M",
        "sku": "MAW26TP382-MED-IVR",
        "available": true
      },
      {
        "size": "L",
        "sku": "MAW26TP382-LRG-IVR",
        "available": true
      },
      {
        "size": "XL",
        "sku": "MAW26TP382-XLG-IVR",
        "available": true
      },
      {
        "size": "XXL",
        "sku": "MAW26TP382-XXL-IVR",
        "available": true
      }
    ],
    "specColumns": [
      "CHEST",
      "SHOULDER",
      "1 / 2 ARMHOLE",
      "SLEEVE LENGTH",
      "TOTAL LENGTH FROM HPS"
    ],
    "specs": [
      {
        "size": "S",
        "rawSize": "S",
        "cm": {
          "CHEST": 58.0,
          "SHOULDER": 59.0,
          "1 / 2 ARMHOLE": 23.0,
          "SLEEVE LENGTH": 51.0,
          "TOTAL LENGTH FROM HPS": 66.0
        },
        "in": {
          "CHEST": 22.8,
          "SHOULDER": 23.2,
          "1 / 2 ARMHOLE": 9.1,
          "SLEEVE LENGTH": 20.1,
          "TOTAL LENGTH FROM HPS": 26.0
        }
      },
      {
        "size": "M",
        "rawSize": "M",
        "cm": {
          "CHEST": 60.0,
          "SHOULDER": 61.0,
          "1 / 2 ARMHOLE": 24.0,
          "SLEEVE LENGTH": 52.0,
          "TOTAL LENGTH FROM HPS": 68.0
        },
        "in": {
          "CHEST": 23.6,
          "SHOULDER": 24.0,
          "1 / 2 ARMHOLE": 9.4,
          "SLEEVE LENGTH": 20.5,
          "TOTAL LENGTH FROM HPS": 26.8
        }
      },
      {
        "size": "L",
        "rawSize": "L",
        "cm": {
          "CHEST": 62.0,
          "SHOULDER": 63.0,
          "1 / 2 ARMHOLE": 25.0,
          "SLEEVE LENGTH": 53.0,
          "TOTAL LENGTH FROM HPS": 70.0
        },
        "in": {
          "CHEST": 24.4,
          "SHOULDER": 24.8,
          "1 / 2 ARMHOLE": 9.8,
          "SLEEVE LENGTH": 20.9,
          "TOTAL LENGTH FROM HPS": 27.6
        }
      },
      {
        "size": "XL",
        "rawSize": "XL",
        "cm": {
          "CHEST": 64.0,
          "SHOULDER": 65.0,
          "1 / 2 ARMHOLE": 26.0,
          "SLEEVE LENGTH": 54.0,
          "TOTAL LENGTH FROM HPS": 72.0
        },
        "in": {
          "CHEST": 25.2,
          "SHOULDER": 25.6,
          "1 / 2 ARMHOLE": 10.2,
          "SLEEVE LENGTH": 21.3,
          "TOTAL LENGTH FROM HPS": 28.3
        }
      },
      {
        "size": "XXL",
        "rawSize": "XXL",
        "cm": {
          "CHEST": 66.0,
          "SHOULDER": 67.0,
          "1 / 2 ARMHOLE": 27.0,
          "SLEEVE LENGTH": 55.0,
          "TOTAL LENGTH FROM HPS": 74.0
        },
        "in": {
          "CHEST": 26.0,
          "SHOULDER": 26.4,
          "1 / 2 ARMHOLE": 10.6,
          "SLEEVE LENGTH": 21.7,
          "TOTAL LENGTH FROM HPS": 29.1
        }
      }
    ],
    "easeCm": 11.0
  },
  {
    "style": "MAW26BT039",
    "id": 15419236417714,
    "title": "Cotton Relaxed Pants",
    "rawTitle": "COTTON RELAXED PANTS",
    "handle": "cotton-relaxed-pants-maw26bt039-ecru",
    "url": "https://pk.lamaretail.com/products/cotton-relaxed-pants-maw26bt039-ecru",
    "sizeChartUrl": "https://pk.lamaretail.com/pages/maw26bt039",
    "productType": "Pants",
    "color": "ECRU",
    "price": 6950,
    "compareAtPrice": 6950,
    "image": "https://cdn.shopify.com/s/files/1/0537/9771/6146/files/MAW26BT039-ECRU-COTTON-RELAXED-PANTS-9f998b_7.jpg?v=1793710996",
    "image2": "https://cdn.shopify.com/s/files/1/0537/9771/6146/files/MAW26BT039-ECRU-COTTON-RELAXED-PANTS-9f998b_5.jpg?v=1793710996",
    "gender": "man",
    "category": "bottoms",
    "bucket": "man_bottoms",
    "silhouette": "relaxed",
    "fitLabel": "Relaxed Everyday Pants",
    "stretch": "low",
    "note": "Relaxed thigh and straight drape with comfortable mid-rise waist.",
    "variants": [
      {
        "size": "S",
        "sku": "MAW26BT039-SML-ECR",
        "available": true
      },
      {
        "size": "M",
        "sku": "MAW26BT039-MED-ECR",
        "available": true
      },
      {
        "size": "L",
        "sku": "MAW26BT039-LRG-ECR",
        "available": false
      },
      {
        "size": "XL",
        "sku": "MAW26BT039-XLG-ECR",
        "available": true
      },
      {
        "size": "XXL",
        "sku": "MAW26BT039-XXL-ECR",
        "available": true
      }
    ],
    "specColumns": [
      "WAIST",
      "HIP WIDTH",
      "FRONT RISE",
      "BACK RISE",
      "OUTSEAM"
    ],
    "specs": [
      {
        "size": "S",
        "rawSize": "S",
        "cm": {
          "WAIST": 37.0,
          "HIP WIDTH": 57.5,
          "FRONT RISE": 31.5,
          "BACK RISE": 42.0,
          "OUTSEAM": 106.0
        },
        "in": {
          "WAIST": 14.6,
          "HIP WIDTH": 22.6,
          "FRONT RISE": 12.4,
          "BACK RISE": 16.5,
          "OUTSEAM": 41.7
        }
      },
      {
        "size": "M",
        "rawSize": "M",
        "cm": {
          "WAIST": 39.5,
          "HIP WIDTH": 60.0,
          "FRONT RISE": 32.5,
          "BACK RISE": 43.0,
          "OUTSEAM": 106.0
        },
        "in": {
          "WAIST": 15.6,
          "HIP WIDTH": 23.6,
          "FRONT RISE": 12.8,
          "BACK RISE": 16.9,
          "OUTSEAM": 41.7
        }
      },
      {
        "size": "L",
        "rawSize": "L",
        "cm": {
          "WAIST": 42.0,
          "HIP WIDTH": 62.5,
          "FRONT RISE": 33.5,
          "BACK RISE": 44.0,
          "OUTSEAM": 107.0
        },
        "in": {
          "WAIST": 16.5,
          "HIP WIDTH": 24.6,
          "FRONT RISE": 13.2,
          "BACK RISE": 17.3,
          "OUTSEAM": 42.1
        }
      },
      {
        "size": "XL",
        "rawSize": "XL",
        "cm": {
          "WAIST": 44.5,
          "HIP WIDTH": 65.0,
          "FRONT RISE": 34.5,
          "BACK RISE": 45.0,
          "OUTSEAM": 107.0
        },
        "in": {
          "WAIST": 17.5,
          "HIP WIDTH": 25.6,
          "FRONT RISE": 13.6,
          "BACK RISE": 17.7,
          "OUTSEAM": 42.1
        }
      },
      {
        "size": "XXL",
        "rawSize": "2XL",
        "cm": {
          "WAIST": 47.0,
          "HIP WIDTH": 67.5,
          "FRONT RISE": 35.5,
          "BACK RISE": 46.0,
          "OUTSEAM": 108.0
        },
        "in": {
          "WAIST": 18.5,
          "HIP WIDTH": 26.6,
          "FRONT RISE": 14.0,
          "BACK RISE": 18.1,
          "OUTSEAM": 42.5
        }
      }
    ],
    "waistEaseCm": 0.5,
    "hipMode": "half"
  },
  {
    "style": "MAW26BT017",
    "id": 15453296001202,
    "title": "Pinstriped Slacks",
    "rawTitle": "PINSTRIPED SLACKS",
    "handle": "pinstriped-slacks-maw26bt017-black",
    "url": "https://pk.lamaretail.com/products/pinstriped-slacks-maw26bt017-black",
    "sizeChartUrl": "https://pk.lamaretail.com/pages/maw26bt017",
    "productType": "Pants",
    "color": "BLACK",
    "price": 10950,
    "compareAtPrice": 10950,
    "image": "https://cdn.shopify.com/s/files/1/0537/9771/6146/files/MAW26BT017-BLACK-PINSTRIPED-SLACKS-000000_4.jpg?v=1794812421",
    "image2": "https://cdn.shopify.com/s/files/1/0537/9771/6146/files/MAW26BT017-BLACK-PINSTRIPED-SLACKS-000000_5.jpg?v=1794812421",
    "gender": "man",
    "category": "bottoms",
    "bucket": "man_bottoms",
    "silhouette": "tailored",
    "fitLabel": "Tailored Pinstripe Slacks",
    "stretch": "none",
    "note": "Crisp tailored trouser cut \u2014 accurate waist matching recommended.",
    "variants": [
      {
        "size": "S",
        "sku": "MAW26BT017-SML-BLK",
        "available": true
      },
      {
        "size": "M",
        "sku": "MAW26BT017-MED-BLK",
        "available": true
      },
      {
        "size": "L",
        "sku": "MAW26BT017-LRG-BLK",
        "available": true
      },
      {
        "size": "XL",
        "sku": "MAW26BT017-XLG-BLK",
        "available": true
      },
      {
        "size": "XXL",
        "sku": "MAW26BT017-XXL-BLK",
        "available": false
      }
    ],
    "specColumns": [
      "WAIST",
      "HIP WIDTH",
      "FRONT RISE",
      "BACK RISE",
      "OUTSEAM"
    ],
    "specs": [
      {
        "size": "S",
        "rawSize": "S",
        "cm": {
          "WAIST": 36.5,
          "HIP WIDTH": 56.5,
          "FRONT RISE": 31.5,
          "BACK RISE": 43.0,
          "OUTSEAM": 106.0
        },
        "in": {
          "WAIST": 14.4,
          "HIP WIDTH": 22.2,
          "FRONT RISE": 12.4,
          "BACK RISE": 16.9,
          "OUTSEAM": 41.7
        }
      },
      {
        "size": "M",
        "rawSize": "M",
        "cm": {
          "WAIST": 39.0,
          "HIP WIDTH": 59.0,
          "FRONT RISE": 32.5,
          "BACK RISE": 44.0,
          "OUTSEAM": 107.0
        },
        "in": {
          "WAIST": 15.4,
          "HIP WIDTH": 23.2,
          "FRONT RISE": 12.8,
          "BACK RISE": 17.3,
          "OUTSEAM": 42.1
        }
      },
      {
        "size": "L",
        "rawSize": "L",
        "cm": {
          "WAIST": 41.5,
          "HIP WIDTH": 61.5,
          "FRONT RISE": 33.5,
          "BACK RISE": 45.0,
          "OUTSEAM": 108.0
        },
        "in": {
          "WAIST": 16.3,
          "HIP WIDTH": 24.2,
          "FRONT RISE": 13.2,
          "BACK RISE": 17.7,
          "OUTSEAM": 42.5
        }
      },
      {
        "size": "XL",
        "rawSize": "XL",
        "cm": {
          "WAIST": 44.0,
          "HIP WIDTH": 64.0,
          "FRONT RISE": 34.5,
          "BACK RISE": 46.0,
          "OUTSEAM": 109.0
        },
        "in": {
          "WAIST": 17.3,
          "HIP WIDTH": 25.2,
          "FRONT RISE": 13.6,
          "BACK RISE": 18.1,
          "OUTSEAM": 42.9
        }
      },
      {
        "size": "XXL",
        "rawSize": "2XL",
        "cm": {
          "WAIST": 46.5,
          "HIP WIDTH": 66.5,
          "FRONT RISE": 35.5,
          "BACK RISE": 47.0,
          "OUTSEAM": 110.0
        },
        "in": {
          "WAIST": 18.3,
          "HIP WIDTH": 26.2,
          "FRONT RISE": 14.0,
          "BACK RISE": 18.5,
          "OUTSEAM": 43.3
        }
      }
    ],
    "waistEaseCm": 0.0,
    "hipMode": "half"
  },
  {
    "style": "MAW26BT253",
    "id": 15453284958386,
    "title": "Drawstring Chinos",
    "rawTitle": "DRAWSTRING CHINOS",
    "handle": "drawstring-chinos-maw26bt253-olive",
    "url": "https://pk.lamaretail.com/products/drawstring-chinos-maw26bt253-olive",
    "sizeChartUrl": "https://pk.lamaretail.com/pages/maw26bt253",
    "productType": "Pants",
    "color": "OLIVE",
    "price": 6450,
    "compareAtPrice": 6450,
    "image": "https://cdn.shopify.com/s/files/1/0537/9771/6146/files/MAW26BT253-OLIVE-a3957b_1.jpg?v=1793972637",
    "image2": "https://cdn.shopify.com/s/files/1/0537/9771/6146/files/MAW26BT253-OLIVE-a3957b_2.jpg?v=1793972637",
    "gender": "man",
    "category": "bottoms",
    "bucket": "man_bottoms",
    "silhouette": "relaxed",
    "fitLabel": "Drawstring Casual Chinos",
    "stretch": "drawstring",
    "note": "Adjustable drawstring waist; numeric sizes 28\u201336 map to S\u20132XL specs.",
    "variants": [
      {
        "size": "28",
        "sku": "MAW26BT253-028-OLV",
        "available": true
      },
      {
        "size": "30",
        "sku": "MAW26BT253-030-OLV",
        "available": true
      },
      {
        "size": "32",
        "sku": "MAW26BT253-032-OLV",
        "available": true
      },
      {
        "size": "34",
        "sku": "MAW26BT253-034-OLV",
        "available": true
      },
      {
        "size": "36",
        "sku": "MAW26BT253-036-OLV",
        "available": true
      }
    ],
    "specColumns": [
      "WAIST",
      "HIP WIDTH",
      "FRONT RISE",
      "BACK RISE",
      "INSEAM"
    ],
    "specs": [
      {
        "size": "28",
        "rawSize": "S",
        "cm": {
          "WAIST": 40.0,
          "HIP WIDTH": 52.1,
          "FRONT RISE": 30.0,
          "BACK RISE": 39.5,
          "INSEAM": 74.4
        },
        "in": {
          "WAIST": 15.7,
          "HIP WIDTH": 20.5,
          "FRONT RISE": 11.8,
          "BACK RISE": 15.6,
          "INSEAM": 29.3
        }
      },
      {
        "size": "30",
        "rawSize": "M",
        "cm": {
          "WAIST": 42.5,
          "HIP WIDTH": 54.3,
          "FRONT RISE": 31.0,
          "BACK RISE": 41.0,
          "INSEAM": 76.2
        },
        "in": {
          "WAIST": 16.7,
          "HIP WIDTH": 21.4,
          "FRONT RISE": 12.2,
          "BACK RISE": 16.1,
          "INSEAM": 30.0
        }
      },
      {
        "size": "32",
        "rawSize": "L",
        "cm": {
          "WAIST": 45.0,
          "HIP WIDTH": 56.5,
          "FRONT RISE": 32.0,
          "BACK RISE": 42.5,
          "INSEAM": 78.0
        },
        "in": {
          "WAIST": 17.7,
          "HIP WIDTH": 22.2,
          "FRONT RISE": 12.6,
          "BACK RISE": 16.7,
          "INSEAM": 30.7
        }
      },
      {
        "size": "34",
        "rawSize": "XL",
        "cm": {
          "WAIST": 47.5,
          "HIP WIDTH": 58.7,
          "FRONT RISE": 33.0,
          "BACK RISE": 44.0,
          "INSEAM": 79.8
        },
        "in": {
          "WAIST": 18.7,
          "HIP WIDTH": 23.1,
          "FRONT RISE": 13.0,
          "BACK RISE": 17.3,
          "INSEAM": 31.4
        }
      },
      {
        "size": "36",
        "rawSize": "2XL",
        "cm": {
          "WAIST": 50.0,
          "HIP WIDTH": 60.9,
          "FRONT RISE": 34.0,
          "BACK RISE": 45.5,
          "INSEAM": 81.6
        },
        "in": {
          "WAIST": 19.7,
          "HIP WIDTH": 24.0,
          "FRONT RISE": 13.4,
          "BACK RISE": 17.9,
          "INSEAM": 32.1
        }
      }
    ],
    "waistEaseCm": 2.0,
    "hipMode": "half"
  },
  {
    "style": "WFW26HL041",
    "id": 15453292200114,
    "title": "Mini Block Heels",
    "rawTitle": "MINI BLOCK HEELS",
    "handle": "mini-block-heels-wfw26hl041-taupe",
    "url": "https://pk.lamaretail.com/products/mini-block-heels-wfw26hl041-taupe",
    "sizeChartUrl": "https://pk.lamaretail.com/products/mini-block-heels-wfw26hl041-taupe",
    "productType": "Slip On",
    "color": "TAUPE",
    "price": 7950,
    "compareAtPrice": 7950,
    "image": "https://cdn.shopify.com/s/files/1/0537/9771/6146/files/WFW26HL041-TAUPE_1.jpg?v=1795611694",
    "image2": "https://cdn.shopify.com/s/files/1/0537/9771/6146/files/WFW26HL041-TAUPE_3.jpg?v=1795611694",
    "gender": "woman",
    "category": "shoes",
    "bucket": "woman_shoes",
    "silhouette": "heels",
    "fitLabel": "Structured Mini Block Heels",
    "stretch": "none",
    "note": "True-to-size EU last; wide feet may prefer going up 1 EU size for toe comfort.",
    "variants": [
      {
        "size": "36",
        "sku": "WFW26HL041-036-TPE",
        "available": false
      },
      {
        "size": "37",
        "sku": "WFW26HL041-037-TPE",
        "available": false
      },
      {
        "size": "38",
        "sku": "WFW26HL041-038-TPE",
        "available": true
      },
      {
        "size": "39",
        "sku": "WFW26HL041-039-TPE",
        "available": true
      },
      {
        "size": "40",
        "sku": "WFW26HL041-040-TPE",
        "available": true
      },
      {
        "size": "41",
        "sku": "WFW26HL041-041-TPE",
        "available": false
      }
    ],
    "shoeChart": [
      {
        "size": "35",
        "cmMin": 21.5,
        "cmMax": 22.0,
        "eu": "35",
        "uk": "2",
        "us": "5"
      },
      {
        "size": "36",
        "cmMin": 22.1,
        "cmMax": 22.7,
        "eu": "36",
        "uk": "3",
        "us": "6"
      },
      {
        "size": "37",
        "cmMin": 22.8,
        "cmMax": 23.4,
        "eu": "37",
        "uk": "4",
        "us": "7"
      },
      {
        "size": "38",
        "cmMin": 23.5,
        "cmMax": 24.0,
        "eu": "38",
        "uk": "5",
        "us": "8"
      },
      {
        "size": "39",
        "cmMin": 24.1,
        "cmMax": 24.7,
        "eu": "39",
        "uk": "6",
        "us": "9"
      },
      {
        "size": "40",
        "cmMin": 24.8,
        "cmMax": 25.4,
        "eu": "40",
        "uk": "7",
        "us": "10"
      },
      {
        "size": "41",
        "cmMin": 25.5,
        "cmMax": 26.0,
        "eu": "41",
        "uk": "8",
        "us": "11"
      }
    ]
  },
  {
    "style": "WFW25BT004",
    "id": 8999922663602,
    "title": "Block Leather Boots",
    "rawTitle": "BLOCK LEATHER BOOTS",
    "handle": "block-leather-boots-wfw25bt004-light-brown",
    "url": "https://pk.lamaretail.com/products/block-leather-boots-wfw25bt004-light-brown",
    "sizeChartUrl": "https://pk.lamaretail.com/products/block-leather-boots-wfw25bt004-light-brown",
    "productType": "Chelsea Boots",
    "color": "LIGHT BROWN",
    "price": 11950,
    "compareAtPrice": 11950,
    "image": "https://cdn.shopify.com/s/files/1/0537/9771/6146/files/wfw25bt004-light-brown-BLOCKLEATHERBOOTS_2.jpg?v=1795625409",
    "image2": "https://cdn.shopify.com/s/files/1/0537/9771/6146/files/wfw25bt004-light-brown-BLOCKLEATHERBOOTS_3.jpg?v=1795625409",
    "gender": "woman",
    "category": "shoes",
    "bucket": "woman_shoes",
    "silhouette": "boots",
    "fitLabel": "Leather Chelsea Boots",
    "stretch": "none",
    "note": "Designed for medium winter socks \u2014 true to EU length chart.",
    "variants": [
      {
        "size": "36",
        "sku": "WFW25BT004-036-LBR",
        "available": false
      },
      {
        "size": "37",
        "sku": "WFW25BT004-037-LBR",
        "available": true
      },
      {
        "size": "38",
        "sku": "WFW25BT004-038-LBR",
        "available": true
      },
      {
        "size": "39",
        "sku": "WFW25BT004-039-LBR",
        "available": true
      },
      {
        "size": "40",
        "sku": "WFW25BT004-040-LBR",
        "available": true
      },
      {
        "size": "41",
        "sku": "WFW25BT004-041-LBR",
        "available": true
      }
    ],
    "shoeChart": [
      {
        "size": "35",
        "cmMin": 21.5,
        "cmMax": 22.0,
        "eu": "35",
        "uk": "2",
        "us": "5"
      },
      {
        "size": "36",
        "cmMin": 22.1,
        "cmMax": 22.7,
        "eu": "36",
        "uk": "3",
        "us": "6"
      },
      {
        "size": "37",
        "cmMin": 22.8,
        "cmMax": 23.4,
        "eu": "37",
        "uk": "4",
        "us": "7"
      },
      {
        "size": "38",
        "cmMin": 23.5,
        "cmMax": 24.0,
        "eu": "38",
        "uk": "5",
        "us": "8"
      },
      {
        "size": "39",
        "cmMin": 24.1,
        "cmMax": 24.7,
        "eu": "39",
        "uk": "6",
        "us": "9"
      },
      {
        "size": "40",
        "cmMin": 24.8,
        "cmMax": 25.4,
        "eu": "40",
        "uk": "7",
        "us": "10"
      },
      {
        "size": "41",
        "cmMin": 25.5,
        "cmMax": 26.0,
        "eu": "41",
        "uk": "8",
        "us": "11"
      }
    ]
  },
  {
    "style": "MFW26LF028",
    "id": 8792372871346,
    "title": "Chunky Suede Loafers",
    "rawTitle": "CHUNKY SUEDE LOAFERS",
    "handle": "chunky-suede-loafers-mfw26lf028-dark-brown",
    "url": "https://pk.lamaretail.com/products/chunky-suede-loafers-mfw26lf028-dark-brown",
    "sizeChartUrl": "https://pk.lamaretail.com/products/chunky-suede-loafers-mfw26lf028-dark-brown",
    "productType": "Loafers",
    "color": "DARK BROWN",
    "price": 12950,
    "compareAtPrice": 12950,
    "image": "https://cdn.shopify.com/s/files/1/0537/9771/6146/files/MFW26LF028-DARKBROWN-CHUNKY-SUEDE-LOAFERS-3b221b_5.jpg?v=1793706175",
    "image2": "https://cdn.shopify.com/s/files/1/0537/9771/6146/files/MFW26LF028-DARKBROWN-CHUNKY-SUEDE-LOAFERS-3b221b_6.jpg?v=1793706175",
    "gender": "man",
    "category": "shoes",
    "bucket": "man_shoes",
    "silhouette": "loafers",
    "fitLabel": "Chunky Suede Loafers",
    "stretch": "low",
    "note": "Slip-on suede softens slightly with wear \u2014 snug heel fit recommended.",
    "variants": [
      {
        "size": "40",
        "sku": "MFW26LF028-040-DBR",
        "available": true
      },
      {
        "size": "41",
        "sku": "MFW26LF028-041-DBR",
        "available": true
      },
      {
        "size": "42",
        "sku": "MFW26LF028-042-DBR",
        "available": true
      },
      {
        "size": "43",
        "sku": "MFW26LF028-043-DBR",
        "available": true
      },
      {
        "size": "44",
        "sku": "MFW26LF028-044-DBR",
        "available": true
      },
      {
        "size": "45",
        "sku": "MFW26LF028-045-DBR",
        "available": true
      },
      {
        "size": "46",
        "sku": "MFW26LF028-046-DBR",
        "available": true
      }
    ],
    "shoeChart": [
      {
        "size": "39",
        "cmMin": 24.1,
        "cmMax": 24.7,
        "eu": "39",
        "uk": "5",
        "us": "6"
      },
      {
        "size": "40",
        "cmMin": 24.8,
        "cmMax": 25.4,
        "eu": "40",
        "uk": "6",
        "us": "7"
      },
      {
        "size": "41",
        "cmMin": 25.5,
        "cmMax": 26.0,
        "eu": "41",
        "uk": "7",
        "us": "8"
      },
      {
        "size": "42",
        "cmMin": 26.1,
        "cmMax": 26.7,
        "eu": "42",
        "uk": "8",
        "us": "9"
      },
      {
        "size": "43",
        "cmMin": 26.8,
        "cmMax": 27.4,
        "eu": "43",
        "uk": "9",
        "us": "10"
      },
      {
        "size": "44",
        "cmMin": 27.5,
        "cmMax": 28.0,
        "eu": "44",
        "uk": "10",
        "us": "11"
      },
      {
        "size": "45",
        "cmMin": 28.1,
        "cmMax": 28.7,
        "eu": "45",
        "uk": "11",
        "us": "12"
      },
      {
        "size": "46",
        "cmMin": 28.8,
        "cmMax": 29.4,
        "eu": "46",
        "uk": "12",
        "us": "13"
      }
    ]
  },
  {
    "style": "MFW26SH004",
    "id": 8792375034034,
    "title": "Chunky Suede Lace-Up",
    "rawTitle": "CHUNKY SUEDE LACE-UP",
    "handle": "chunky-suede-lace-up-mfw26sh004-dark-brown",
    "url": "https://pk.lamaretail.com/products/chunky-suede-lace-up-mfw26sh004-dark-brown",
    "sizeChartUrl": "https://pk.lamaretail.com/products/chunky-suede-lace-up-mfw26sh004-dark-brown",
    "productType": "Lace-Up",
    "color": "DARK BROWN",
    "price": 13950,
    "compareAtPrice": 13950,
    "image": "https://cdn.shopify.com/s/files/1/0537/9771/6146/files/MFW26SH004-DARKBROWN-CHUNKY-SUEDE-LACEUP-352621_7.jpg?v=1793796141",
    "image2": "https://cdn.shopify.com/s/files/1/0537/9771/6146/files/MFW26SH004-DARKBROWN-CHUNKY-SUEDE-LACEUP-352621_5.jpg?v=1793796141",
    "gender": "man",
    "category": "shoes",
    "bucket": "man_shoes",
    "silhouette": "laceup",
    "fitLabel": "Chunky Suede Lace-Up",
    "stretch": "none",
    "note": "Adjustable lace vamp accommodates standard to slightly wide insteps cleanly.",
    "variants": [
      {
        "size": "40",
        "sku": "MFW26SH004-040-DBR",
        "available": true
      },
      {
        "size": "41",
        "sku": "MFW26SH004-041-DBR",
        "available": true
      },
      {
        "size": "42",
        "sku": "MFW26SH004-042-DBR",
        "available": true
      },
      {
        "size": "43",
        "sku": "MFW26SH004-043-DBR",
        "available": true
      },
      {
        "size": "44",
        "sku": "MFW26SH004-044-DBR",
        "available": true
      },
      {
        "size": "45",
        "sku": "MFW26SH004-045-DBR",
        "available": true
      },
      {
        "size": "46",
        "sku": "MFW26SH004-046-DBR",
        "available": true
      }
    ],
    "shoeChart": [
      {
        "size": "39",
        "cmMin": 24.1,
        "cmMax": 24.7,
        "eu": "39",
        "uk": "5",
        "us": "6"
      },
      {
        "size": "40",
        "cmMin": 24.8,
        "cmMax": 25.4,
        "eu": "40",
        "uk": "6",
        "us": "7"
      },
      {
        "size": "41",
        "cmMin": 25.5,
        "cmMax": 26.0,
        "eu": "41",
        "uk": "7",
        "us": "8"
      },
      {
        "size": "42",
        "cmMin": 26.1,
        "cmMax": 26.7,
        "eu": "42",
        "uk": "8",
        "us": "9"
      },
      {
        "size": "43",
        "cmMin": 26.8,
        "cmMax": 27.4,
        "eu": "43",
        "uk": "9",
        "us": "10"
      },
      {
        "size": "44",
        "cmMin": 27.5,
        "cmMax": 28.0,
        "eu": "44",
        "uk": "10",
        "us": "11"
      },
      {
        "size": "45",
        "cmMin": 28.1,
        "cmMax": 28.7,
        "eu": "45",
        "uk": "11",
        "us": "12"
      },
      {
        "size": "46",
        "cmMin": 28.8,
        "cmMax": 29.4,
        "eu": "46",
        "uk": "12",
        "us": "13"
      }
    ]
  }
];
