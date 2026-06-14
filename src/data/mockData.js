export const brands = [
  {
    id: 'amazon', name: 'Amazon', logo: '🛒', category: 'Shopping',
    gc: { rates: { upi: 10, cc: 8 }, amounts: [100, 250, 500, 1000, 2000], min: 100, max: 10000 },
    ccOffer: { cardId: 'hdfc-regalia', discount: '5% off', maxBenefit: 500, confidence: 'high', description: '5% off on Amazon Pay', validTill: '31 Jul 2026' },
    affiliate: { code: 'AMZN5', discount: 'Extra 5%', fcPer1k: 50, expiry: '30 Jun 2026' },
    pathData: { onAmount: 2000, pathA: 200, pathB: 126, pathBAffiliate: 176, recommended: 'A' },
  },
  {
    id: 'zomato', name: 'Zomato', logo: '🍕', category: 'Food',
    gc: { rates: { upi: 2, cc: 0 }, amounts: [100, 250, 500, 1000], min: 100, max: 5000 },
    ccOffer: { cardId: 'hdfc-regalia', discount: '10% off', maxBenefit: 100, confidence: 'medium', description: '10% off on Zomato orders', validTill: '30 Jun 2026' },
    affiliate: null,
    pathData: { onAmount: 1000, pathA: 20, pathB: 126, recommended: 'B' },
  },
  {
    id: 'croma', name: 'Croma', logo: '📱', category: 'Electronics',
    gc: { rates: { upi: 6, cc: 4 }, amounts: [500, 1000, 2000, 5000], min: 500, max: 50000 },
    ccOffer: null,
    affiliate: { code: 'CROMA5', discount: '5% off site-wide', fcPer1k: 50, expiry: '30 Jun 2026' },
    pathData: { onAmount: 5000, pathA: 300, pathB: null, recommended: 'A' },
  },
  {
    id: 'swiggy', name: 'Swiggy', logo: '🛵', category: 'Food',
    gc: { rates: { upi: 5, cc: 3 }, amounts: [100, 250, 500, 1000], min: 100, max: 5000 },
    ccOffer: null,
    affiliate: { code: 'SWIGGY10', discount: '10% off', fcPer1k: 40, expiry: '15 Jun 2026' },
    pathData: null,
  },
  {
    id: 'myntra', name: 'Myntra', logo: '👗', category: 'Fashion',
    gc: { rates: { upi: 6, cc: 4 }, amounts: [250, 500, 1000, 2000], min: 250, max: 10000 },
    ccOffer: { cardId: 'axis-flipkart', discount: '4% off', maxBenefit: 200, confidence: 'high', description: '4% off on Myntra', validTill: '31 Jul 2026' },
    affiliate: { code: 'MYNTRA6', discount: '6% off', fcPer1k: 60, expiry: '30 Jun 2026' },
    pathData: null,
  },
  {
    id: 'nykaa', name: 'Nykaa', logo: '💄', category: 'Beauty',
    gc: { rates: { upi: 6, cc: 4 }, amounts: [250, 500, 1000], min: 250, max: 5000 },
    ccOffer: null,
    affiliate: { code: 'NYK6', discount: '6% off', fcPer1k: 60, expiry: null },
    pathData: null,
  },
  {
    id: 'boat', name: 'boAt', logo: '🎧', category: 'Electronics',
    gc: null,
    ccOffer: null,
    affiliate: { code: 'BOAT10', discount: '10% off', fcPer1k: 80, expiry: '30 Jun 2026' },
    pathData: null,
  },
  {
    id: 'makemytrip', name: 'MakeMyTrip', logo: '✈️', category: 'Travel',
    gc: { rates: { upi: 8, cc: 6 }, amounts: [500, 1000, 2000, 5000], min: 500, max: 50000 },
    ccOffer: null,
    affiliate: { code: 'MMT5', discount: '5% off', fcPer1k: 50, expiry: '31 Jul 2026' },
    pathData: null,
  },
  {
    id: 'flipkart', name: 'Flipkart', logo: '🏪', category: 'Shopping',
    gc: { rates: { upi: 4, cc: 2 }, amounts: [100, 250, 500, 1000, 2000], min: 100, max: 10000 },
    ccOffer: { cardId: 'axis-flipkart', discount: '5% off', maxBenefit: 500, confidence: 'high', description: '5% off on Flipkart', validTill: '31 Jul 2026' },
    affiliate: null,
    pathData: null,
  },
  {
    id: 'bigbasket', name: 'BigBasket', logo: '🥬', category: 'Grocery',
    gc: { rates: { upi: 5, cc: 3 }, amounts: [250, 500, 1000], min: 250, max: 5000 },
    ccOffer: null,
    affiliate: { code: 'BB5', discount: '5% off', fcPer1k: 50, expiry: '30 Jun 2026' },
    pathData: null,
  },
  {
    id: 'irctc', name: 'IRCTC', logo: '🚂', category: 'Travel',
    gc: { rates: { upi: 3, cc: 1 }, amounts: [500, 1000, 2000], min: 500, max: 10000 },
    ccOffer: null,
    affiliate: null,
    pathData: null,
  },
  {
    id: 'inox', name: 'INOX', logo: '🎬', category: 'Entertainment',
    gc: { rates: { upi: 5, cc: 3 }, amounts: [250, 500, 1000], min: 250, max: 5000 },
    ccOffer: null,
    affiliate: null,
    pathData: null,
  },
];

