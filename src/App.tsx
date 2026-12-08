import React, { useMemo, useState } from 'react';
import { MessageSquare, Mail, Search, FileText, ArrowRight, Phone } from 'lucide-react';
import {
  PARTS_CATALOG,
  PROCUREMENT_COMPARISON,
  FIXTURE_COST_COMPARISON,
  HAWAII_SERVICE_CORRIDORS,
  type PartCategory,
  type PartSpecItem,
} from './data/partsCatalog';
import { PartDiagram, colorNameToDiagramVariant } from './components/PartDiagrams';
import { SpecModal } from './components/SpecModal';

const CATEGORIES: PartCategory[] = [
  'All',
  'Doors & Lanai',
  'Windows',
  'Patio & Chairs',
  'Casegoods',
];

export default function App() {
  const [activeCategory, setActiveCategory] = useState<PartCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFinishes, setSelectedFinishes] = useState<Record<string, string>>({});
  const [inspectedPart, setInspectedPart] = useState<PartSpecItem | null>(null);

  const filteredParts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return PARTS_CATALOG.filter((part) => {
      const matchesCat = activeCategory === 'All' || part.category === activeCategory;
      if (!matchesCat) return false;
      if (!q) return true;
      return (
        part.name.toLowerCase().includes(q) ||
        part.sku.toLowerCase().includes(q) ||
        part.category.toLowerCase().includes(q) ||
        part.headlineSpec.toLowerCase().includes(q) ||
        part.fitsCommonly.some((f) => f.toLowerCase().includes(q))
      );
    });
  }, [activeCategory, searchQuery]);

  const getFinishForPart = (part: PartSpecItem) =>
    selectedFinishes[part.id] ?? part.colorOptions[0] ?? 'Black';

  const scrollToConsult = () => {
    const el = document.getElementById('consultations');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#FAFAFA] text-zinc-950 antialiased">
      {/* Top Bar: Strict 3-Zone Contract */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-zinc-300">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
          <a
            href="#top"
            className="text-base sm:text-lg font-bold tracking-tight text-zinc-950 font-display whitespace-nowrap shrink-0"
          >
            Maui Hardware &amp; Parts Supply
          </a>

          <nav
            aria-label="Primary sections"
            className="hidden md:flex items-center gap-6 text-sm font-medium text-zinc-600"
          >
            <a
              href="#parts-catalog"
              className="hover:text-zinc-950 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Parts Spec
            </a>
            <a
              href="#materials"
              className="hover:text-zinc-950 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Materials &amp; Cost
            </a>
            <a
              href="#maui-supply"
              className="hover:text-zinc-950 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Maui &amp; Hawaii
            </a>
            <a
              href="#consultations"
              className="hover:text-zinc-950 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Consultations
            </a>
          </nav>

          <div className="flex items-center shrink-0">
            <a
              href="sms:+18087953235"
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold bg-zinc-950 text-white hover:bg-blue-700 transition-colors whitespace-nowrap shrink-0 tabular-nums focus-visible:outline-2 focus-visible:outline-blue-700"
            >
              <MessageSquare className="w-4 h-4" />
              Text (808) 795-3235
            </a>
          </div>
        </div>
      </header>

      <main id="top">
        {/* Hero / White-Pages Specification Sheet Header */}
        <section className="border-b border-zinc-300 bg-white">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-10 sm:py-14">
            {/* Quiet Unboxed Spec Metadata Line */}
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-mono text-zinc-600 pb-6 border-b border-zinc-200 tabular-nums">
              <span>Wailuku Area, Maui, HI</span>
              <span aria-hidden="true">·</span>
              <span>Text (808) 795-3235 (Call OK)</span>
              <span aria-hidden="true">·</span>
              <a
                href="mailto:rob@olelohonua.com"
                className="underline underline-offset-2 hover:text-zinc-950"
              >
                rob@olelohonua.com
              </a>
              <span aria-hidden="true">·</span>
              <span>Delivery or Pickup Negotiable</span>
            </div>

            {/* 2-Column Hero Split */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 pt-8 items-stretch">
              <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  <h1 className="text-[clamp(2rem,3.8vw,3.25rem)] font-bold tracking-tight leading-[1.08] text-zinc-950 font-display text-balance">
                    On-Island Replacement Parts for Resort Doors, Windows &amp; Chairs
                  </h1>
                  <p className="text-base sm:text-lg text-zinc-700 leading-relaxed max-w-2xl">
                    Built for Maui and Hawaii maintenance directors, AOAO boards, and condo owners. Instead of paying high mainland parcel shipping or replacing a full door or chair over one broken clip, I do custom parts matching locally. Orders are prototyped in PLA for fit and printed in aircraft-grade ASA, PETG, and TPU.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <a
                    href="sms:+18087953235"
                    className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold bg-blue-700 text-white hover:bg-blue-800 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-blue-700"
                  >
                    <MessageSquare className="w-4 h-4" />
                    Text (808) 795-3235
                  </a>
                  <button
                    type="button"
                    onClick={scrollToConsult}
                    className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold border border-zinc-300 bg-white text-zinc-950 hover:bg-zinc-100 transition-colors whitespace-nowrap shrink-0"
                  >
                    Free Remote &amp; On-Site Consults
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Right Column: Reference Spec Sheet Summary Card */}
              <div className="lg:col-span-5 border border-zinc-300 bg-[#FAFAFA] flex flex-col justify-between">
                <div className="px-5 py-3.5 border-b border-zinc-300 bg-zinc-200/70">
                  <h2 className="text-sm font-bold tracking-wide uppercase font-display text-zinc-950">
                    On-Island Replacement Parts
                  </h2>
                </div>

                <div className="p-5 space-y-1.5 border-b border-zinc-200 bg-white">
                  <div className="text-base font-bold uppercase tracking-tight text-zinc-950 font-display leading-snug">
                    Heavy-Duty Replacement Parts
                  </div>
                  <div className="text-xs font-medium text-zinc-700">
                    Wailuku Area, Maui · Free 15-Min Remote Consult · Free On-Site for Bulk Orders
                  </div>
                </div>

                <dl className="divide-y divide-zinc-200 text-xs px-5 py-1 bg-[#FAFAFA]">
                  <div className="py-2.5 flex justify-between gap-4">
                    <dt className="text-zinc-500 font-mono">SPECIALTY</dt>
                    <dd className="font-medium text-zinc-900 text-right">
                      Custom parts matching (on-site recommended)
                    </dd>
                  </div>
                  <div className="py-2.5 flex justify-between gap-4">
                    <dt className="text-zinc-500 font-mono">PRODUCTION SPEC</dt>
                    <dd className="font-medium text-zinc-900 text-right">
                      PLA prototype, then aircraft-grade ASA, PETG &amp; TPU
                    </dd>
                  </div>
                  <div className="py-2.5 flex justify-between gap-4">
                    <dt className="text-zinc-500 font-mono">DIRECT CONTACT</dt>
                    <dd className="font-mono font-semibold text-zinc-950 text-right tabular-nums">
                      Text (808) 795-3235 · Call OK
                    </dd>
                  </div>
                </dl>
              </div>
            </div>

            {/* 4-Column Procurement Advantage Strip */}
            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-zinc-300 divide-y sm:divide-y-0 sm:divide-x divide-zinc-300 bg-[#FAFAFA]">
              <div className="p-4">
                <div className="text-xs font-mono text-zinc-500">01 · Fulfillment</div>
                <div className="mt-1 text-xl font-bold font-display text-zinc-950">
                  Pickup or Delivery
                </div>
                <div className="mt-0.5 text-xs text-zinc-600">
                  Delivery or Wailuku area pickup negotiable
                </div>
              </div>
              <div className="p-4">
                <div className="text-xs font-mono text-zinc-500">02 · Island Supply</div>
                <div className="mt-1 text-xl font-bold font-display text-zinc-950">
                  No Mainland Freight
                </div>
                <div className="mt-0.5 text-xs text-zinc-600">
                  Avoid expensive shipping on small replacement clips
                </div>
              </div>
              <div className="p-4">
                <div className="text-xs font-mono text-zinc-500">03 · Polymer Grade</div>
                <div className="mt-1 text-xl font-bold font-display text-zinc-950">
                  ASA / PETG / TPU
                </div>
                <div className="mt-0.5 text-xs text-zinc-600">
                  Prototyped in PLA, printed for sun and coastal air
                </div>
              </div>
              <div className="p-4">
                <div className="text-xs font-mono text-zinc-500">04 · Consultations</div>
                <div className="mt-1 text-xl font-bold font-display text-zinc-950">
                  Remote &amp; On-Site Free
                </div>
                <div className="mt-0.5 text-xs text-zinc-600">
                  15-min remote free · On-site free for bulk orders
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Parts Specification Grid */}
        <section id="parts-catalog" className="py-12 sm:py-16 border-b border-zinc-300">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6 space-y-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div>
                <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-950 font-display text-balance">
                  Replacement Hardware Spec Sheet &amp; Price List
                </h2>
                <p className="mt-1.5 text-sm text-zinc-600 max-w-2xl">
                  Common resort door, window, patio chair, and cabinet parts. Select a color swatch to preview each drawing, or open the full spec sheet for dimensions and fasteners.
                </p>
              </div>

              {/* Search SKU or Fixture */}
              <div className="relative w-full md:w-72 shrink-0">
                <Search className="w-4 h-4 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Filter part, SKU, or fixture..."
                  aria-label="Filter parts by keyword or SKU"
                  className="w-full pl-9 pr-3 py-2 text-sm bg-white border border-zinc-300 text-zinc-950 placeholder:text-zinc-400 focus:outline-none focus:border-zinc-950"
                />
              </div>
            </div>

            {/* Category Filter Tabs */}
            <div className="flex flex-wrap items-center gap-1.5 border-b border-zinc-300 pb-4">
              {CATEGORIES.map((category) => {
                const isActive = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setActiveCategory(category)}
                    className={`px-3.5 py-2 text-xs font-semibold border transition-colors whitespace-nowrap shrink-0 ${
                      isActive
                        ? 'bg-zinc-950 text-white border-zinc-950'
                        : 'bg-white text-zinc-700 border-zinc-300 hover:border-zinc-500 hover:text-zinc-950'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            {/* White-Pages Spec Grid */}
            {filteredParts.length === 0 ? (
              <div className="border border-zinc-300 bg-white p-10 text-center space-y-3">
                <p className="text-sm font-semibold text-zinc-900">
                  No listed parts matched &ldquo;{searchQuery}&rdquo;.
                </p>
                <p className="text-xs text-zinc-600 max-w-md mx-auto">
                  If it is a discontinued door guide, window latch, or chair clip, text a photo next to a ruler to (808) 795-3235 or request an on-site custom parts matching visit.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    setActiveCategory('All');
                  }}
                  className="px-4 py-2 text-xs font-semibold border border-zinc-300 bg-zinc-50 hover:bg-zinc-100 text-zinc-900"
                >
                  Reset Filter
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-zinc-300 bg-white">
                {filteredParts.map((part) => {
                  const finish = getFinishForPart(part);

                  return (
                    <article
                      key={part.id}
                      className="border-r border-b border-zinc-300 p-5 sm:p-6 flex flex-col justify-between gap-5"
                    >
                      <div className="space-y-4">
                        {/* Quiet 1-line unboxed metadata */}
                        <div className="flex items-center justify-between gap-2 text-xs font-mono text-zinc-500 tabular-nums">
                          <span className="truncate">
                            {part.sku} · {part.category}
                          </span>
                          <span className="shrink-0 text-zinc-700 font-medium">
                            {part.material}
                          </span>
                        </div>

                        <h3 className="text-base font-bold uppercase tracking-tight text-zinc-950 font-display leading-snug">
                          {part.name}
                        </h3>

                        {/* Technical SVG Diagram with Color Swatch Switcher */}
                        <div className="border border-zinc-200 bg-[#FAFAFA] p-3 flex flex-col items-center">
                          <PartDiagram
                            type={part.diagramType}
                            variant={colorNameToDiagramVariant(finish)}
                            className="w-full h-36"
                          />
                          <div className="mt-2 flex items-center gap-1.5 flex-wrap justify-center">
                            {part.colorOptions.map((opt) => (
                              <button
                                key={opt}
                                type="button"
                                onClick={() =>
                                  setSelectedFinishes((prev) => ({
                                    ...prev,
                                    [part.id]: opt,
                                  }))
                                }
                                className={`px-2 py-0.5 text-[11px] font-mono border transition-colors whitespace-nowrap ${
                                  finish === opt
                                    ? 'border-zinc-950 bg-zinc-950 text-white'
                                    : 'border-zinc-300 bg-white text-zinc-600 hover:border-zinc-500'
                                }`}
                              >
                                {opt}
                              </button>
                            ))}
                          </div>
                        </div>

                        <p className="text-sm text-zinc-700 leading-relaxed">
                          {part.headlineSpec}
                        </p>
                      </div>

                      {/* Static Price List, Color List & Spec Sheet Button */}
                      <div className="pt-4 border-t border-zinc-200 space-y-3">
                        <dl className="space-y-1 text-xs font-mono tabular-nums">
                          <div className="flex items-baseline justify-between gap-2">
                            <dt className="text-zinc-500">Est. Unit / Bulk</dt>
                            <dd className="text-zinc-950 font-semibold">
                              From ${part.unitPrice.toFixed(2)} ea · {part.bulkPackQty}-Pk: $
                              {part.bulkPackPrice.toFixed(2)}
                            </dd>
                          </div>
                          <div className="flex items-baseline justify-between gap-2">
                            <dt className="text-zinc-500">Colors</dt>
                            <dd className="text-zinc-800">{part.colorOptions.join(', ')}</dd>
                          </div>
                        </dl>

                        <button
                          type="button"
                          onClick={() => setInspectedPart(part)}
                          className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-semibold border border-zinc-300 bg-white text-zinc-900 hover:bg-zinc-950 hover:text-white hover:border-zinc-950 transition-colors whitespace-nowrap"
                        >
                          <FileText className="w-3.5 h-3.5" />
                          View Dimensions &amp; Full Spec
                        </button>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        </section>

        {/* Prototyping Workflow, Materials & Cost Comparison Tables */}
        <section id="materials" className="py-12 sm:py-16 border-b border-zinc-300 bg-white">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6 space-y-12">
            {/* Two-Stage Manufacturing Spec */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-5 space-y-3">
                <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-950 font-display text-balance">
                  Prototyped in PLA. Printed in Aircraft-Grade ASA, PETG &amp; TPU.
                </h2>
                <p className="text-sm sm:text-base text-zinc-700 leading-relaxed">
                  Thin factory plastic turns brittle quickly in Maui sun and salt air. Every custom or discontinued part goes through a two-step process so your maintenance crew can verify the fit before running the final batch.
                </p>
              </div>

              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 border border-zinc-300 divide-y sm:divide-y-0 sm:divide-x divide-zinc-300 bg-[#FAFAFA]">
                <div className="p-5 space-y-2.5">
                  <div className="text-xs font-mono text-zinc-500">
                    Stage 01 · Fit Verification
                  </div>
                  <h3 className="text-base font-bold text-zinc-950 font-display">
                    Rapid Fit Prototype (PLA)
                  </h3>
                  <p className="text-sm text-zinc-700 leading-relaxed">
                    New or custom-matched part orders are prototyped first in PLA to verify screw clearances, channel widths, and latch fit directly on your door, window, or chair frame.
                  </p>
                </div>
                <div className="p-5 space-y-2.5">
                  <div className="text-xs font-mono text-zinc-500">
                    Stage 02 · Final Production
                  </div>
                  <h3 className="text-base font-bold text-zinc-950 font-display">
                    Aircraft-Grade ASA, PETG &amp; TPU
                  </h3>
                  <ul className="text-sm text-zinc-700 space-y-1.5 leading-relaxed">
                    <li>
                      <strong className="font-semibold text-zinc-950">ASA (Red, Black):</strong> UV and weather stability for exterior lanais, screens, and pool decks.
                    </li>
                    <li>
                      <strong className="font-semibold text-zinc-950">PETG (Black, Blue):</strong> Strong, chemical-resistant interior stops, clips, and brackets.
                    </li>
                    <li>
                      <strong className="font-semibold text-zinc-950">TPU (Yellow, Black):</strong> Flexible cushion for sliding door bumpers and deck glides.
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Table 1: New Window, Door, or Chair Cost vs. Replacement Part Cost */}
            <div className="space-y-4">
              <div>
                <h3 className="text-lg font-bold text-zinc-950 font-display">
                  Cost of Replacing a Full Window, Door, or Chair vs. the Broken Part
                </h3>
                <p className="text-sm text-zinc-600 mt-0.5">
                  Typical full-fixture replacement ranges compared against replacing only the worn clip, bumper, corner key, or glide.
                </p>
              </div>

              <div className="overflow-x-auto border border-zinc-300">
                <table className="w-full text-left border-collapse text-sm">
                  <thead>
                    <tr className="bg-zinc-100 border-b border-zinc-300 text-xs font-mono uppercase text-zinc-600">
                      <th className="py-3 px-4 font-semibold">Fixture</th>
                      <th className="py-3 px-4 font-semibold">Common Small Failure</th>
                      <th className="py-3 px-4 font-semibold">New Window / Door / Chair Range</th>
                      <th className="py-3 px-4 font-semibold text-zinc-950">
                        Listed Part Replacement
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-200 bg-white">
                    {FIXTURE_COST_COMPARISON.map((row) => (
                      <tr key={row.fixture}>
                        <td className="py-3.5 px-4 font-semibold text-zinc-950 whitespace-nowrap">
                          {row.fixture}
                        </td>
                        <td className="py-3.5 px-4 text-zinc-600">{row.commonFailure}</td>
                        <td className="py-3.5 px-4 font-mono text-xs sm:text-sm text-zinc-700 tabular-nums">
                          {row.newFixtureRange}
                        </td>
                        <td className="py-3.5 px-4 font-mono text-xs sm:text-sm font-semibold text-zinc-950 bg-zinc-50/70 tabular-nums">
                          {row.partReplacement}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Table 2: On-Island Supply vs. Online & Mainland OEM */}
            <div className="space-y-4">
              <div>
                <h3 className="text-lg font-bold text-zinc-950 font-display">
                  On-Island Supply vs. Online &amp; Mainland OEM
                </h3>
                <p className="text-sm text-zinc-600 mt-0.5">
                  Practical differences for Maui resort engineers and AOAO property managers sourcing replacement hardware.
                </p>
              </div>

              <div className="overflow-x-auto border border-zinc-300">
                <table className="w-full text-left border-collapse text-sm">
                  <thead>
                    <tr className="bg-zinc-100 border-b border-zinc-300 text-xs font-mono uppercase text-zinc-600">
                      <th className="py-3 px-4 font-semibold">Procurement Factor</th>
                      <th className="py-3 px-4 font-semibold">Online / Mainland OEM</th>
                      <th className="py-3 px-4 font-semibold text-zinc-950">
                        Maui Hardware &amp; Parts Supply
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-200 bg-white">
                    {PROCUREMENT_COMPARISON.map((row) => (
                      <tr key={row.metric}>
                        <td className="py-3.5 px-4 font-semibold text-zinc-950 whitespace-nowrap">
                          {row.metric}
                        </td>
                        <td className="py-3.5 px-4 text-zinc-600">{row.mainlandOem}</td>
                        <td className="py-3.5 px-4 font-medium text-zinc-950 bg-zinc-50/70">
                          {row.mauiSupply}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </section>

        {/* Maui & Statewide Hawaii Service Corridors + Free Consultations */}
        <section id="maui-supply" className="py-12 sm:py-16">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left Column: Maui & Neighbor Island Service Corridors + FAQ */}
            <div className="lg:col-span-6 space-y-8">
              <div className="space-y-3">
                <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-950 font-display text-balance">
                  Wailuku Area Hub Serving All Maui &amp; Hawaii Islands
                </h2>
                <p className="text-sm sm:text-base text-zinc-700 leading-relaxed">
                  Based in the Wailuku area between Kahului, Kihei, and Lahaina. Delivery or Wailuku area pickup is negotiable for Maui maintenance crews, and neighbor island orders ship via USPS Priority Flat-Rate to Oahu, Kauai, and the Big Island.
                </p>
              </div>

              <div className="border border-zinc-300 bg-white divide-y divide-zinc-200">
                {HAWAII_SERVICE_CORRIDORS.map((corridor) => (
                  <div key={corridor.region} className="p-4 space-y-1">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="text-sm font-bold text-zinc-950 font-display">
                        {corridor.region}
                      </h3>
                      <span className="text-xs font-mono text-zinc-600">
                        {corridor.fulfillment}
                      </span>
                    </div>
                    <p className="text-xs text-zinc-600 leading-relaxed">
                      {corridor.towns}
                    </p>
                  </div>
                ))}
              </div>

              {/* Concise Maintenance FAQ */}
              <div className="space-y-3 pt-2">
                <h3 className="text-sm font-bold uppercase tracking-wide text-zinc-950 font-display">
                  Maintenance Director Notes
                </h3>
                <div className="border border-zinc-300 bg-white divide-y divide-zinc-200 text-sm">
                  <div className="p-4 space-y-1">
                    <div className="font-semibold text-zinc-950">
                      How does custom parts matching work?
                    </div>
                    <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed">
                      I specialize in custom parts matching for discontinued door guides, window clips, and patio chair glides. For quick checks, a 15-minute remote consultation is free. Just text a photo next to a ruler to (808) 795-3235. For bulk resort or AOAO orders, an on-site consultation is also free and recommended so I can measure worn hardware directly in place before PLA fit-prototyping.
                    </p>
                  </div>
                  <div className="p-4 space-y-1">
                    <div className="font-semibold text-zinc-950">
                      Are these parts meant for structural building framing?
                    </div>
                    <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed">
                      No. These parts are strictly for doors, windows, patio furniture, and cabinets (clips, bumpers, spacers, corner keys, drawer stops, umbrella rings, and chair glides), not structural or life-safety framing.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Static Consultation & Direct Contact Sheet */}
            <div
              id="consultations"
              className="lg:col-span-6 border border-zinc-300 bg-white p-6 sm:p-8 space-y-6"
            >
              <div className="space-y-2 border-b border-zinc-200 pb-5">
                <div className="text-xs font-mono text-zinc-500">
                  Custom Parts Matching · Remote &amp; On-Site Consultations
                </div>
                <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-zinc-950 font-display">
                  Text or Email Directly to Order or Schedule a Consult
                </h2>
                <p className="text-sm text-zinc-600 leading-relaxed">
                  No accounts, carts, or forms required. Texting is fastest. Send part SKUs, quantities, or a photo of a broken clip next to a ruler directly to Rob.
                </p>
              </div>

              {/* Consultation Tiers */}
              <div className="border border-zinc-300 divide-y divide-zinc-200 bg-[#FAFAFA]">
                <div className="p-4 space-y-1">
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="text-sm font-bold text-zinc-950 font-display">
                      01. 15-Minute Remote Consultation
                    </h3>
                    <span className="text-xs font-mono font-semibold text-blue-700">
                      FREE
                    </span>
                  </div>
                  <p className="text-xs text-zinc-600 leading-relaxed">
                    Quick check via text, call, or email photos to confirm SKU sizing, filament choice (ASA, PETG, or TPU), and unit or bulk pack availability.
                  </p>
                </div>

                <div className="p-4 space-y-1">
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="text-sm font-bold text-zinc-950 font-display">
                      02. On-Site Property Consultation (Recommended)
                    </h3>
                    <span className="text-xs font-mono font-semibold text-blue-700">
                      FREE FOR BULK ORDERS
                    </span>
                  </div>
                  <p className="text-xs text-zinc-600 leading-relaxed">
                    Recommended for custom parts matching across your resort, AOAO, or condo complex. I measure worn OEM door tracks, screen extrusions, and patio chair rails on-site before producing PLA fit prototypes.
                  </p>
                </div>

                <div className="p-4 space-y-1">
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="text-sm font-bold text-zinc-950 font-display">
                      03. Delivery &amp; Wailuku Area Pickup
                    </h3>
                    <span className="text-xs font-mono font-semibold text-zinc-800">
                      NEGOTIABLE
                    </span>
                  </div>
                  <p className="text-xs text-zinc-600 leading-relaxed">
                    On Maui, delivery or Wailuku area pickup is arranged directly when you text or email. Neighbor islands ship via USPS Priority Flat-Rate.
                  </p>
                </div>
              </div>

              {/* Direct Static Contact Directory */}
              <div className="space-y-3 pt-1">
                <a
                  href="sms:+18087953235"
                  className="inline-flex items-center justify-center gap-2 w-full px-5 py-3 text-sm font-semibold bg-blue-700 text-white hover:bg-blue-800 transition-colors whitespace-nowrap"
                >
                  <MessageSquare className="w-4 h-4" />
                  Text Rob at (808) 795-3235 (Preferred)
                </a>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <a
                    href="mailto:rob@olelohonua.com?subject=Maui%20Hardware%20%26%20Parts%20Supply%20Inquiry"
                    className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold border border-zinc-300 bg-white text-zinc-950 hover:bg-zinc-100 transition-colors whitespace-nowrap"
                  >
                    <Mail className="w-4 h-4" />
                    Email rob@olelohonua.com
                  </a>
                  <a
                    href="tel:+18087953235"
                    className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold border border-zinc-300 bg-white text-zinc-950 hover:bg-zinc-100 transition-colors whitespace-nowrap"
                  >
                    <Phone className="w-4 h-4" />
                    Call (808) 795-3235 (Call OK)
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Quiet Footer */}
      <footer className="border-t border-zinc-300 bg-white">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-zinc-600">
          <div className="space-y-1">
            <div className="font-bold text-zinc-950 font-display text-sm">
              Maui Hardware &amp; Parts Supply
            </div>
            <div className="font-mono tabular-nums">
              Wailuku Area, Maui, HI · Text (808) 795-3235 (Call OK) ·{' '}
              <a
                href="mailto:rob@olelohonua.com"
                className="underline underline-offset-2 hover:text-zinc-950"
              >
                rob@olelohonua.com
              </a>{' '}
              · Delivery or Pickup Negotiable
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-5">
            <a href="#parts-catalog" className="hover:text-zinc-950">
              Parts Spec
            </a>
            <a href="#materials" className="hover:text-zinc-950">
              PLA to ASA/PETG/TPU
            </a>
            <a href="#maui-supply" className="hover:text-zinc-950">
              Hawaii Delivery
            </a>
            <a href="#consultations" className="hover:text-zinc-950">
              Consultations
            </a>
          </div>
        </div>
      </footer>

      {/* Engineering Spec Modal */}
      <SpecModal part={inspectedPart} onClose={() => setInspectedPart(null)} />
    </div>
  );
}
