# FLIP — Complete Prototype Developer Brief
### Value-Prop Ready UI · All P0/P1 Blockers Sorted
> **Version:** 2.0 · **Date:** June 2026 · **Scope:** Credit Card + FAB + Flip Coins + Gift Cards + Affiliate + Stacked Savings

---

## Changelog from v1.0

| Change | Reason |
|---|---|
| Removed entire Spending Analytics (SA) module | App v1 does not include CC statement scraping via SMS or Gmail |
| Removed milestone tracker | Depends on spend transaction data — no source in this version |
| Removed ₹ missed hero card from Home | No spend data to compute it |
| Removed FAB analytics responses | Same dependency |
| **Fixed stacking logic** — path comparison, not additive | GC and CC offer at brand MCC are mutually exclusive for most brands |
| Added `gc_earning_allowed` + `excluded_mccs[]` to card catalog requirements | Required for correct Path A calculation |
| **Added Brand Normalization** as a core infrastructure section | Three sources (CC, GC, Affiliate) have different brand names — this is a structural challenge, not a search bug |
| Updated Search result UI to handle imperfect normalization gracefully | The UI is the last line of defense when normalization is partial |

---

## Table of Contents

1. [Document Purpose & Assumptions](#1-document-purpose--assumptions)
2. [Design System Tokens](#2-design-system-tokens)
3. [App Navigation Architecture](#3-app-navigation-architecture)
4. [Home Screen](#4-home-screen)
5. [Brand Normalization — Cross-Source Infrastructure](#5-brand-normalization--cross-source-infrastructure)
6. [Search & Discovery — Unified Brand Search](#6-search--discovery--unified-brand-search)
7. [Credit Card Module — Complete Flow](#7-credit-card-module--complete-flow)
8. [Gift Card Module — Complete Flow](#8-gift-card-module--complete-flow)
9. [Affiliate Module — Admitad + CouponDunia](#9-affiliate-module--admitad--coupondunia)
10. [FAB — FLIP AI Bot — Complete Flow](#10-fab--flip-ai-bot--complete-flow)
11. [Flip Coins — Wallet & Retention](#11-flip-coins--wallet--retention)
12. [Pro Subscription Flow](#12-pro-subscription-flow)
13. [Refer & Earn Pro Flow](#13-refer--earn-pro-flow)
14. [Stacked Savings Engine — Corrected Logic](#14-stacked-savings-engine--corrected-logic)
15. [Reward Points (RP) Engine — Add-On](#15-reward-points-rp-engine--add-on)
16. [Priority-2 Tasks Included](#16-priority-2-tasks-included)
17. [Out-of-Scope for This Version](#17-out-of-scope-for-this-version)
18. [Universal Edge Cases & Interaction States](#18-universal-edge-cases--interaction-states)

---

## 1. Document Purpose & Assumptions

### Who This Is For
Single handoff spec for the developer and designer building FLIP's v1 prototype. Covers every screen, interaction, data binding, and calculation rule across all in-scope modules.

### What This App Version Does NOT Include
- **No SMS transaction parsing** — no regex, no Gemini fallback for transactions
- **No Gmail parsing** — CASA certification not yet obtained
- **No spend categorization model** — all SA tasks (SA-1 through SA-9) are out of scope
- **No "₹ missed" savings capture rate** — no spend data source in this version
- **No milestone spend tracker** — requires transaction history

These are Phase 2 (post-CASA). The app is entirely forward-looking: it optimizes your *next* purchase. It does not analyze your past ones.

### Assumed Done (P0 + P1 Blockers)

| Task | What It Unlocks |
|---|---|
| PSP selected + Penny Drop auth (CC-1, PR-1, PR-2) | Card auth, Refer & Earn Pro, 50 FC bonus |
| Admitad commission tracking on BE (AF-1) | FC pending → usable on affiliate |
| CouponDunia production API + static IP (AF-2, AF-3) | Brand deals live |
| Value Design (VD) API integration (GC-1) | ~500 additional GC SKUs, offline PIN |
| CC bank offer scrapers — top 5 banks (CC-10) | Structured CC offer data in DB |
| AI offer normalization pipeline (CC-11) | Structured brand/discount/validity fields |
| Auto-expiry + confidence scoring (CC-12) | Offer freshness |
| Visa MCC lookup table in DB (CC-13) | MCC-based stacking logic |
| **`gc_earning_allowed` + `excluded_mccs[]` added to card catalog (CC-2 extension)** | Correct Path A/B stacking computation |
| Card catalog audit — 200+ cards verified (CC-2) | Reward structures, fee data |
| MCC mapping — top 30 merchants (CC-3) | Accurate brand MCC tagging |
| CC hyperlink logic — affiliate → direct → offline (CC-4) | Offer CTAs |
| Cross-sell fallback (CC-5) + Unified brand search API (FAB-4) | No CC offer → GC + affiliate |
| **Brand normalization table seeded (PM work)** | Unified brand identity across 3 sources |
| GC UI overhaul (GC-7) + Category image backend (GC-8) | Gift card listing screen |
| Brand deduplication (GC-3) + Guardrails in admin (GC-4) | Dual-aggregator normalization |
| CouponDunia frontend build (AF-4) | Brand deals listing + coupon bottom sheet |
| FC precision at 2 decimal places (FC-1, FC-2) | Fair micro-earning |
| 100% FC redemption on GC — FE + E2E test (FC-4, FC-5) | Full wallet burn on GC |
| FAB guardrails (FAB-1) + GC integration (FAB-2) + Affiliate integration (FAB-3) | FAB ecosystem-aware |
| FAB cross-sell response template (FAB-5) | Stacking recommendation output |
| Search: DB table (SD-3), fuzzy BE (SD-2), scoring API (SD-4), admin UI (SD-5) | Unified search |
| Search FE (SD-1) updated to include CC offers in result cards | CC visible in search |
| Pro subscription purchase flow (PR-5) + PR merged (PR-6) | Pro tier live |
| Refer & Earn Pro launch (PR-4) + 50 FC bonus (PR-3) | User acquisition loop |

---

## 2. Design System Tokens

```
Font:          Lato (weights: 300, 400, 700, 900)
Primary:       #0D9488  (Teal)
Primary Dark:  #0F766E
Primary Light: #F0FDFA
Surface:       #FFFFFF
Background:    #F9FAFB
Border:        #E5E7EB
Text Primary:  #1F2937
Text Muted:    #6B7280
Success:       #16A34A
Warning:       #D97706
Error:         #DC2626
FC Gold:       #F59E0B
Radius:        Card = 12px, Button = 8px, Chip = 100px
Shadow:        0 2px 10px rgba(13,148,136,0.08)
```

**Copy rules:**
- Never use "cashback" — use "savings" or "rewards" (regulatory constraint)
- FC amounts: suffix `FC`, never show ₹ equivalent on the same line
- `Math.floor` everywhere — never round up at any step
- Show FC decimals only if non-zero: `40.85 FC` yes, `40.00 FC` no

---

## 3. App Navigation Architecture

```
Bottom Tab Bar (4 tabs, persistent)
├── 🏠  Home
├── 🔍  Search
├── 🪙  Coins
└── 👤  Account

Stack navigation within all flows (back arrow, no persistent bottom nav inside flows).
FAB floating button (bottom-right, 56dp) persists on Home screen only.
```

---

## 4. Home Screen

### 4.1 Header Bar
```
[FLIP logo]     [🔔 Notifications]     [🪙 400 FC  pill]
```
FC pill taps → Coins tab. Notification bell: red dot when offer matches user's added cards.

### 4.2 Hero Section — No Card Added State
```
┌────────────────────────────────────────────────────────┐
│  💳 Add your cards, save more on every purchase       │
│  Get personalized savings at 100+ brands              │
│  + Earn 50 FC when you add your first card            │
│                          [ Add Card → ]               │
└────────────────────────────────────────────────────────┘
```

### 4.3 Hero Section — Card Added State
```
┌────────────────────────────────────────────────────────┐
│  👋 Hi, Vedant                                        │
│  Here's what you can save today:                      │
│                                                        │
│  🎁 Amazon GC — earn 100 FC on ₹1,000               │
│  💳 HDFC Regalia: 10% off at Zomato (direct pay)     │
│  🏷️ Myntra deal — 6% off + earn FC                   │
│                                                        │
│  Based on your added cards                            │
└────────────────────────────────────────────────────────┘
```
Data: user's added cards → query FAB-4 for top 3 offers matching card portfolio.  
**No spend data used here.** This is forward-looking — what you *can* save next, not what you missed.

### 4.4 Quick Intent Chips
```
[ 🎁 Gift Cards ]  [ 💳 Best Card For... ]  [ 🏷️ Brand Deals ]  [ 🤖 Ask FAB ]
```

### 4.5 Gift Card Category Scroll
```
[All] [Food] [Shopping] [Travel] [Entertainment] [Fuel] [Grocery]
```
Category images from admin panel backend (GC-8). Filters gift card grid below.

### 4.6 Brand Deals Row
```
"Today's Brand Deals"
[boAt — earn 80 FC]  [Nykaa — earn 60 FC]  [Amazon — earn 100 FC]  →
```
Admitad + CouponDunia unified, sorted by FC earn rate descending. Uses `canonical_brand_id` for display.

### 4.7 Pro Upsell Banner (Base users only)
```
┌────────────────────────────────────────────────────────┐
│  ⭐ Earn 2× FC on every gift card & deal              │
│  Pro — ₹149/month · ₹999/year                        │
│                       [ Upgrade Now → ]               │
└────────────────────────────────────────────────────────┘
```

### 4.8 FAB Floating Button
Persists on Home. `🤖 Ask FLIP AI` — teal, 56dp, bottom-right.

---

## 5. Brand Normalization — Cross-Source Infrastructure

> This section is the **most critical infrastructure concern** in the entire app. The search result UI, FAB recommendations, stacking calculator, and cross-sell fallback all depend on correctly identifying that "Amazon.in" (from CC scraper), "Amazon Pay Gift Card" (from Pinelabs), and "Amazon India" (from Admitad) are the same brand.

### 5.1 The Problem — Three Sources, Three Naming Conventions

Each data source names brands independently, with no coordination:

| Source | How It Names Brands | Amazon Example |
|---|---|---|
| CC Scrapers (bank offer pages) | As the bank wrote it on their offer page | "Amazon.in", "Amazon Pay", "Amazon India", "Amazon Pay ICICI" |
| Pinelabs / VD (Gift Cards) | As registered in their aggregator catalog | "Amazon Pay Gift Card", "AMAZON GV", "Amazon.in Gift Card" |
| Admitad (Affiliate) | As the advertiser registered the campaign | "Amazon India", "Amazon.co.in" |
| CouponDunia (Affiliate) | As the store slug in their system | "amazon-pay", "amazon-in" |

**Result:** Without normalization, a search for "Amazon" could return 4 separate result cards — one per source — none of which the user understands as distinct.

### 5.2 Solution Architecture — Canonical Brand Entity

A PM-owned mapping table that becomes the master brand identity for all of FLIP:

```sql
-- canonical_brands table
canonical_brand_id      VARCHAR   PRIMARY KEY    -- e.g. "amazon"
canonical_name          VARCHAR                  -- "Amazon" (what user always sees)
brand_name_variants     TEXT[]                   -- ["amazon.in", "amazon pay", 
                                                 --  "amazon india", "amazn", "amzn"]

-- Source-specific ID mappings (FK references)
cc_offer_keys           TEXT[]    -- raw brand strings from CC scraper
pinelabs_sku_prefixes   TEXT[]    -- SKU prefix pattern in Pinelabs catalog
vd_brand_ids            BIGINT[]  -- brand IDs from Value Design API
admitad_campaign_ids    TEXT[]    -- Admitad campaign identifiers
coupondunia_store_slugs TEXT[]    -- CouponDunia store slug strings

-- Search infrastructure (reuses brand_search_tags table via FK)
-- brand_name_variants feeds directly into pg_trgm fuzzy index
```

**Every offer from every source is tagged with a `canonical_brand_id` at ingestion time.** FAB-4 (unified brand search API) queries against `canonical_brand_id` — never against raw source strings.

### 5.3 Matching Strategy at Ingestion

When new offer data arrives from any source, the BE pipeline runs:

```
Step 1: Exact match
  Incoming name → lowercase → check against brand_name_variants[]
  Match found → auto-tag with that canonical_brand_id ✅

Step 2: Fuzzy match (pg_trgm, threshold 0.85)
  No exact match → fuzzy match against all canonical_name + brand_name_variants
  Similarity > 0.85 → flag for admin confirmation (not auto-tagged)
  Confidence score: 0.85–0.95 = "Likely match", > 0.95 = "Auto-map"

Step 3: No match
  Add to unmapped_brands queue in admin panel
  Offer stored but NOT surfaced to users until mapped
```

**Admin panel — Unmapped Brands queue:**
```
┌─────────────────────────────────────────────────────────────────┐
│  ⚠️  7 new brands need mapping                               │
│                                                               │
│  "Relience Digitl" (CC, HDFC) → Suggested: Reliance Digital  │
│  [Map ✓]  [Create New]  [Ignore]                             │
│                                                               │
│  "AJIO.COM" (CouponDunia) → Suggested: Ajio                  │
│  [Map ✓]  [Create New]  [Ignore]                             │
└─────────────────────────────────────────────────────────────────┘
```

Unmapped offers never reach users. Admin resolves this queue periodically (weekly at minimum).

### 5.4 Brand Normalization & the Search Result UI

When normalization is **complete** (all sources mapped): search returns one unified card per canonical brand — ideal state.

When normalization is **partial** (e.g., CC offer mapped but GC SKU not yet): the unified card shows only what is mapped. The unresolved GC SKU sits in the unmapped queue — not shown as an empty slot, not shown at all. Users see accurate data, not incomplete placeholders.

When normalization is **absent** (brand exists in only one source): card shows that one source's offer with no cross-sell of the other two. Functionally correct, just not stacked.

**The UI never exposes source names to users.** "Pinelabs", "Admitad", "CouponDunia" never appear. The user sees one brand, one card, all available offers from that brand.

---

## 6. Search & Discovery — Unified Brand Search

### 6.1 Search Entry State
```
[← ] [🔍 Search brands, products, or categories...]

Recent: [Zomato] [Amazon] [Croma]

Trending: [Myntra] [Swiggy] [Nykaa] [boAt] [MakeMyTrip]

Categories: [Food] [Electronics] [Fashion] [Travel] [Beauty]
```

### 6.2 Scoring Logic (Backend)

Query tokenised → each token scored per canonical brand:

| Signal | Score |
|---|---|
| Exact canonical name match | +50 |
| Fuzzy canonical name match (threshold 0.7) | +30 |
| Match on `brand_name_variants[]` (exact) | +45 |
| Match on `brand_name_variants[]` (fuzzy) | +25 |
| Level 1 keyword tag match | +40 |
| Level 2 keyword tag match | +15 |

Sort by score descending. Tie-break: GC earn rate descending → alphabetical.

### 6.3 Search Result Card (unified, per canonical brand)

```
┌────────────────────────────────────────────────────────────┐
│ [Brand Logo]   AMAZON                                     │
│                                                            │
│ 🎁 Gift Card   ₹100–₹10,000 | Earn up to 🪙 100 FC       │
│ 💳 CC Offer    HDFC 5% off (up to ₹500) ✅ High          │
│ 🏷️ Deal        Extra 5% — code AMZN5 | Exp: 30 Jun       │
│                                                            │
│ 💡 Best saving: ₹XXX on ₹2,000  →  [See How]            │
└────────────────────────────────────────────────────────────┘
```

**Row visibility rules:**
- `🎁 Gift Card` row: shown only if `canonical_brand_id` has ≥1 active GC SKU
- `💳 CC Offer` row: shown only if user has added cards AND CC offer exists for this brand for any of their cards. If user has no cards added, show: `"Add your card to see CC offers"`
- `🏷️ Deal` row: shown only if active Admitad or CouponDunia offer exists for canonical brand
- `💡 Best saving` row: shown only if ≥2 rows above are visible (need ≥2 layers to show a stack)
- A row is **never shown as empty or "coming soon"** — absent = hidden

**Confidence badge on CC offer:**
- `✅` = High confidence (bank scraper, AI parse quality confirmed)
- `⚠️` = Medium confidence (show badge, tap → links to bank offer page for user to verify)
- Low confidence offers: not shown in search. Shown only in dedicated card detail.

### 6.4 When Normalization Is Imperfect — UI Fallback

If a user searches "Amazon Pay Gift Card" (the Pinelabs internal name) and we have that mapped to `canonical_brand_id: amazon`:
→ Normal result, shows as "Amazon"

If a user searches "Amazon Pay Gift Card" and it's NOT yet mapped (in unmapped queue):
→ Fuzzy match to "Amazon" canonical at score 25–30 → still surfaces in results → user sees "Amazon" card
→ The GC from that unmapped SKU is not in the result yet (pending admin mapping)
→ User sees whatever IS mapped for Amazon (e.g., CC offer only)

**The search result UI is honest — it shows what FLIP has confirmed, not what it guesses.**

### 6.5 No-Results State
```
No results for "xyz"
Try searching for a brand name like "Swiggy"
or a category like "food" or "electronics"

[Trending: Zomato · Amazon · Myntra · Croma · Nykaa]
```

---

## 7. Credit Card Module — Complete Flow

### 7.1 Card Management (Account → My Cards)

**Empty state:**
```
💳 Add your credit cards
Get personalized savings on every brand
Earn 50 FC on your first card add

[ Add Card ]
```

**Card Add Flow (PSP Penny Drop):**
```
1. Select Bank       [HDFC / ICICI / Axis / SBI / Amex ...]
2. Select Card       [filtered list from card catalog]
3. Penny Drop Auth   PSP handles ₹1 debit + auto-reversal
                     FLIP never sees card number
4. Success           Toast: "✅ Card verified! 🪙 50 FC added"
```

### 7.2 Card List (after add)
```
HDFC Regalia          ✓
Best for: Dining, Travel, Online Shopping
4 RP / ₹150 spend · 1 RP ≈ ₹0.50         [ See Offers ]

Axis Flipkart Credit Card  ✓
Best for: Flipkart, Myntra
5% on Flipkart · 4% on others             [ See Offers ]

[ + Add Another Card ]
```

### 7.3 Card Detail Screen

```
← HDFC Regalia

[Card visual — bank color + card name]

─── Reward Structure ────────────────────────────────
Category            RP per ₹       Value per ₹
Dining              4 / ₹150       ₹0.013
Travel              4 / ₹150       ₹0.013
Online Shopping     4 / ₹150       ₹0.013
Fuel                4 / ₹150       ₹0.013
Utilities           1 / ₹150       ₹0.003
Gift Cards          0 (excluded)   ₹0.000  ← critical field
Default             2 / ₹150       ₹0.007
─────────────────────────────────────────────────────

─── Annual Fees ─────────────────────────────────────
Joining Fee:   ₹2,500  (waived on ₹1L first-year spend)
Annual Fee:    ₹2,500  (waived on ₹3L annual spend)
─────────────────────────────────────────────────────

[ Brand Offers on this Card ↓ ]
```

**`Gift Cards: 0 (excluded)`** is a first-class data field, not a footnote. It is required to drive the stacking logic in Section 14.

### 7.4 CC Brand Offers Screen

```
← HDFC Regalia — Brand Offers

[Search bar: filter by brand]

ZOMATO
  💳 10% off (up to ₹100) on Zomato orders
  Valid: 30 Jun 2026   ⚠️ Medium confidence
  ─
  FLIP option: 🎁 ₹500 Zomato GC — earn 🪙 20 FC
  ─
  ⚠️ Paying with GC at Zomato means this CC offer
     won't apply. Choose one path.
  [ Pay Direct at Zomato → ]  [ Buy Zomato GC ]

AMAZON
  💳 5% off (up to ₹500) on Amazon Pay
  Valid: 31 Jul 2026   ✅ High confidence
  ─
  FLIP option: 🎁 Amazon GC — earn 🪙 100 FC/₹1,000
  ─
  💡 Both paths analysed: CC direct saves more here
     unless you're redeeming existing FC.
  [ See Comparison → ]  [ Pay Direct at Amazon ]  [ Buy Amazon GC ]

CROMA
  💳 No offer found for HDFC Regalia
  ─
  🎁 Croma GC available — earn 🪙 60 FC/₹1,000
  🏷️ Affiliate deal: 5% off (code: CROMA5)
  [ Buy Croma GC ]  [ See Croma Deal ]
```

**Link priority (CC-4):**
1. Admitad/CouponDunia tracked affiliate URL → labelled "Shop via FLIP" (earns affiliate FC)
2. Brand direct URL → labelled with brand name + external icon
3. Offline only → badge: `📍 In-store offer only`

**CC cross-sell fallback (CC-5):** No CC offer → show GC + affiliate row instead. Never show an empty state; always show what FLIP has.

### 7.5 Offer Confidence Display

| Level | Badge | Behavior |
|---|---|---|
| High | (none — clean) | Show normally |
| Medium | `⚠️` small badge | Show + link to bank offer page |
| Low | Not shown | Held in admin for review |

---

## 8. Gift Card Module — Complete Flow

### 8.1 GC Listing Screen

```
← Gift Cards
[All] [Food] [Shopping] [Entertainment] [Travel] [Fuel] [Grocery]
[Category hero image — changes per filter]

Grid (2 col):
┌──────────────────┐  ┌──────────────────┐
│  [Amazon logo]   │  │  [Swiggy logo]   │
│  Amazon          │  │  Swiggy          │
│  🪙 100 FC/₹1k   │  │  🪙 20 FC/₹1k    │
│  Pro: 200 FC ⭐  │  │  Pro: 40 FC ⭐   │
└──────────────────┘  └──────────────────┘
```

Pro row shown to Base users only as an upsell signal. Pro users see their own rate only.

### 8.2 GC Detail Screen

```
← Amazon Gift Card

[Amazon logo — centered]
AMAZON GIFT CARD
🪙 Earn 10% FC via UPI · 8% FC via Credit Card

Select Amount:
[₹100] [₹250] [₹500] [₹1,000] [₹2,000] [✏️ Custom]

Custom: Min ₹100 · Max ₹10,000
[ ₹_______ ]

FC You'll Earn: 🪙 100 FC  (on ₹1,000 UPI)
               updates live as amount or payment method changes

[▼ How you earn FC]    collapsed
[▼ Terms & Conditions] collapsed
[▼ Redemption Guide]   collapsed

Payment:
  [⬤ UPI — earn 100 FC]   [○ Credit Card — earn 80 FC]

[CC note — shown only when CC selected]:
⚠️ Check if your card earns rewards on gift cards.
   Many cards exclude gift card MCC from earning.
   HDFC Regalia: 0 RP on gift cards.
   [See your card's rules →]

FC Redemption (shown if wallet balance ≥ 1 FC):
  Redeem: [  0  FC]  ↔  Max: 750 FC (75% of ₹1,000)
  You pay: ₹1,000   FC earned: 🪙 100 FC

[ Buy Gift Card · ₹1,000 ]
```

**FC calc:**
- UPI: `Math.floor(amount_paid × upi_rate / 100)`
- CC: `Math.floor(amount_paid × (upi_rate − 2) / 100)` — 2% MDR auto-deducted
- Cashback on cash portion only — FC redeemed portion earns nothing

**CC note logic:** Only shown when user selects CC payment AND `gc_earning_allowed = false` for that card. Pulled from card catalog.

### 8.3 GC Checkout Summary
```
← Confirm Purchase

Amazon Gift Card · ₹1,000

Face Value:         ₹1,000
FC Redeemed:       −₹750   (750 FC)
You Pay:                    ₹250

FC Earned:   🪙 25 FC   (10% of ₹250 cash paid)
Payment:     UPI — Google Pay

[ Confirm & Pay ]
```

### 8.4 GC Success Screen
```
✅ Gift Card Purchased!

┌─────────────────────────────────────────┐
│       AMAZON GIFT CARD                  │
│  Code:  AMZN-XXXX-XXXX-XXXX            │
│  PIN:   1234                            │
│  Valid: 31 Dec 2026                     │
│             [📋 Copy]    [📤 Share]     │
└─────────────────────────────────────────┘

🪙 25 FC added to your wallet!

[ Shop on Amazon → ]   ← affiliate URL if mapped, else brand URL
[ Buy Another Gift Card ]    [ Go Home ]
```

Code + PIN shown immediately — real-time delivery (Pinelabs/VD).

**Payment failure:**
```
❌ Payment Failed
Gift card not issued. No amount was charged.
[ Try Again ]
```

---

## 9. Affiliate Module — Admitad + CouponDunia

### 9.1 Brand Deals Listing (unified Admitad + CouponDunia)

```
← Brand Deals
[Search] [All] [Fashion] [Electronics] [Food] [Travel] [Beauty]

┌────────────────────────────────────────────────────────┐
│ [boAt logo]  boAt Lifestyle                           │
│ 🪙 Earn up to 80 FC/₹1,000                           │
│ Code: BOAT10 · Expires: 30 Jun                        │
│                           [ Shop boAt → ]             │
└────────────────────────────────────────────────────────┘
```

Source (Admitad vs CouponDunia) never shown to user. Display uses `canonical_name` always.

### 9.2 Admitad Deal Detail
```
← boAt Lifestyle

[boAt logo]
boAt Lifestyle
🪙 Earn 80 FC/₹1,000 (Pro) · 40 FC (Base)

─── Coupon Code ────────────────────────────────────────
  BOAT10                              [📋 Copy]
  Expires: 30 Jun 2026
────────────────────────────────────────────────────────

How it works:
1. Tap "Shop boAt" — opens boAt site
2. Add to cart, apply code BOAT10
3. Complete purchase
4. FC credited within 3–30 days after brand approval

🪙 FC status: Pending until brand confirms

[▼ Terms & Conditions]   if non-null

[ Shop boAt → ]   ← Admitad tracked URL
```

**FC calc:**
```
Pro FC  = Math.floor(purchase_amount × flip_commission × 0.80)
Base FC = Math.floor(Pro FC / 2)
```

### 9.3 CouponDunia Deal Detail (Bottom Sheet)

**Conditional rendering — strict rules:**

| Field / Condition | Show | Hide |
|---|---|---|
| `isDeal: true` | "Grab this Offer" CTA only | Coupon code box entirely |
| `isDeal: false` + `requiresUniqueCode: false` | Static code in box | — |
| `isDeal: false` + `requiresUniqueCode: true` | `[Tap to Reveal Code]` → loading → API call → code | — |
| `expiresOn: null` | — | Expiry row entirely |
| `expiresOn: non-null` | "Expires: {date}" | — |
| `terms: null` | — | T&C accordion entirely |
| `terms: non-null` | [▼ Terms] collapsed | — |
| `cashback` field label | **NEVER** | Do not surface in any form |

All brand links open in **in-app webview** — never external browser.

### 9.4 FC Pending → Usable Lifecycle
```
User clicks affiliate link → shops → completes purchase
  ↓ (3–30 days)
Brand approval received by Admitad/CouponDunia
  ↓
FC moves: Pending → Usable in wallet
  ↓
Push notification: "🪙 80 FC from boAt approved! Check your wallet."
```

Pending FC: visible in Coins tab activity log. Never counted in spendable wallet balance until approved.

---

## 10. FAB — FLIP AI Bot — Complete Flow

### 10.1 FAB Entry States

**No card added:**
```
🤖 FLIP AI

Hi! I help you find the best way to pay at any brand.
Add a card to get personalized savings advice.

[ + Add Your Card ]

Or ask anything:
[💳 Best card for Zomato]  [🎁 Amazon gift card?]
[🏷️ Myntra deals today]    [🪙 How does FC work?]
[🔍 Explore brands]        [📊 Compare two cards]
```

**Card(s) added:**
```
🤖 FLIP AI

Based on your HDFC Regalia:

💳 Use it directly on Zomato → 10% off (CC offer live)
🎁 Amazon GC available → earn 100 FC
⭐ Croma GC + Admitad deal → stack 2 layers

[🍕 Food savings]   [🛍️ Shopping savings]
[✈️ Travel savings]  [🪙 Earn more FC]
[📱 Electronics]     [💳 Card comparison]
```

No spend data used. Suggestions are opportunity-based (what CC offers exist on user's cards + active GC + deals).

### 10.2 Brand Intent Query — Pipeline

User: `"Best way to buy something on Croma?"`

```
1. Intent classification → brand_deal_query  (deterministic)
2. Brand resolution → "Croma" → canonical_brand_id: croma
3. Call FAB-4: GET /api/brand/croma/all-offers
   Returns: cc_offers[], gc_skus[], affiliate_offers[], for user's card portfolio
4. Run stacking calculator (Section 14)
5. Format output via FAB-5 cross-sell template
```

**FAB Response — Croma example (HDFC Regalia user):**
```
🤖 For Croma, here are your options:

💳 CC Offer on your HDFC Regalia:
   No current CC offer found for Croma.

🎁 FLIP Gift Card:
   Buy ₹5,000 Croma GC → earn 🪙 200 FC (worth ₹200)
   Pay via UPI (CC excluded from Croma GC earning)
   [Buy Croma GC →]

🏷️ Affiliate Deal:
   5% off site-wide (code: CROMA5)
   + earn 🪙 50 FC additional
   [Shop Croma via FLIP →]

────────────────────────────────────────────
💡 Best Path for ₹5,000 on Croma:

  Step 1: Buy ₹5,000 Croma GC (UPI)    → 🪙 200 FC
  Step 2: Shop via FLIP affiliate link   → 🪙 50 FC

  Total earned:  250 FC (₹250 value)
  on ₹5,000 spend = 5%

  No CC offer on Croma right now —
  GC + affiliate is your best path here.
────────────────────────────────────────────
```

**FAB Response — Zomato example (HDFC Regalia user):**

This is the key corrected case. The two paths are **mutually exclusive** — FAB must show both and recommend the better one.

```
🤖 For Zomato, you have two options:

────────────────────────────────────────────
Path A — Pay directly with HDFC Regalia:
  💳 10% off on Zomato (up to ₹100)
  + HDFC rewards at restaurant MCC
  Net on ₹1,000: save ~₹126
  [Pay at Zomato with HDFC →]

Path B — Buy Zomato GC first:
  🎁 ₹1,000 GC → earn 🪙 20 FC (₹20 value)
  ⚠️ HDFC Regalia earns 0 RP on gift cards
  ⚠️ CC offer won't apply when you pay with GC
  Net on ₹1,000: earn ₹20

→ Recommended: Path A (save ₹126 vs ₹20)
  Unless you have existing FC to redeem —
  then Path B can close the gap.
────────────────────────────────────────────

[Pay at Zomato with HDFC →]    [Buy Zomato GC anyway]
```

### 10.3 FAB Query Quotas

| Plan | Monthly Quota | At Zero |
|---|---|---|
| Base | 100 | Upgrade prompt + repurchase CTA |
| Pro Monthly | 300 | Repurchase CTA with date |
| Pro Yearly | 3,000 | Repurchase CTA with date |

Counter in FAB header: `[ 🤖 FLIP AI — 47 queries left ]`  
Daily cap (if admin-enabled): switches to `[ 12 queries left today ]`

---

## 11. Flip Coins — Wallet & Retention

### 11.1 Coins Tab
```
← My Flip Coins

┌─────────────────────────────────────────────────────────┐
│           🪙  400 FC                                   │
│           Usable Balance (worth ₹400)                  │
│                                                         │
│   ⏳ 200 FC pending — awaiting brand approval          │
│      [What does this mean? ▾]                          │
└─────────────────────────────────────────────────────────┘

[ Use FC on Gift Cards ]      [ View Activity ]

─────────────────────────────────────────────────────────
Coins Activity

🟢 +100 FC   Amazon GC purchase         02 Jun   Usable
🟡 +80 FC    boAt affiliate             29 May   Pending
🟢 +50 FC    Card verification          15 May   Usable
🔴 −750 FC   Redeemed on Swiggy GC     10 May   Used
🟢 +200 FC   Refer & Earn              08 May   Usable
```

### 11.2 Redemption Cap Logic

| Scenario | Rule |
|---|---|
| Regular GC | Max = `Math.min(fc_wallet_balance, face_value × 0.75)` |
| Free Voucher Inventory | 100% FC only; no partial; no cash mix |
| Wallet < cap | Spend entire wallet balance |
| FC redeemed portion | Earns 0 FC cashback on that portion |
| Full redemption (₹0 paid) | FC cashback = 0 |

### 11.3 Pro Upsell Nudge — In-Context (Base users only)

Shown on GC purchase summary and affiliate offer page:
```
🪙 You earned 100 FC on this purchase.
⭐ With Pro, you'd have earned 200 FC — missing 100 FC (₹100).
                          [ See Pro Plans → ]
```

---

## 12. Pro Subscription Flow

```
← FLIP Pro

Current plan: Base (Free)

┌─ Pro Monthly ───────────────────────────────────────┐
│  ~~₹199~~  ₹149 / month                           │
│  One-time · No auto-renewal                        │
│  ✓ 2× FC on all GC purchases                      │
│  ✓ 2× FC on all affiliate deals                   │
│  ✓ 300 FAB queries / month                         │
│                    [ Buy Monthly Plan ]             │
└──────────────────────────────────────────────────────┘

┌─ Pro Yearly — Best Value ────────────────────────────┐
│  ~~₹1,999~~  ₹999 / year   (Save ₹789)            │
│  One-time · No auto-renewal                        │
│  ✓ Everything in Monthly                           │
│  ✓ 3,000 FAB queries / year                        │
│                    [ Buy Yearly Plan ]              │
└──────────────────────────────────────────────────────┘

[▼ What does 2× FC mean? Example]
  Amazon GC ₹1,000 via UPI:
  Base → 50 FC · Pro → 100 FC (+₹50)
```

**At quota zero, no queued plan:** `"You've used all queries. [ Buy Pro Again ]"`  
**At quota zero, queued plan:** `"New plan starts on [date]."`

---

## 13. Refer & Earn Pro Flow

### Referrer
```
Account → Refer & Earn

[ https://flip.in/ref/VEDANT23 ]    [📋 Copy]  [📤 Share]

3 friends joined · 2 verified cards · 150 FC earned

How it works:
1. Friend installs via your link
2. Friend adds a credit card (penny drop)
3. Friend completes first qualifying purchase
→ You earn 50 FC · Friend gets 7-day Pro (silent)
```

### Referee (7-day Pro)
Silent issuance — no pop-up, no screen. Account tab shows `⭐ FLIP Pro (Trial — 6 days left)` only.

---

## 14. Stacked Savings Engine — Corrected Logic

> **Critical design principle:** GC and CC offer at a brand are **mutually exclusive** for most brands. The engine must compare paths, not add them. Additive output is incorrect and will mislead users.

### 14.1 Why Paths Are Mutually Exclusive

When a user pays with a Gift Card at a brand:
- **No credit card transaction occurs at the brand's MCC** → CC offer at brand MCC (e.g., "10% off at Zomato") **does not trigger**
- User's card may also **exclude gift card MCC** from earning → CC rewards at FLIP's MCC = 0 RP
- Only FLIP's own FC from the GC purchase remains

When a user pays with a CC directly at the brand:
- CC offer triggers (restaurant MCC, shopping MCC etc.)
- CC rewards at brand MCC accrue
- No FLIP FC earned (no GC purchased)

### 14.2 Path Definitions

**Path A — GC First (FLIP route):**
```
A1 = Math.floor(spend_amount × fc_earn_rate / 100)
     [FC earned on GC purchase — UPI or CC rate, per plan]

A2 = Math.floor(spend_amount × card_gc_mcc_rate / 100)
     [CC reward at FLIP's gift card MCC — 0 if gc_earning_allowed = false]

Path_A_value = A1 + A2
```

**Path B — CC Direct at Brand:**
```
B1 = cc_offer_discount_inr
     [fixed ₹ or % off from CC offer scraper, capped at max_benefit_inr]

B2 = Math.floor(spend_amount × card_brand_mcc_rate / 100)
     [CC reward at brand's MCC — e.g., restaurant MCC rate for Zomato]
     [converted to ₹ using card's RP valuation: rp_per_rupee × rp_value_inr]

Path_B_value = B1 + B2
```

**Path C — Split Payment (if brand supports it):**
```
gc_portion = amount from GC
cash_portion = spend_amount - gc_portion

C1 = Math.floor(gc_portion_purchased × fc_earn_rate / 100)
     [FC earned when buying GC for the gc_portion]

C2 = Math.floor(cash_portion × card_brand_mcc_rate / 100)
     [CC reward on cash_portion at brand MCC]

C3 = cc_offer_on_cash_portion (if offer applies proportionally)

Path_C_value = C1 + C2 + C3
```

Path C requires a `brand_supports_split_payment: bool` field per brand (PM to populate manually from brand checkout research).

**Existing FC redemption (orthogonal to paths):**
```
fc_redeemable = Math.min(user_fc_balance, spend_amount × 0.75)
fc_value = fc_redeemable  [1 FC = ₹1]
```
FC redemption applies inside Path A only (reduces cash paid on GC). Shown separately — not summed with path values, as it's drawing down an existing balance not creating new value.

### 14.3 Recommendation Logic

```
recommended_path = max(Path_A_value, Path_B_value, Path_C_value)

if Path_A_value ≈ Path_B_value (within ₹20):
  → show both, do not force a winner
  → hint: "If you have FC to redeem, Path A closes the gap"

if only one path is available (no GC, or no CC offer):
  → show that path, no comparison needed

if no offers exist on any path:
  → show: "No current offers — earn FC via gift card"
```

### 14.4 Brand Detail Page — Output UI

```
← Amazon

[Amazon logo]   💳 CC Offer  ·  🎁 GC  ·  🏷️ Deal

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

💡 For ₹2,000 on Amazon — two paths:

Path A — FLIP Gift Card (recommended)
  Buy ₹2,000 Amazon GC (UPI)   → 🪙 200 FC
  No RP on GC (HDFC excludes)  → ₹0
  ──────────────────────────────────────────
  Net benefit:  ₹200  (10%)

Path B — Pay with HDFC Regalia directly
  5% Amazon Pay CC offer        → ₹100
  HDFC rewards at online MCC    → ₹26
  ──────────────────────────────────────────
  Net benefit:  ₹126  (6.3%)

→ Path A saves more here.
  Path B is better only if you have no FC to redeem.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

🎁 FLIP Gift Card
   ₹500 · ₹1,000 · ₹2,000 · Custom
   🪙 200 FC on ₹2,000 (UPI)
   [Buy Gift Card →]

💳 Your HDFC Regalia here
   5% off on Amazon Pay (CC offer)
   [Pay at Amazon with HDFC →]

🏷️ Affiliate Deal
   Extra 5% on Amazon Pay
   🪙 ~50 FC on ₹2,000 (pending)
   [Shop via FLIP →]   ← Admitad link
```

**In the above, the affiliate deal (🏷️) is compatible with Path B only** — if user goes to Amazon via the FLIP affiliate link and pays with HDFC Regalia, they can stack Path B + affiliate FC. This is the one legitimate multi-layer stack here. The engine should detect and surface this:

```
Path B + Affiliate combo:
  HDFC 5% CC offer           → ₹100
  HDFC rewards at online MCC → ₹26
  Affiliate FC               → 🪙 50 FC (₹50)
  ──────────────────────────────────────────
  Net benefit:  ₹176  (8.8%)
```

Now Path A (₹200) vs Path B+Affiliate (₹176) — Path A still wins, but the gap is narrower.

### 14.5 "Before You Leave" Interstitial

Triggered when user taps CC offer CTA or affiliate brand link:
```
┌────────────────────────────────────────────────────────┐
│  Wait — FLIP has an Amazon Gift Card                  │
│  Buying it first earns you 🪙 200 FC (₹200)          │
│  Takes ~30 seconds                                     │
│                                                        │
│  ⚠️ Note: Buying GC = CC offer won't apply           │
│     Path A (GC) saves ₹200 · Path B (CC) saves ₹176  │
│                                                        │
│   [ Buy GC First ]    [ Continue to Amazon ]          │
└────────────────────────────────────────────────────────┘
```

Triggered only if:
- Brand has active GC in FLIP catalog
- User hasn't just purchased GC for this brand in this session
- Path comparison is shown honestly — not hidden from user

### 14.6 Required DB Fields (CC-2 Extension — card catalog)

These two fields must be populated per card before the stacking engine can run correctly:

| Field | Type | Description |
|---|---|---|
| `gc_earning_allowed` | `bool` | Does this card earn any RP on gift card purchases? Most premium cards: `false` |
| `excluded_mccs` | `int[]` | MCCs explicitly excluded from earning by this card's T&C |
| `brand_mcc_rates` | `jsonb` | Override rates per MCC — e.g., `{5812: 4, 5411: 2}` (dining, grocery) |

These are populated during the card catalog audit (CC-2). Without them, engine defaults to `gc_earning_allowed = false` and uses the card's base earn rate for all MCCs — conservative, never over-promises.

---

## 15. Reward Points (RP) Engine — Add-On

> **Priority:** P2 — displayed as an additional layer, not part of the primary stacking calculation.

### 15.1 RP Valuation Screen (Card Detail → scroll down)

```
HDFC Regalia — Reward Points

Balance shown: 12,400 RP
(Actual balance entered manually by user — no bank API)

Redemption options:
┌────────────────────────────────────────────────────────┐
│ 🔄 Transfer Partners                                  │
│    Club Vistara   → 1:1 → ≈ ₹0.45/RP  ✓ Best       │
│    Air India      → 1:2 → ≈ ₹0.28/RP               │
│    IndiGo         → 2:1 → ≈ ₹0.30/RP               │
└────────────────────────────────────────────────────────┘
┌────────────────────────────────────────────────────────┐
│ 🛒 Statement Credit / Product Voucher                 │
│    ≈ ₹0.25/RP  ← lowest value                       │
└────────────────────────────────────────────────────────┘

12,400 RP → ₹5,580 via Club Vistara  (best)
         → ₹3,100 as statement credit (worst)

⚠️ Partner values are estimates. Verify before transferring.
    Last reviewed: Jun 2026
```

**RP balance is user-entered** — no bank API in this version. User manually inputs their RP balance.

### 15.2 RP in Stacking Output

RP is shown as a **separate, optional add-on** after the primary path comparison. Never folded into the ₹ delta figure because redemption value varies by method.

```
─── Also on your HDFC Regalia ──────────────────────────
  You'll earn RP on whichever path you choose (if MCC is eligible).
  RP earned ≠ immediate savings — redeem separately.

  Current RP balance: 12,400 (you entered)
  Best redemption:    Club Vistara → ₹5,580 value
  [See RP options on your card →]
─────────────────────────────────────────────────────────
```

---

## 16. Priority-2 Tasks Included

Selected P2 tasks most aligned with product value perception in this version:

| Task | User-Facing Impact | Why Included |
|---|---|---|
| **CC-6** Milestone benefits (top 20 cards) | Milestone data in Card Detail | Shows card's full value; adds loyalty data |
| **CC-9** Loyalty transfer data quarterly cadence | RP valuation stays accurate | Trust — stale RP values erode credibility |
| **FC-3** Frontend decimal display | `40.85 FC` shown correctly | Precision signals fair calculation |
| **AF-5** Admitad offer refresh pipeline | Fresh affiliate catalog | No stale/expired deals in listings |
| **GC-5** Offline PIN code UX | Same success screen for all brands | Uniform experience across Pinelabs + VD |
| **CC-14** CardInsider/BankBazaar scraper | Accurate fee data in Card Detail | User-verifiable fee information |
| **CC-15** Admin panel CC offer management UI | Not user-facing — improves data quality | Faster resolution of medium/low confidence offers |

**Excluded P2 tasks (moved to Phase 2):**
- CC-8 Spend analytics — no transaction data source in this version
- SA-7 Analytics UI — same reason
- CC-6 milestone tracker with spend progress — no spend data

---

## 17. Out-of-Scope for This Version

| Module | Reason |
|---|---|
| 🏆 Sportskeyz SDK | Deal pending — separate B2B scope |
| 📱 Overlay / Smart Bubble | Off-track — mostly built, separate UI polish |
| 🏢 One FLIP (B2B) | Separate initiative |
| 🧩 Browser Extension | Different platform |
| 🛒 Lakeeshop Products | FC logic undefined, live creds pending |
| 📊 Spending Analytics (SA-1–SA-9) | No SMS or Gmail data source in v1 |
| 📧 Gmail parsing (SA-9) | CASA certification required |
| 📱 SMS transaction parsing | Removed from app v1 scope |
| 📄 Bill Payments (Bharat Connect) | Talks closing — Phase 2 |

---

## 18. Universal Edge Cases & Interaction States

### Stacking & Payment Logic

| Scenario | Behavior |
|---|---|
| `gc_earning_allowed = false` for user's card + CC offer exists at brand | Show Path B recommendation. Warning on GC detail if user tries CC payment: "HDFC earns 0 RP on gift cards" |
| No CC offer + GC exists | Path A only — no comparison needed |
| CC offer exists + no GC | Path B only — show CC offer + affiliate |
| Neither CC offer nor GC | Show affiliate deal + earn FC only. No stacking shown |
| Path A ≈ Path B (within ₹20) | Show both, add FC redemption tip to break tie |
| `brand_supports_split_payment = true` | Show Path C as third option |
| User selects CC on GC payment screen | Warning: "Check if [card] earns RP on gift cards" |

### Brand Normalization & Search

| Scenario | Behavior |
|---|---|
| Same brand, different source names (Amazon.in vs Amazon India) | Single card shown using canonical name |
| Brand in unmapped queue | Offer not shown to users until admin maps it |
| Fuzzy match confidence 0.85–0.95 | Admin confirmation required before offer surfaces |
| Fuzzy match > 0.95 | Auto-mapped, surfaces immediately |
| User searches source-specific name ("Amazon Pay Gift Card") | Fuzzy match → canonical "Amazon" — user sees standard Amazon card |
| Two truly different brands with similar names | Two separate canonical entities → two result cards |

### Gift Cards

| Scenario | Behavior |
|---|---|
| Payment failure | No code issued. No charge. Show failure screen |
| `requiresUniqueCode: true` API call fails | "Could not fetch code. Try again." — retry CTA |
| `isDeal: true` from CouponDunia | No code box ever. "Grab this Offer" only |
| Full wallet FC redemption (₹0 paid) | FC cashback = 0. No error — just no earning |

### FAB

| Scenario | Behavior |
|---|---|
| Query quota = 0 (Base) | Block query, show upgrade prompt |
| Ambiguous brand ("titan") | "Did you mean: Titan Watches · Titan Eye+?" |
| No FLIP offer for queried brand | Cross-sell same category: "No Croma deal — Vijay Sales has a GC (earn 60 FC)" |
| Card not added, user asks for CC recommendation | Show generic best card for brand from FLIP's DB + CTA to add their own card |

### CouponDunia

| Scenario | Behavior |
|---|---|
| `expiresOn: null` | Expiry row hidden entirely — no placeholder |
| `terms: null` | T&C accordion hidden entirely — no "No terms available" |
| `cashback` field | Never shown in any form to user |

---

## What This Prototype Demonstrates — The Honest Value Loop

```
1. User opens FLIP → sees active CC offers on their cards + GC earn rates
2. User searches "Amazon" → unified card: GC (earn 200 FC) + CC offer (5% off) + affiliate
3. FAB says: "Path A (GC) saves ₹200. Path B (CC direct) saves ₹176. Both shown."
4. User buys GC first → earns 200 FC → Pro upsell: "you'd earn 400 FC with Pro"
5. 200 FC lands in wallet → user redeems on next Swiggy GC → saves ₹200
6. That's the loop. FLIP earns on GC commission + affiliate tracking on both purchases.
```

The story to a user is:  
**"Tell FLIP where you want to shop. We tell you the most efficient path — not a guess, a calculation. Then we give you the tools to take that path inside the app."**

---

*FLIP Internal — Developer Prototype Brief v2.0 — June 2026*  
*Sources: Project Dashboard v1.6 · Search Discovery PRD v1.0 · Flip Coins PRD v4 · Pro PRD v2.1 · R&E PRD v3.1 · CC Data Model · Product Documentation · Conversations: Search + CC integration roadmap, AI modules scope, FLIP roadmap session, MCC stacking correction*
