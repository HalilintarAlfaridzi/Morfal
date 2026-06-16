import { assetPath } from "../utils/assetPath";

const images = {
  oxford: assetPath("images/hero/morfal-oxford-hero.png"),
  monk: assetPath("images/products/morfal-monk-brown.png"),
  loafer: assetPath("images/products/morfal-loafer-black.png")
};

const galleryFor = (primary, secondary = images.oxford) => [
  primary,
  secondary,
  images.monk
].filter(Boolean);

export const products = [
  {
    id: "morfal-crown-oxford-black",
    slug: "morfal-crown-oxford-black",
    name: "MORFAL Crown Oxford Black",
    brand: "MORFAL",
    category: "Oxford Shoes",
    price: 1650000,
    color: "Black",
    sizes: [39, 40, 41, 42, 43, 44],
    material: "Polished calf-finish leather",
    description:
      "A flagship black Oxford with a sharp cap toe, refined shine, and formal presence for interviews, executive meetings, and ceremonies.",
    suitableFor: ["Executive meetings", "Job interviews", "Formal ceremonies", "Black-tie events"],
    careInstructions:
      "Wipe with a soft cloth after wear, polish lightly, and store with shoe trees in a dry place.",
    image: images.oxford,
    gallery: galleryFor(images.oxford, images.loafer),
    isFeatured: true,
    isBestSeller: true
  },
  {
    id: "morfal-president-derby-black",
    slug: "morfal-president-derby-black",
    name: "MORFAL President Derby Black",
    brand: "MORFAL",
    category: "Derby Shoes",
    price: 1450000,
    color: "Black",
    sizes: [40, 41, 42, 43, 44],
    material: "Structured polished leather",
    description:
      "A formal Derby with a more flexible fit while keeping the premium MORFAL silhouette clean and authoritative.",
    suitableFor: ["Office work", "Client presentations", "Seminars"],
    careInstructions:
      "Brush dust away before polishing and allow the shoes to breathe before storage.",
    image: images.oxford,
    gallery: galleryFor(images.oxford, images.monk),
    isFeatured: true
  },
  {
    id: "morfal-oyster-loafer-black",
    slug: "morfal-oyster-loafer-black",
    name: "MORFAL Oyster Loafer Black",
    brand: "MORFAL",
    category: "Loafers",
    price: 1280000,
    color: "Black",
    sizes: [39, 40, 41, 42, 43],
    material: "Gloss-finished leather with soft lining",
    description:
      "A polished black loafer with a slim profile for modern professionals who want formal style without laces.",
    suitableFor: ["Daily office wear", "Campus presentations", "Smart formal dinners"],
    careInstructions:
      "Clean with a microfiber cloth and avoid direct heat when drying.",
    image: images.loafer,
    gallery: galleryFor(images.loafer, images.oxford),
    isFeatured: true,
    isBestSeller: true
  },
  {
    id: "morfal-dual-monk-dark-brown",
    slug: "morfal-dual-monk-dark-brown",
    name: "MORFAL Dual Monk Dark Brown",
    brand: "MORFAL",
    category: "Monk Strap Shoes",
    price: 1720000,
    color: "Dark Brown",
    sizes: [40, 41, 42, 43, 44],
    material: "Burnished leather with champagne buckle detail",
    description:
      "A dark brown monk strap with quiet shine and gold-tone hardware for standout formal occasions.",
    suitableFor: ["Business meetings", "Formal dinners", "Graduation", "Premium events"],
    careInstructions:
      "Store with buckles fastened loosely and polish with a neutral leather cream.",
    image: images.monk,
    gallery: galleryFor(images.monk, images.oxford),
    isFeatured: true,
    isBestSeller: true
  },
  {
    id: "morfal-datejust-slip-on-black",
    slug: "morfal-datejust-slip-on-black",
    name: "MORFAL Datejust Slip-On Black",
    brand: "MORFAL",
    category: "Formal Slip-On Shoes",
    price: 980000,
    color: "Black",
    sizes: [39, 40, 41, 42, 43],
    material: "Smooth synthetic leather with cushioned insole",
    description:
      "A practical slip-on with a premium black finish for school, campus, and daily professional routines.",
    suitableFor: ["School events", "Daily campus wear", "Office routines"],
    careInstructions:
      "Wipe gently after use and keep the pair in a cool, dry place.",
    image: images.loafer,
    gallery: galleryFor(images.loafer, images.monk),
    isFeatured: true
  },
  {
    id: "morfal-heritage-oxford-dark-brown",
    slug: "morfal-heritage-oxford-dark-brown",
    name: "MORFAL Heritage Oxford Dark Brown",
    brand: "MORFAL",
    category: "Oxford Shoes",
    price: 1880000,
    color: "Dark Brown",
    sizes: [40, 41, 42, 43, 44],
    material: "Burnished leather finish",
    description:
      "A premium dark brown Oxford for formal occasions that need a more distinguished, mature look.",
    suitableFor: ["Important meetings", "Executive wear", "Formal celebrations"],
    careInstructions:
      "Use a dry brush first, then a soft cloth and light polish to maintain the finish.",
    image: images.monk,
    gallery: galleryFor(images.monk, images.loafer),
    isBestSeller: true
  }
];
