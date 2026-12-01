import { useMemo, useState } from 'react';
import { ArrowRight, Check, Layers, Plus, Search, ShieldCheck, SlidersHorizontal } from 'lucide-react';
import {
  PRODUCTION_GOALS,
  SUITE_STAGES,
  UNIFIED_SUITE_PRESETS,
  UNISON_DEALS,
  type DealCategory,
  type ProductionGoalId,
  type UnisonDeal,
} from './data/deals';
import { DealVisual } from './components/DealVisual';
import { DealModal } from './components/DealModal';
import { ShortlistDrawer } from './components/ShortlistDrawer';
import { StudioEngines } from './components/StudioEngines';

type CategoryFilter = 'all' | DealCategory | 'packs-bundles';
type SortMode = 'featured' | 'discount-desc' | 'name-asc';

const HERO_IMAGE = '/src/assets/images/hero_studio_console_1796047915415.jpg';

const COVERAGE_ROWS = [
  {
    item: '8 Unison AI & Studio Plugins (incl. Unisynth, MIDI Wizard 2.0, Bass Dragon, Drum Monkey, Sound Doctor)',
    individual: '5 plugins individually discounted (77%–87% Off)',
    ultimateMidi: 'Not included',
    completeBundle: 'Included (All 8 plugins)',
  },
  {
    item: '108 MIDI Packs (84,000+ MIDI files, incl. MIDI Drum Pack)',
    individual: 'MIDI Drum Pack only (1,700+ files · 90% Off)',
    ultimateMidi: 'Included (All 108 MIDI packs)',
    completeBundle: 'Included (All 108 MIDI packs)',
  },
  {
    item: 'Sample Packs (52–53 packs · 32GB+ audio files)',
    individual: 'Sample Pack Bundle (53 packs · 85% Off)',
    ultimateMidi: 'Not included',
    completeBundle: 'Included (52 sample packs)',
  },
  {
    item: '15 Preset Banks',
    individual: 'Not sold separately in Cyber Monday list',
    ultimateMidi: 'Not included',
    completeBundle: 'Included (15 preset banks)',
  },
  {
    item: 'Unison Course Bundle (3 courses · 37+ hours)',
    individual: '65% Off standalone',
    ultimateMidi: 'Not included',
    completeBundle: 'Optional add-on',
  },
];