export const cardCatalog = [
  {
    id: 'hdfc-regalia', name: 'HDFC Regalia', bank: 'HDFC', color: '#1a365d',
    bestFor: ['Dining', 'Travel', 'Online Shopping'],
    tagline: 'Premium travel & lifestyle card',
    rewardStructure: [
      { category: 'Dining', rate: '4 RP / ₹150', value: '₹0.013' },
      { category: 'Travel', rate: '4 RP / ₹150', value: '₹0.013' },
      { category: 'Online Shopping', rate: '4 RP / ₹150', value: '₹0.013' },
      { category: 'Fuel', rate: '4 RP / ₹150', value: '₹0.013' },
      { category: 'Utilities', rate: '1 RP / ₹150', value: '₹0.003' },
      { category: 'Gift Cards', rate: '0 (excluded)', value: '₹0.000', highlight: true },
      { category: 'Default', rate: '2 RP / ₹150', value: '₹0.007' },
    ],
    gcEarningAllowed: false,
    fees: { joining: 2500, annual: 2500, joiningWaiver: '₹1L first-year spend', annualWaiver: '₹3L annual spend' },
    rpOptions: [
      { partner: 'Club Vistara', ratio: '1:1', value: '₹0.45/RP', best: true },
      { partner: 'Air India', ratio: '1:2', value: '₹0.28/RP' },
      { partner: 'IndiGo', ratio: '2:1', value: '₹0.30/RP' },
      { partner: 'Statement Credit', ratio: '—', value: '₹0.25/RP' },
    ],
  },
  {
    id: 'axis-flipkart', name: 'Axis Flipkart Credit Card', bank: 'Axis', color: '#e85d04',
    bestFor: ['Flipkart', 'Myntra'],
    tagline: 'Best for Flipkart ecosystem',
    rewardStructure: [
      { category: 'Flipkart', rate: '5%', value: '₹0.05' },
      { category: 'Myntra', rate: '4%', value: '₹0.04' },
      { category: 'Others', rate: '1.5%', value: '₹0.015' },
    ],
    gcEarningAllowed: true,
    fees: { joining: 500, annual: 500, joiningWaiver: 'nil', annualWaiver: '₹2L annual spend' },
    rpOptions: [{ partner: 'Statement Credit', ratio: '—', value: '₹0.20/RP' }],
  },
  {
    id: 'icici-amazon-pay', name: 'Amazon Pay ICICI', bank: 'ICICI', color: '#f96c00',
    bestFor: ['Amazon', 'Online Shopping'],
    tagline: 'Best for Amazon shopping',
    rewardStructure: [
      { category: 'Amazon (Prime)', rate: '5%', value: '₹0.05' },
      { category: 'Amazon (Non-Prime)', rate: '3%', value: '₹0.03' },
      { category: 'Others', rate: '1%', value: '₹0.01' },
    ],
    gcEarningAllowed: false,
    fees: { joining: 0, annual: 0 },
    rpOptions: [],
  },
  {
    id: 'sbi-cashback', name: 'SBI Cashback Card', bank: 'SBI', color: '#1e40af',
    bestFor: ['Online Shopping', 'Groceries'],
    tagline: 'Flat 5% on all online spends',
    rewardStructure: [
      { category: 'Online (Eligible)', rate: '5%', value: '₹0.05' },
      { category: 'Offline', rate: '1%', value: '₹0.01' },
    ],
    gcEarningAllowed: false,
    fees: { joining: 999, annual: 999, annualWaiver: '₹2L annual spend' },
    rpOptions: [],
  },
  {
    id: 'amex-gold', name: 'Amex Gold Charge Card', bank: 'Amex', color: '#b7860c',
    bestFor: ['Dining', 'Travel', 'Lifestyle'],
    tagline: 'Flexible Membership Rewards points',
    rewardStructure: [
      { category: 'All Spends', rate: '1 MR / ₹50', value: '₹0.025–0.05' },
    ],
    gcEarningAllowed: true,
    fees: { joining: 1000, annual: 4500 },
    rpOptions: [],
  },
];

export const gcCategories = ['All', 'Food', 'Shopping', 'Travel', 'Entertainment', 'Fuel', 'Grocery'];

export const homeOffers = [
  { emoji: '🎁', text: 'Amazon GC — earn 100 FC on ₹1,000' },
  { emoji: '💳', text: 'HDFC Regalia: 10% off at Zomato (direct pay)' },
  { emoji: '🏷️', text: 'Myntra deal — 6% off + earn FC' },
];

