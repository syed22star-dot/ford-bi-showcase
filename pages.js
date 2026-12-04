// Verified lossless 4K captures & TMDL architecture metadata for Ford_Command_Center_Frozen_20261128.pbix
// All 10 report pages (with row-level tables on Pages 01 & 06 permanently pixel-redacted at raster level)
// plus 4K Semantic Data Model View (11) & Key DAX Measures Sheet (12).
window.FORD_PBI_PAGES = [
  {
    id: 1,
    category: "report",
    slug: "01-ford-command-center",
    title: "Ford Command Center (Public Redacted Edition)",
    pbixDisplayName: "Automotive Intelligence — Command Center",
    audience: "Enterprise Stakeholders",
    takeaway:
      "What you should learn: Unites market mix, mileage/year slopes, benchmark coverage (58.32%), and HGBR validation (0.9430 R²) on one executive canvas with individual scraped rows pixelated out.",
    visuals:
      "6-section scrolling executive surface (3840x4600 @ 2x): market KPIs, price bands, mileage/year curves, worked benchmark policy, model validation, and F01–F10 summary (row-level tables & point scatter redacted).",
    objective:
      "Consolidate portfolio analytics, worked exception review, ML validation, and governance boundaries into one command surface while redacting raw individual listing rows.",
    downloadFilename: "Ford-Intelligence-P01-Ford-Command-Center-Redacted.png",
    fullUrl: "./assets/powerbi/full/01-ford-command-center.1947581e53.png",
    thumbUrl: "./assets/powerbi/thumbs/01-ford-command-center.1947581e53.webp",
    nativeWidth: 3840,
    nativeHeight: 4600,
    fileBytes: 1012363,
    sha256: "1947581e53925f94c97856d1ce18042174c7da7250e88480f110e48346eaee3b",
    aspectRatioLabel: "3840:4600 Scrolling Canvas (Redacted Public Edition)"
  },
  {
    id: 2,
    category: "report",
    slug: "02-executive-overview",
    title: "Executive Overview",
    pbixDisplayName: "Executive Overview",
    audience: "Executive & Fleet Leadership",
    takeaway:
      "What you should learn: Fiesta, Focus, and Kuga make up 74.5% of the 17,811 clean records, so overall fleet medians reflect compact hatchbacks unless broken out by model.",
    visuals:
      "Headline KPI cards (17,811 listings, 11,289 median), ranked model bar chart, year trend curve, fuel & transmission donuts, top-three share donut, and whole-sample fixed research strips.",
    objective:
      "Summarize portfolio concentration (74.5% in Fiesta, Focus, and Kuga) and baseline central pricing across 17,811 cleaned historical UK listings.",
    downloadFilename: "Ford-Intelligence-P02-Executive-Overview.png",
    fullUrl: "./assets/powerbi/full/02-executive-overview.b04ca77e90.png",
    thumbUrl: "./assets/powerbi/thumbs/02-executive-overview.b04ca77e90.webp",
    nativeWidth: 3842,
    nativeHeight: 2161,
    fileBytes: 421069,
    sha256: "b04ca77e90d7dbee161b1ec6bbbc7b958efda89c5ad88f2dec9fea635d024903",
    aspectRatioLabel: "16:9 Native Landscape (4K UHD)"
  },
  {
    id: 3,
    category: "report",
    slug: "03-pricing-intelligence",
    title: "Pricing Intelligence",
    pbixDisplayName: "Pricing Intelligence",
    audience: "Pricing & Merchandising Analysts",
    takeaway:
      "What you should learn: High-tier cars pull portfolio means upward (12,269.88 vs 11,289 median), making per-model P25–Median–P75 quartiles essential for realistic pricing targets.",
    visuals:
      "Median/mean/P25/P75 KPI cards, ranked median price by model, year trajectory, source asking-price bands (10-15k & 5-10k), and per-model P25/Median/P75 matrix with sample-size flags.",
    objective:
      "Compare asking-price dispersion across all 23 Ford models using robust quartiles rather than skewed unweighted means.",
    downloadFilename: "Ford-Intelligence-P03-Pricing-Intelligence.png",
    fullUrl: "./assets/powerbi/full/03-pricing-intelligence.fcf4039f06.png",
    thumbUrl: "./assets/powerbi/thumbs/03-pricing-intelligence.fcf4039f06.webp",
    nativeWidth: 3842,
    nativeHeight: 2161,
    fileBytes: 344590,
    sha256: "fcf4039f06278f6ab574b2a8ce855e1978f34430e05de8d229cc7636c267272d",
    aspectRatioLabel: "16:9 Native Landscape (4K UHD)"
  },
  {
    id: 4,
    category: "report",
    slug: "04-year-and-mileage",
    title: "Year and Mileage",
    pbixDisplayName: "Year and Mileage",
    audience: "Valuation Specialists",
    takeaway:
      "What you should learn: Holding model and spec constant yields a consistent -5.46% price association per +10k mileage and +10.04% adjacent-year premium across 92 matched cohorts.",
    visuals:
      "Median mileage (18,274), matched mileage (-5.46%) & adjacent-year (+10.04%) evidence KPIs, year price curve, 30+ sample mileage bands, and adjacent-year matched cohort table.",
    objective:
      "Separate cross-sectional year/mileage price patterns (-5.46% per +10k units within spec; +10.04% matched-cohort shift) from causal depreciation claims.",
    downloadFilename: "Ford-Intelligence-P04-Year-and-Mileage.png",
    fullUrl: "./assets/powerbi/full/04-year-and-mileage.9f53629fac.png",
    thumbUrl: "./assets/powerbi/thumbs/04-year-and-mileage.9f53629fac.webp",
    nativeWidth: 3842,
    nativeHeight: 2161,
    fileBytes: 349807,
    sha256: "9f53629fac5f4ad6b374503b20c15f1a4720bd19af784ffddaf5b4ac7ee97a26",
    aspectRatioLabel: "16:9 Native Landscape (4K UHD)"
  },
  {
    id: 5,
    category: "report",
    slug: "05-segment-intelligence",
    title: "Segment Intelligence",
    pbixDisplayName: "Segment Intelligence",
    audience: "Powertrain & Inventory Teams",
    takeaway:
      "What you should learn: Transmission and fuel price differences reflect model-year mix as well as hardware, while Hybrid (22) and Electric (2) slices remain too sparse for reliable quoting.",
    visuals:
      "Powertrain KPI cards (1.2L engine, 58.9 MPG, 145 tax, 51 zero-engine rows), fuel & transmission median price bars, matched mileage-pair summary, and specification-matched cohort table.",
    objective:
      "Evaluate powertrain and transmission asking-price stratification while gating sparse Hybrid (22) and Electric (2) slices.",
    downloadFilename: "Ford-Intelligence-P05-Segment-Intelligence.png",
    fullUrl: "./assets/powerbi/full/05-segment-intelligence.0c168432c2.png",
    thumbUrl: "./assets/powerbi/thumbs/05-segment-intelligence.0c168432c2.webp",
    nativeWidth: 3842,
    nativeHeight: 2161,
    fileBytes: 340472,
    sha256: "0c168432c2f55d46ce49646f37d188d4ffe04b000c8b138f51dd729b67c88f30",
    aspectRatioLabel: "16:9 Native Landscape (4K UHD)"
  },
  {
    id: 6,
    category: "report",
    slug: "06-holdout-listing-review",
    title: "Holdout Listing Review (Public Redacted Edition)",
    pbixDisplayName: "Holdout Listing Review",
    audience: "Deal Desk & Senior Appraisers",
    takeaway:
      "What you should learn: Single-vehicle triage contrasts asking price with strict train-only n >= 30 quartiles and ML estimates before human review (scraped listing rows redacted below).",
    visuals:
      "Strict train-only peer benchmark card placeholders, aggregate model median price bar chart, and permanently blurred/redacted 3,563-row historical holdout listing table.",
    objective:
      "Demonstrate the holdout exception-screening workflow against training comparables while withholding raw scraped listing records via pixel-level redaction.",
    downloadFilename: "Ford-Intelligence-P06-Holdout-Listing-Review-Redacted.png",
    fullUrl: "./assets/powerbi/full/06-holdout-listing-review.62c12fdc49.png",
    thumbUrl: "./assets/powerbi/thumbs/06-holdout-listing-review.62c12fdc49.webp",
    nativeWidth: 3842,
    nativeHeight: 2161,
    fileBytes: 307212,
    sha256: "62c12fdc4969fff76b7b9dd10ff65446d305df753b653ea75012fafec581afc2",
    aspectRatioLabel: "16:9 Native Landscape (Redacted Public Edition)"
  },
  {
    id: 7,
    category: "report",
    slug: "07-model-validation",
    title: "Model Validation",
    pbixDisplayName: "Model Validation",
    audience: "Data Science & Model Risk Owners",
    takeaway:
      "What you should learn: HistGradientBoosting cuts matched holdout MAE to 763.04 (-36.3% vs linear 1,197.76), driven mostly by model year and engine displacement.",
    visuals:
      "2,078 benchmark-eligible rows, Covered Cohort MAE (856.68) vs ML MAE (763.04) vs Linear MAE (1,197.76), 5-fold Mean CV R² comparison, permutation R² drop, and CV metrics table.",
    objective:
      "Contrast 5-fold cross-validation selection criteria (HGBR CV R² 0.9343) against held-out historical test-split accuracy and feature sensitivity.",
    downloadFilename: "Ford-Intelligence-P07-Model-Validation.png",
    fullUrl: "./assets/powerbi/full/07-model-validation.7626cb7ed2.png",
    thumbUrl: "./assets/powerbi/thumbs/07-model-validation.7626cb7ed2.webp",
    nativeWidth: 3842,
    nativeHeight: 2161,
    fileBytes: 309847,
    sha256: "7626cb7ed2592d55b9eed6b64f168e5de10f436275164e902e8382feeade6531",
    aspectRatioLabel: "16:9 Native Landscape (4K UHD)"
  },
  {
    id: 8,
    category: "report",
    slug: "08-model-risk-diagnostics",
    title: "Model Risk Diagnostics",
    pbixDisplayName: "Model Risk Diagnostics",
    audience: "Model Risk Governance",
    takeaway:
      "What you should learn: Strict peer matching cleanly qualifies 58.32% of holdout listings while flagging the remaining 41.68% (1,485 sparse specs) for manual specialist review.",
    visuals:
      "3,563 holdout rows, 58.32% benchmark coverage, 1,485 insufficient-comparable rows, classification bar breakdown, per-model MAE chart, and residual/bias/coverage diagnostic matrix.",
    objective:
      "Identify sparse-segment evaluation gaps and model MAE/bias escalation boundaries where human specialist review is mandatory.",
    downloadFilename: "Ford-Intelligence-P08-Model-Risk-Diagnostics.png",
    fullUrl: "./assets/powerbi/full/08-model-risk-diagnostics.b665a92d04.png",
    thumbUrl: "./assets/powerbi/thumbs/08-model-risk-diagnostics.b665a92d04.webp",
    nativeWidth: 3842,
    nativeHeight: 2161,
    fileBytes: 349310,
    sha256: "b665a92d04d8da3c70a6f37ce6047d01c6ece083a0bc12f570c0901aefe6d3f5",
    aspectRatioLabel: "16:9 Native Landscape (4K UHD)"
  },
  {
    id: 9,
    category: "report",
    slug: "09-data-quality-and-governance",
    title: "Data Quality and Governance",
    pbixDisplayName: "Data Quality and Governance",
    audience: "Audit, Compliance & BI Engineers",
    takeaway:
      "What you should learn: Removing 154 duplicates and 1 bogus year (2060) leaves zero missing cells across 17,811 clean rows, with 51 zero-engine records retained transparently.",
    visuals:
      "Raw/clean funnel cards (17,966 -> 17,811, 154 duplicates, 0 missing cells), fuel/transmission/price-band audit distributions, and single-row pipeline governance summary table.",
    objective:
      "Verify cleaning lineage (154 exact duplicates + 1 invalid 2060 year removed; 51 zero-engine rows explicitly retained) and unverified-unit disclosures.",
    downloadFilename: "Ford-Intelligence-P09-Data-Quality-and-Governance.png",
    fullUrl: "./assets/powerbi/full/09-data-quality-and-governance.11676e1f0b.png",
    thumbUrl: "./assets/powerbi/thumbs/09-data-quality-and-governance.11676e1f0b.webp",
    nativeWidth: 3842,
    nativeHeight: 2161,
    fileBytes: 257620,
    sha256: "11676e1f0bdc50f215e7f3d75f2196b031248594c0bc24ecbefdf9d4f691b27e",
    aspectRatioLabel: "16:9 Native Landscape (4K UHD)"
  },
  {
    id: 10,
    category: "report",
    slug: "10-ford-india-strategy-context",
    title: "Ford India Strategy Context",
    pbixDisplayName: "Ford India Strategy Context",
    audience: "Corporate Strategy Reviewers",
    takeaway:
      "What you should learn: Ford's 9 September 2021 India manufacturing restructuring sits isolated as dated corporate narrative without numeric joins to the UK listing model.",
    visuals:
      "Structured newsroom narrative cards (Announcement, Stated Timeline, Activities to Continue, Business Interpretation, Evidence Boundaries, Source Citation; zero numeric joins).",
    objective:
      "Present dated corporate restructuring context (9 September 2021) strictly isolated from historical UK listing analytics.",
    downloadFilename: "Ford-Intelligence-P10-Ford-India-Strategy-Context.png",
    fullUrl: "./assets/powerbi/full/10-ford-india-strategy-context.75a5cc3d10.png",
    thumbUrl: "./assets/powerbi/thumbs/10-ford-india-strategy-context.75a5cc3d10.webp",
    nativeWidth: 3842,
    nativeHeight: 2161,
    fileBytes: 388629,
    sha256: "75a5cc3d10006a5e909f80be36bd922f18415997dc389f4f080e35b23b41361d",
    aspectRatioLabel: "16:9 Native Landscape (4K UHD)"
  },
  {
    id: 11,
    category: "architecture",
    slug: "11-semantic-data-model-view",
    title: "Semantic Data Model View (14 Tables · 20 Relationships)",
    pbixDisplayName: "Model View — Star Schema & Isolation",
    audience: "BI Architects & Technical Reviewers",
    takeaway:
      "What you should learn: Four shared dimensions cleanly cross-filter five analytical splits via 20 one-way relationships while leaving benchmark, CV, and audit tables isolated from slicer distortion.",
    visuals:
      "Full 14-table architecture diagram extracted directly from FordMarketIntelligence.SemanticModel (4 Dim* dimensions, 5 star-connected fact tables, 5 disconnected audit/evidence tables, and 102 DAX measures).",
    objective:
      "Enable technical reviewers to audit cardinality (*:1 one-way), anti-leakage table separation, and column structure without opening desktop PBIX software.",
    downloadFilename: "Ford-Intelligence-M11-Semantic-Data-Model-View.png",
    fullUrl: "./assets/powerbi/full/11-semantic-data-model-view.96c627432e.png",
    thumbUrl: "./assets/powerbi/thumbs/11-semantic-data-model-view.96c627432e.webp",
    nativeWidth: 3842,
    nativeHeight: 2160,
    fileBytes: 408599,
    sha256: "96c627432e7bf52face179f627fe794201618ad1d551990a1f827b2c78b9ecfa",
    aspectRatioLabel: "16:9 Semantic Model Diagram (4K UHD)"
  },
  {
    id: 12,
    category: "architecture",
    slug: "12-key-dax-measures",
    title: "Key DAX Measures (Verbatim TMDL Source)",
    pbixDisplayName: "Key DAX Measures — Formula Audit",
    audience: "Data Scientists & BI Engineers",
    takeaway:
      "What you should learn: Core business guardrails—strict n >= 30 comparable gates, adjacent-year gating, holdout SST R², and 58.32% coverage—are enforced directly in DAX via TREATAS and CALCULATETABLE.",
    visuals:
      "Verbatim DAX definitions extracted from FordMarketIntelligence.SemanticModel/definition/tables/*.tmdl for Comparable Median Asking Price, Adjacent Model Year Price Gap, Holdout R2, and Benchmark Coverage.",
    objective:
      "Expose auditable DAX filter context, TREATAS mapping, minimum sample gating (n >= 30), and variance-explained calculation directly from TMDL.",
    downloadFilename: "Ford-Intelligence-M12-Key-DAX-Measures.png",
    fullUrl: "./assets/powerbi/full/12-key-dax-measures.08ef1478b4.png",
    thumbUrl: "./assets/powerbi/thumbs/12-key-dax-measures.08ef1478b4.webp",
    nativeWidth: 3842,
    nativeHeight: 2160,
    fileBytes: 430502,
    sha256: "08ef1478b4311bfa2ea5bec0bc3f05b5cf88a30cd9beae96f33750b68652b5fa",
    aspectRatioLabel: "16:9 DAX Code Sheet (4K UHD)"
  }
];