export default function App() {
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const [selectedGoal, setSelectedGoal] = useState<ProductionGoalId>('all');
  const [categoryFilter, setCategoryFilter] = useState<CategoryFilter>('all');
  const [sortMode, setSortMode] = useState<SortMode>('featured');
  const [searchQuery, setSearchQuery] = useState('');
  const [shortlistIds, setShortlistIds] = useState<string[]>(['midi-wizard', 'complete-bundle']);
  const [activeDeal, setActiveDeal] = useState<UnisonDeal | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const activeGoalMeta = useMemo(
    () => PRODUCTION_GOALS.find((g) => g.id === selectedGoal) ?? PRODUCTION_GOALS[0],
    [selectedGoal]
  );

  const filteredDeals = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    const list = UNISON_DEALS.filter((deal) => {
      if (selectedGoal !== 'all' && !deal.goals.includes(selectedGoal)) {
        return false;
      }

      if (categoryFilter === 'plugin' && deal.category !== 'plugin') return false;
      if (
        categoryFilter === 'packs-bundles' &&
        deal.category !== 'midi-sample' &&
        deal.category !== 'complete'
      ) {
        return false;
      }
      if (categoryFilter === 'course' && deal.category !== 'course') return false;

      if (q) {
        const haystack = `${deal.name} ${deal.categoryLabel} ${deal.description} ${deal.headlineMetric}`.toLowerCase();
        if (!haystack.includes(q)) return false;
      }

      return true;
    });

    return [...list].sort((a, b) => {
      if (sortMode === 'discount-desc') return b.discountPercent - a.discountPercent;
      if (sortMode === 'name-asc') return a.name.localeCompare(b.name);
      return a.order - b.order;
    });
  }, [selectedGoal, categoryFilter, sortMode, searchQuery]);

  const shortlistedDeals = useMemo(
    () => UNISON_DEALS.filter((d) => shortlistIds.includes(d.id)),
    [shortlistIds]
  );

  const coveredStageIds = useMemo(
    () => new Set(shortlistedDeals.flatMap((d) => d.suiteStages)),
    [shortlistedDeals]
  );

  const toggleShortlist = (id: string) => {
    setShortlistIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const addDealsToSuite = (dealIds: string[]) => {
    setShortlistIds((prev) => Array.from(new Set([...prev, ...dealIds])));
  };

  const handleNavFilter = (filter: CategoryFilter, targetId: string) => {
    setCategoryFilter(filter);
    setSelectedGoal('all');
    const el = document.getElementById(targetId);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#F5F5F2] text-[#141416] flex flex-col">
      {/* Top Navigation — Strict 3-Zone Contract */}
      <header className="sticky top-0 z-40 bg-[#F5F5F2]/95 backdrop-blur-sm border-b border-black/10">
        <div className="max-w-[1280px] mx-auto px-6 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <a
            href="#top"
            className="text-lg font-display font-bold tracking-tight text-[#141416] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#141416]"
          >
            Unison Studio
          </a>

          {/* Zone 2: 4 Single-line Navigation Links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-[#52525B]"
          >
            <a
              href="#catalog"
              onClick={(e) => {
                e.preventDefault();
                handleNavFilter('plugin', 'catalog');
              }}
              className="hover:text-[#141416] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Plugins
            </a>
            <a
              href="#catalog"
              onClick={(e) => {
                e.preventDefault();
                handleNavFilter('packs-bundles', 'catalog');
              }}
              className="hover:text-[#141416] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Bundles & Packs
            </a>
            <a
              href="#studio-engines"
              className="hover:text-[#141416] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Pop & Funk Lab
            </a>
            <a
              href="#unified-suite"
              className="hover:text-[#141416] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Unified Suite
            </a>
          </nav>

          {/* Zone 3: 1 Primary Action */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="h-10 px-4 bg-[#141416] text-white text-xs sm:text-sm font-medium hover:bg-[#27272A] transition-colors whitespace-nowrap shrink-0 tabular-nums focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#141416]"
            >
              Unified Suite ({shortlistIds.length})
            </button>
          </div>
        </div>
      </header>

      <main id="top" className="flex-1">
        {/* Section 1: Storefront Hero */}
        <section className="max-w-[1280px] mx-auto px-6 pt-10 pb-12 lg:pt-14 lg:pb-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-between py-2">
              <div>
                <p className="text-xs font-mono text-[#D9480F] font-medium tracking-wide">
                  Curated by Sep / Unison · Exclusive Cyber Monday Lineup
                </p>
                <h1
                  className="mt-4 font-display font-semibold tracking-tight text-[#141416] leading-[1.08]"
                  style={{ fontSize: 'clamp(2.25rem, 4vw, 3.5rem)', textWrap: 'balance' }}
                >
                  Choose the right studio deals for your next tracks, Timothy.
                </h1>
                <p className="mt-5 text-[15px] sm:text-base leading-relaxed text-[#3F3F46] max-w-[60ch]">
                  Compare all 10 Cyber Monday offers side by side—from generative AI synths, chord
                  wizards, and drum engines to full MIDI, sample, and course vaults—before these
                  discounts go offline.
                </p>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href="#catalog"
                  className="h-11 px-6 bg-[#D9480F] text-white text-sm font-medium inline-flex items-center gap-2 hover:bg-[#B83B0B] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#141416]"
                >
                  <span>Explore All 10 Deals</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href="#goal-matcher"
                  className="h-11 px-5 border border-black/15 bg-white text-[#141416] text-sm font-medium inline-flex items-center gap-2 hover:bg-black/5 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#141416]"
                >
                  <SlidersHorizontal className="h-4 w-4 text-[#52525B]" aria-hidden="true" />
                  <span>Match My Goals</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="h-full min-h-[260px] bg-[#E6E5E0] border border-black/10 overflow-hidden">
                {!heroImgFailed ? (
                  <img
                    src={HERO_IMAGE}
                    alt="Minimalist music production studio desk with analog synthesizer, studio monitors, and DAW workstation"
                    referrerPolicy="no-referrer"
                    onError={() => setHeroImgFailed(true)}
                    className="w-full h-full lg:h-full aspect-[16/9] lg:aspect-auto object-cover"
                  />
                ) : (
                  <div className="w-full h-full min-h-[280px] flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-[#EAEAE5] to-[#DCDCD6]">
                    <p className="font-display text-xl font-semibold text-[#141416]">
                      Unison Studio Cyber Monday
                    </p>
                    <p className="mt-1 text-sm text-[#52525B]">
                      10 Plugins, MIDI Archives, Sample Vaults & Masterclasses
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Full-width 4-Column KPI Strip */}
          <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 border border-black/10 bg-white divide-y lg:divide-y-0 lg:divide-x divide-black/10">
            <div className="p-5 sm:p-6">
              <div className="text-2xl sm:text-3xl font-display font-semibold tabular-nums text-[#141416]">
                10 Deals
              </div>
              <div className="mt-1 text-xs text-[#52525B]">5 plugins, 4 packs/bundles, 1 academy</div>
            </div>
            <div className="p-5 sm:p-6">
              <div className="text-2xl sm:text-3xl font-display font-semibold tabular-nums text-[#D9480F]">
                65%–90%
              </div>
              <div className="mt-1 text-xs text-[#52525B]">Exclusive Cyber Monday discount range</div>
            </div>
            <div className="p-5 sm:p-6">
              <div className="text-2xl sm:text-3xl font-display font-semibold tabular-nums text-[#141416]">
                183+
              </div>
              <div className="mt-1 text-xs text-[#52525B]">Total products in Complete Bundle</div>
            </div>
            <div className="p-5 sm:p-6">
              <div className="text-2xl sm:text-3xl font-display font-semibold tabular-nums text-[#141416]">
                60 Days
              </div>
              <div className="mt-1 text-xs text-[#52525B]">No-questions-asked 100% guarantee</div>
            </div>
          </div>
        </section>

        {/* Section 2: Goal Matcher & Complete 10-Deal Catalog */}
        <section
          id="catalog"
          className="border-t border-black/10 bg-white py-14 lg:py-16"
        >
          <div className="max-w-[1280px] mx-auto px-6">
            {/* Goal Matcher Strip */}
            <div id="goal-matcher" className="scroll-mt-24 pb-8 border-b border-black/10">
              <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
                <div>
                  <h2 className="text-2xl sm:text-3xl font-display font-semibold tracking-tight text-[#141416]">
                    Match Deals to Your Production Goals
                  </h2>
                  <p className="mt-2 text-sm text-[#52525B] max-w-2xl">
                    {activeGoalMeta.summary}
                  </p>
                </div>
                <div className="text-xs font-mono tabular-nums text-[#52525B]">
                  Showing {filteredDeals.length} of {UNISON_DEALS.length} deals
                </div>
              </div>

              <div className="mt-5 flex flex-wrap gap-2">
                {PRODUCTION_GOALS.map((goal) => {
                  const active = selectedGoal === goal.id;
                  return (
                    <button
                      key={goal.id}
                      type="button"
                      onClick={() => setSelectedGoal(goal.id)}
                      className={`h-10 px-4 text-xs sm:text-sm font-medium border transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#141416] ${
                        active
                          ? 'bg-[#141416] text-white border-[#141416]'
                          : 'bg-[#F5F5F2] text-[#3F3F46] border-black/10 hover:border-black/25 hover:text-[#141416]'
                      }`}
                    >
                      {goal.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Category Tabs, Search, and Sort Toolbar */}
            <div className="py-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div
                className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#F5F5F2] border border-black/10 w-fit"
                role="tablist"
                aria-label="Deal categories"
              >
                {(
                  [
                    { id: 'all', label: 'All Deals (10)' },
                    { id: 'plugin', label: 'AI Plugins (5)' },
                    { id: 'packs-bundles', label: 'MIDI & Bundles (4)' },
                    { id: 'course', label: 'Courses (1)' },
                  ] as const
                ).map((tab) => {
                  const active = categoryFilter === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setCategoryFilter(tab.id)}
                      className={`h-9 px-3.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 tabular-nums ${
                        active
                          ? 'bg-white text-[#141416] shadow-xs border border-black/10'
                          : 'text-[#52525B] hover:text-[#141416]'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <div className="relative flex-1 sm:flex-initial sm:w-64">
                  <Search
                    className="h-4 w-4 text-[#71717A] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                    aria-hidden="true"
                  />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Filter by keyword or genre..."
                    aria-label="Filter deals by keyword"
                    className="w-full h-10 pl-9 pr-3 text-sm bg-[#F5F5F2] border border-black/10 text-[#141416] placeholder:text-[#71717A] focus:outline-none focus:border-[#141416]"
                  />
                </div>

                <select
                  aria-label="Sort deals"
                  value={sortMode}
                  onChange={(e) => setSortMode(e.target.value as SortMode)}
                  className="h-10 px-3 text-sm bg-[#F5F5F2] border border-black/10 text-[#141416] focus:outline-none focus:border-[#141416]"
                >
                  <option value="featured">Sort: Recommended Order</option>
                  <option value="discount-desc">Sort: Highest Discount (%)</option>
                  <option value="name-asc">Sort: Name (A–Z)</option>
                </select>
              </div>
            </div>

            {/* Catalog 3-Column Grid */}
            {filteredDeals.length === 0 ? (
              <div className="py-16 px-6 border border-black/10 bg-[#FAF9F6] text-center">
                <p className="text-base font-medium text-[#141416]">
                  No Cyber Monday deals match your current filter.
                </p>
                <p className="mt-1 text-sm text-[#52525B]">
                  Reset the goal matcher or search query to inspect all 10 offers.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedGoal('all');
                    setCategoryFilter('all');
                    setSearchQuery('');
                  }}
                  className="mt-5 h-10 px-5 bg-[#141416] text-white text-sm font-medium hover:bg-[#27272A] transition-colors"
                >
                  Reset All Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
                {filteredDeals.map((deal) => {
                  const isShortlisted = shortlistIds.includes(deal.id);
                  return (
                    <article
                      key={deal.id}
                      className="group border border-black/10 bg-[#FAF9F6] flex flex-col justify-between transition-transform duration-200 ease-out hover:-translate-y-0.5 hover:shadow-md"
                    >
                      <div>
                        <button
                          type="button"
                          onClick={() => setActiveDeal(deal)}
                          className="block w-full text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#141416]"
                          aria-label={`Inspect ${deal.name}`}
                        >
                          <DealVisual deal={deal} />
                        </button>

                        <div className="p-6">
                          {/* Unboxed Metadata with Typographic Separator */}
                          <div className="flex items-center gap-2 text-xs text-[#52525B] font-mono tabular-nums">
                            <span>{deal.categoryLabel}</span>
                            <span aria-hidden="true">·</span>
                            <span className="text-[#D9480F] font-semibold">
                              {deal.discountPercent}% Off
                            </span>
                          </div>

                          <h3 className="mt-2 text-lg font-display font-semibold text-[#141416] leading-snug">
                            <button
                              type="button"
                              onClick={() => setActiveDeal(deal)}
                              className="text-left hover:underline underline-offset-4"
                            >
                              {deal.name}
                            </button>
                          </h3>

                          <p className="mt-2.5 text-sm leading-relaxed text-[#3F3F46]">
                            {deal.description}
                          </p>
                        </div>
                      </div>

                      <div className="px-6 pb-6 pt-4 border-t border-black/10 flex flex-col gap-4">
                        <div className="text-xs font-mono tabular-nums text-[#52525B]">
                          {deal.headlineMetric}
                        </div>

                        <div className="flex items-center gap-2.5">
                          <button
                            type="button"
                            onClick={() => toggleShortlist(deal.id)}
                            className={`flex-1 h-10 px-4 text-xs font-medium inline-flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#141416] ${
                              isShortlisted
                                ? 'bg-[#141416] text-white hover:bg-[#27272A]'
                                : 'bg-white text-[#141416] border border-black/15 hover:bg-[#141416] hover:text-white'
                            }`}
                          >
                            {isShortlisted ? (
                              <>
                                <Check className="h-3.5 w-3.5" aria-hidden="true" />
                                <span>In Unified Suite</span>
                              </>
                            ) : (
                              <>
                                <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                                <span>Add to Unified Suite</span>
                              </>
                            )}
                          </button>

                          <button
                            type="button"
                            onClick={() => setActiveDeal(deal)}
                            className="h-10 px-4 text-xs font-medium text-[#3F3F46] border border-black/10 bg-transparent hover:bg-black/5 hover:text-[#141416] transition-colors whitespace-nowrap shrink-0"
                          >
                            Details
                          </button>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        </section>

        <StudioEngines shortlistIds={shortlistIds} onToggleShortlist={toggleShortlist} />

        {/* Section 3: Unified Studio Suite Builder, Bundle Overlap Matrix & 60-Day Guarantee */}
        <section
          id="coverage"
          className="border-t border-black/10 bg-[#F5F5F2] py-14 lg:py-16 scroll-mt-16"
        >
          <div className="max-w-[1280px] mx-auto px-6 space-y-12">
            {/* Unified Studio Suite Workflow Rack */}
            <div id="unified-suite" className="scroll-mt-24 border border-black/10 bg-white p-6 sm:p-8">
              <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-6 border-b border-black/10">
                <div>
                  <div className="flex items-center gap-2 text-xs font-mono text-[#D9480F] font-medium">
                    <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                    <span className="tabular-nums">
                      Unified Studio Suite · {coveredStageIds.size} of {SUITE_STAGES.length} DAW
                      stages covered
                    </span>
                  </div>
                  <h2 className="mt-2 text-2xl sm:text-3xl font-display font-semibold tracking-tight text-[#141416]">
                    Build Your Unified Studio Suite
                  </h2>
                  <p className="mt-1.5 text-sm text-[#52525B] max-w-2xl">
                    Combine individual AI plugins or bundles into one cohesive production chain, or
                    load a curated studio preset in a single click.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  {UNIFIED_SUITE_PRESETS.map((preset) => (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => addDealsToSuite(preset.dealIds)}
                      className="h-10 px-3.5 border border-black/15 bg-[#FAF9F6] hover:border-[#141416] hover:bg-white text-xs font-medium text-[#141416] transition-colors whitespace-nowrap shrink-0"
                      title={preset.description}
                    >
                      + {preset.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-6 grid grid-cols-1 md:grid-cols-5 gap-4">
                {SUITE_STAGES.map((stage) => {
                  const activeDealsForStage = shortlistedDeals.filter((d) =>
                    d.suiteStages.includes(stage.id)
                  );
                  const isCovered = activeDealsForStage.length > 0;
                  const recommendedDeal = UNISON_DEALS.find(
                    (d) => d.id === stage.recommendedDealId
                  );

                  return (
                    <div
                      key={stage.id}
                      className={`p-4 border flex flex-col justify-between gap-4 ${
                        isCovered
                          ? 'border-[#141416]/25 bg-[#FAF9F6]'
                          : 'border-black/10 bg-white'
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2 text-[11px] font-mono">
                          <span className="text-[#52525B] truncate">{stage.label}</span>
                          <span
                            className={
                              isCovered ? 'text-[#D9480F] font-semibold' : 'text-[#A1A1AA]'
                            }
                          >
                            {isCovered ? 'Active' : 'Open'}
                          </span>
                        </div>
                        <p className="mt-2 text-xs text-[#3F3F46] leading-relaxed">
                          {stage.description}
                        </p>
                      </div>

                      <div className="pt-3 border-t border-black/10">
                        {isCovered ? (
                          <div className="text-xs font-medium text-[#141416] truncate">
                            {activeDealsForStage.map((d) => d.name.replace('Unison ', '')).join(', ')}
                          </div>
                        ) : (
                          recommendedDeal && (
                            <button
                              type="button"
                              onClick={() => toggleShortlist(recommendedDeal.id)}
                              className="w-full h-9 px-3 bg-[#141416] text-white text-xs font-medium hover:bg-[#27272A] transition-colors whitespace-nowrap truncate"
                            >
                              + Add {recommendedDeal.name.replace('Unison ', '').replace(' Plugin', '')}
                            </button>
                          )
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
              <div>
                <h2 className="text-2xl sm:text-3xl font-display font-semibold tracking-tight text-[#141416]">
                  Individual Picks vs. Complete Bundle Coverage
                </h2>
                <p className="mt-2 text-sm text-[#52525B] max-w-2xl">
                  Before finalizing your Unified Studio Suite, check how the Ultimate MIDI Bundle
                  and Complete Bundle overlap with individual packs and plugins.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setDrawerOpen(true)}
                className="h-10 px-5 bg-[#141416] text-white text-xs sm:text-sm font-medium hover:bg-[#27272A] transition-colors whitespace-nowrap shrink-0 w-fit tabular-nums"
              >
                Open Unified Suite ({shortlistIds.length})
              </button>
            </div>

            <div className="overflow-x-auto border border-black/10 bg-white">
              <table className="w-full text-left border-collapse min-w-[720px]">
                <thead>
                  <tr className="border-b border-black/10 bg-[#FAF9F6] text-xs font-medium text-[#52525B]">
                    <th className="py-4 px-5 font-medium">Studio Asset Category</th>
                    <th className="py-4 px-5 font-medium">Individual Cyber Monday Deals</th>
                    <th className="py-4 px-5 font-medium tabular-nums">
                      Ultimate MIDI Bundle (83% Off)
                    </th>
                    <th className="py-4 px-5 font-medium tabular-nums text-[#D9480F]">
                      Complete Bundle (89% Off)
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-black/10 text-sm text-[#27272A]">
                  {COVERAGE_ROWS.map((row) => (
                    <tr key={row.item} className="hover:bg-[#FAF9F6] transition-colors">
                      <td className="py-4 px-5 font-medium text-[#141416] max-w-xs">{row.item}</td>
                      <td className="py-4 px-5 text-[#52525B] tabular-nums">{row.individual}</td>
                      <td className="py-4 px-5 text-[#52525B] tabular-nums">{row.ultimateMidi}</td>
                      <td className="py-4 px-5 font-medium text-[#141416] tabular-nums">
                        {row.completeBundle}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Guarantee & Sep's Note */}
            <div className="border border-black/10 bg-white p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="flex items-start gap-4 max-w-2xl">
                <div className="h-11 w-11 border border-black/10 bg-[#FAF9F6] flex items-center justify-center shrink-0">
                  <ShieldCheck className="h-5 w-5 text-[#D9480F]" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="text-lg font-display font-semibold text-[#141416]">
                    60-Day No-Questions-Asked 100% Money-Back Guarantee
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#3F3F46]">
                    All 10 Cyber Monday deals are backed by Unison’s industry-leading 60-day
                    guarantee. Try your chosen plugins, MIDI libraries, sample packs, or courses in
                    your DAW with zero risk.
                  </p>
                  <p className="mt-2 text-xs text-[#52525B]">
                    “Take your picks and enjoy the discounts while you still can. Happy producing.”
                    — Sep / Unison
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setDrawerOpen(true)}
                className="h-11 px-6 bg-[#D9480F] text-white text-sm font-medium hover:bg-[#B83B0B] transition-colors whitespace-nowrap shrink-0"
              >
                Open Unified Suite Summary
              </button>
            </div>
          </div>
        </section>
      </main>

      {/* Clean Footer */}
      <footer className="border-t border-black/10 bg-white py-8">
        <div className="max-w-[1280px] mx-auto px-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#52525B]">
          <div>Unison Studio Cyber Monday Guide · Prepared for Timothy</div>
          <div className="flex items-center gap-6">
            <a href="#catalog" className="hover:text-[#141416] transition-colors">
              All 10 Deals
            </a>
            <a href="#unified-suite" className="hover:text-[#141416] transition-colors">
              Unified Suite
            </a>
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="hover:text-[#141416] transition-colors tabular-nums"
            >
              Unified Suite ({shortlistIds.length})
            </button>
          </div>
        </div>
      </footer>

      <DealModal
        deal={activeDeal}
        isShortlisted={activeDeal ? shortlistIds.includes(activeDeal.id) : false}
        onToggleShortlist={toggleShortlist}
        onClose={() => setActiveDeal(null)}
        onJumpToDeal={(id) => {
          const found = UNISON_DEALS.find((d) => d.id === id) ?? null;
          setActiveDeal(found);
        }}
      />

      <ShortlistDrawer
        isOpen={drawerOpen}
        deals={shortlistedDeals}
        onClose={() => setDrawerOpen(false)}
        onRemove={(id) => setShortlistIds((prev) => prev.filter((x) => x !== id))}
        onApplyPreset={(dealIds) => addDealsToSuite(dealIds)}
        onClearAll={() => setShortlistIds([])}
        onInspectDeal={(deal) => setActiveDeal(deal)}
      />
    </div>
  );
}