export const brandDeals = [
  { brandId: 'boat', name: 'boAt', fcRate: '80 FC', logo: '🎧' },
  { brandId: 'nykaa', name: 'Nykaa', fcRate: '60 FC', logo: '💄' },
  { brandId: 'amazon', name: 'Amazon', fcRate: '100 FC', logo: '🛒' },
  { brandId: 'myntra', name: 'Myntra', fcRate: '60 FC', logo: '👗' },
  { brandId: 'makemytrip', name: 'MakeMyTrip', fcRate: '80 FC', logo: '✈️' },
];

export const trendingBrands = [
  { name: 'Myntra', brandId: 'myntra' },
  { name: 'Swiggy', brandId: 'swiggy' },
  { name: 'Nykaa', brandId: 'nykaa' },
  { name: 'boAt', brandId: 'boat' },
  { name: 'MakeMyTrip', brandId: 'makemytrip' },
];

export const recentSearches = [
  { name: 'Zomato', brandId: 'zomato' },
  { name: 'Amazon', brandId: 'amazon' },
  { name: 'Croma', brandId: 'croma' },
];

export const categories = [
  { name: 'Food', emoji: '🍕' },
  { name: 'Electronics', emoji: '📱' },
  { name: 'Fashion', emoji: '👗' },
  { name: 'Travel', emoji: '✈️' },
  { name: 'Beauty', emoji: '💄' },
  { name: 'Grocery', emoji: '🥬' },
];

export const fabSuggestions = [
  { id: 'food', label: '🍕 Food savings', query: 'Best way to save on food?' },
  { id: 'shopping', label: '🛍️ Shopping savings', query: 'Best way to save on shopping?' },
  { id: 'travel', label: '✈️ Travel savings', query: 'Best way to save on travel?' },
  { id: 'earn', label: '🪙 Earn more FC', query: 'How to earn more FC?' },
  { id: 'electronics', label: '📱 Electronics', query: 'Best deals on electronics?' },
  { id: 'compare', label: '💳 Card comparison', query: 'Compare my cards' },
];

export const fabResponses = {
  amazon: {
    brand: 'Amazon',
    hasCard: true,
    content: `For Amazon, here are your options:

Path A — FLIP Gift Card (Recommended ⭐)
  Buy ₹2,000 Amazon GC (UPI) → 🪙 200 FC (₹200)
  HDFC Regalia earns 0 RP on gift cards
  Net benefit: ₹200 (10%)

Path B — Pay with HDFC Regalia directly
  5% Amazon Pay CC offer → ₹100 savings
  HDFC rewards at online MCC → ₹26
  Net benefit: ₹126 (6.3%)

Path B + Affiliate combo
  HDFC 5% CC offer → ₹100
  HDFC rewards → ₹26
  Affiliate FC (via FLIP link) → 🪙 50 FC
  Net benefit: ₹176 (8.8%)

→ Path A saves the most at ₹200.
  Path B is better only if you have no FC to redeem.`,
    ctaA: 'Buy Amazon GC →',
    ctaB: 'Pay at Amazon with HDFC →',
    brandId: 'amazon',
  },
  zomato: {
    brand: 'Zomato',
    hasCard: true,
    content: `For Zomato, you have two options — pick one:

Path A — Buy Zomato GC first:
  🎁 ₹1,000 GC → earn 🪙 20 FC (₹20 value)
  ⚠️ HDFC Regalia earns 0 RP on gift cards
  ⚠️ CC offer won't apply when you pay with GC
  Net on ₹1,000: ₹20

Path B — Pay directly with HDFC Regalia: (Recommended ⭐)
  💳 10% off on Zomato (up to ₹100) → ₹100
  HDFC rewards at restaurant MCC → ₹26
  Net on ₹1,000: ₹126

→ Recommended: Path B (save ₹126 vs ₹20)
  Unless you have existing FC to redeem —
  then Path A can help close the gap.`,
    ctaA: 'Buy Zomato GC anyway',
    ctaB: 'Pay at Zomato with HDFC →',
    brandId: 'zomato',
  },
  croma: {
    brand: 'Croma',
    hasCard: true,
    content: `For Croma, here are your options:

💳 CC Offer on your HDFC Regalia:
   No current CC offer found for Croma.

🎁 FLIP Gift Card (Recommended ⭐):
   Buy ₹5,000 Croma GC → earn 🪙 300 FC (₹300 value)
   Pay via UPI (CC excluded from GC earning)
   Net on ₹5,000: ₹300 (6%)

🏷️ Affiliate Deal — Stack with GC:
   5% off site-wide (code: CROMA5)
   + earn 🪙 50 FC additional

Best Path for ₹5,000 on Croma:
  Step 1: Buy ₹5,000 Croma GC (UPI) → 🪙 300 FC
  Step 2: Shop via FLIP affiliate link → 🪙 50 FC
  Total: 350 FC (₹350 value) = 7% effective saving`,
    ctaA: 'Buy Croma GC →',
    ctaB: 'Shop Croma via FLIP →',
    brandId: 'croma',
  },
};