window.FORD_PBI_MODEL_DAX = {
  modelSummary: {
    totalTables: 14,
    activeRelationships: 20,
    dimensions: ["DimModel", "DimYear", "DimFuel", "DimTransmission"],
    starConnectedFacts: ["Listings (47 DAX)", "Holdout (13 DAX)", "PricingEvidence (24 DAX)", "MatchedMileage", "MatchedYear"],
    isolatedEvidenceTables: ["ModelCV (3 DAX)", "Importance (1 DAX)", "Quality (7 DAX)", "HistoricalEvidence (7 DAX)", "MatchedMileageSummary"]
  },
  measures: [
    {
      name: "Comparable Median Asking Price",
      table: "Listings.tmdl",
      purpose: "Strict 6-key peer cohort gate (min n >= 30 and ±max(5,000, 10% mileage))",
      dax: "Comparable Median Asking Price =\nVAR ListingId = SELECTEDVALUE(Listings[listing_id])\nVAR ModelName = SELECTEDVALUE(DimModel[model])\nVAR ModelYear = SELECTEDVALUE(DimYear[year])\nVAR FuelName = SELECTEDVALUE(DimFuel[fuelType])\nVAR TransmissionName = SELECTEDVALUE(DimTransmission[transmission])\nVAR MileageValue = SELECTEDVALUE(Listings[mileage])\nVAR Tolerance = MAX(5000, MileageValue * 0.10)\nVAR PeerRows = CALCULATETABLE(FILTER(ALL(Listings), Listings[listing_id] <> ListingId && Listings[mileage] >= MileageValue - Tolerance && Listings[mileage] <= MileageValue + Tolerance), REMOVEFILTERS(Listings), REMOVEFILTERS(DimModel), REMOVEFILTERS(DimYear), REMOVEFILTERS(DimFuel), REMOVEFILTERS(DimTransmission), TREATAS({ModelName}, DimModel[model]), TREATAS({ModelYear}, DimYear[year]), TREATAS({FuelName}, DimFuel[fuelType]), TREATAS({TransmissionName}, DimTransmission[transmission]))\nRETURN IF(NOT ISBLANK(ListingId) && COUNTROWS(PeerRows) >= 30, MEDIANX(PeerRows, Listings[price]))"
    },
    {
      name: "Adjacent Model Year Price Gap",
      table: "Listings.tmdl",
      purpose: "Requires n >= 30 in both Year Y and prior Year Y-1 before reporting YoY gap",
      dax: "Adjacent Model Year Price Gap =\nIF([Listing Count] >= 30 && [Previous Model Year Count] >= 30,\n  DIVIDE([Median Asking Price] - [Previous Model Year Median], [Previous Model Year Median]))"
    },
    {
      name: "Holdout R2",
      table: "Holdout.tmdl",
      purpose: "Computes exact held-out R² against mean asking-price SST across selected slice",
      dax: "Holdout R2 =\nVAR AvgActual = AVERAGE('Holdout'[actual_price])\nVAR SSE = SUMX('Holdout', POWER('Holdout'[actual_price] - 'Holdout'[predicted_price], 2))\nVAR SST = SUMX('Holdout', POWER('Holdout'[actual_price] - AvgActual, 2))\nRETURN IF(SST > 0, 1 - DIVIDE(SSE, SST))"
    },
    {
      name: "Benchmark Coverage",
      table: "PricingEvidence.tmdl",
      purpose: "Quantifies share of holdout rows covered by n >= 30 strict cohorts (58.32%)",
      dax: "Benchmark Coverage =\nDIVIDE([Benchmark Eligible Rows], [Evaluation Rows])"
    }
  ]
};
