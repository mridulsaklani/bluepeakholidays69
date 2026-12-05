import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { SlidersHorizontal, Search, X, RotateCcw, Heart, Scale } from "lucide-react";
import PageHero from "../components/PageHero";
import PackageCard from "../components/PackageCard";
import { packages, categories, type Category } from "../data/packages";
import { travelAssets } from "../lib/img";
import { useTrips } from "../context/tripContextCore";

type Sort = "featured" | "price-low" | "price-high" | "duration" | "rating";
type DurationFilter = "all" | "short" | "long";
type BudgetFilter = "all" | "under-30" | "30-50" | "over-50";

const sortOptions: { value: Sort; label: string }[] = [
  { value: "featured", label: "Featured" },
  { value: "price-low", label: "Price: low to high" },
  { value: "price-high", label: "Price: high to low" },
  { value: "duration", label: "Duration: longest" },
  { value: "rating", label: "Highest rated" },
];

const durationOptions: { value: DurationFilter; label: string }[] = [
  { value: "all", label: "Any length" },
  { value: "short", label: "4–6 Days" },
  { value: "long", label: "7–9 Days" },
];

const budgetOptions: { value: BudgetFilter; label: string }[] = [
  { value: "all", label: "Any budget" },
  { value: "under-30", label: "Under ₹30k" },
  { value: "30-50", label: "₹30k – ₹50k" },
  { value: "over-50", label: "₹50k+" },
];

export default function Packages() {
  const [searchParams, setSearchParams] = useSearchParams();
  const { savedSlugs, setSavedOpen, compareSlugs, setCompareOpen } = useTrips();

  const rawCategory = searchParams.get("category");
  const active: Category | "All" =
    rawCategory && categories.includes(rawCategory as Category)
      ? (rawCategory as Category)
      : "All";

  const initialDuration = (searchParams.get("duration") as DurationFilter) || "all";
  const [query, setQuery] = useState(searchParams.get("q") || "");
  const [duration, setDuration] = useState<DurationFilter>(
    ["all", "short", "long"].includes(initialDuration) ? initialDuration : "all"
  );
  const [budget, setBudget] = useState<BudgetFilter>("all");
  const [sort, setSort] = useState<Sort>("featured");

  const setFilter = (cat: Category | "All") => {
    const next = new URLSearchParams(searchParams);
    if (cat === "All") next.delete("category");
    else next.set("category", cat);
    setSearchParams(next);
  };

  const resetAll = () => {
    setQuery("");
    setDuration("all");
    setBudget("all");
    setSort("featured");
    setSearchParams({});
  };

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = packages.filter((p) => {
      if (active !== "All" && p.category !== active) return false;
      if (duration === "short" && p.nights > 5) return false;
      if (duration === "long" && p.nights < 6) return false;
      if (budget === "under-30" && p.price >= 30000) return false;
      if (budget === "30-50" && (p.price < 30000 || p.price > 50000)) return false;
      if (budget === "over-50" && p.price <= 50000) return false;
      if (q) {
        const hay = `${p.name} ${p.location} ${p.category} ${p.summary} ${p.tags.join(" ")} ${p.highlights.join(" ")}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    const sorted = [...list];
    if (sort === "price-low") sorted.sort((a, b) => a.price - b.price);
    if (sort === "price-high") sorted.sort((a, b) => b.price - a.price);
    if (sort === "duration") sorted.sort((a, b) => b.nights - a.nights);
    if (sort === "rating") sorted.sort((a, b) => b.rating - a.rating);
    return sorted;
  }, [active, query, duration, budget, sort]);

  const hasActiveFilters =
    active !== "All" || query.trim().length > 0 || duration !== "all" || budget !== "all" || sort !== "featured";

  return (
    <>
      <PageHero
        image={travelAssets.himachalTwo}
        eyebrow="All departures"
        title="Tour packages"
        description="Filter by travel style, duration or budget. Every package here can also be run privately on your own dates."
        crumbs={[{ label: "Packages" }]}
      />

      <section className="py-12 sm:py-16 bg-white">
        <div className="container-page">
          {/* Category pill tabs with counts */}
          <div className="flex flex-wrap gap-2">
            {(["All", ...categories] as (Category | "All")[]).map((c) => {
              const count =
                c === "All" ? packages.length : packages.filter((p) => p.category === c).length;
              return (
                <button
                  key={c}
                  type="button"
                  onClick={() => setFilter(c)}
                  className={`text-[13px] font-medium px-4 py-2 rounded-full border transition-all flex items-center gap-1.5 ${
                    active === c
                      ? "bg-ink text-white border-ink shadow-sm"
                      : "bg-white text-ink-muted border-slate-200 hover:border-azure-400 hover:text-ink"
                  }`}
                >
                  <span>{c}</span>
                  <span className="text-[11px] opacity-70">({count})</span>
                </button>
              );
            })}
          </div>

          {/* Search + Filters + Sort toolbar */}
          <div className="mt-6 bg-mist-100 border border-slate-200/80 rounded-2xl p-4 sm:p-5 space-y-4">
            <div className="flex flex-col lg:flex-row gap-3.5 items-stretch lg:items-center justify-between">
              <div className="relative flex-1 max-w-md">
                <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-azure-600" />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search destination, trek, beach, houseboat..."
                  aria-label="Search packages"
                  className="w-full bg-white border border-slate-200 rounded-full pl-11 pr-9 py-2.5 text-[14px] text-ink placeholder:text-slate-400 focus:border-azure-500 outline-none"
                />
                {query && (
                  <button
                    type="button"
                    aria-label="Clear search"
                    onClick={() => setQuery("")}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-ink-light hover:text-ink p-1"
                  >
                    <X size={14} />
                  </button>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                {savedSlugs.length > 0 && (
                  <button
                    type="button"
                    onClick={() => setSavedOpen(true)}
                    className="text-[13px] font-semibold bg-white border border-slate-200 px-4 py-2 rounded-full text-ink hover:border-azure-400 inline-flex items-center gap-1.5"
                  >
                    <Heart size={14} className="fill-azure-500 text-azure-500" />
                    Saved ({savedSlugs.length})
                  </button>
                )}
                {compareSlugs.length >= 2 && (
                  <button
                    type="button"
                    onClick={() => setCompareOpen(true)}
                    className="text-[13px] font-semibold bg-azure-600 text-white px-4 py-2 rounded-full hover:bg-azure-700 inline-flex items-center gap-1.5"
                  >
                    <Scale size={14} />
                    Compare ({compareSlugs.length})
                  </button>
                )}

                <label className="flex items-center gap-2 shrink-0 bg-white border border-slate-200 rounded-full px-4 py-2">
                  <SlidersHorizontal size={14} className="text-azure-600" />
                  <span className="sr-only">Sort packages</span>
                  <select
                    value={sort}
                    onChange={(e) => setSort(e.target.value as Sort)}
                    className="text-[13.5px] font-medium bg-transparent text-ink outline-none cursor-pointer"
                  >
                    {sortOptions.map((o) => (
                      <option key={o.value} value={o.value}>
                        {o.label}
                      </option>
                    ))}
                  </select>
                </label>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-3 border-t border-slate-200/70">
              <div className="flex flex-wrap items-center gap-x-6 gap-y-2.5">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="text-[12px] font-semibold text-ink-light mr-1">
                    Duration:
                  </span>
                  {durationOptions.map((opt) => (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => setDuration(opt.value)}
                      className={`text-[12.5px] font-medium px-3 py-1 rounded-full border transition-colors ${
                        duration === opt.value
                          ? "bg-azure-700 text-white border-azure-700"
                          : "bg-white text-ink-muted border-slate-200 hover:border-azure-400"
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="text-[12px] font-semibold text-ink-light mr-1">
                    Budget:
                  </span>
                  {budgetOptions.map((opt) => (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => setBudget(opt.value)}
                      className={`text-[12.5px] font-medium px-3 py-1 rounded-full border transition-colors ${
                        budget === opt.value
                          ? "bg-azure-700 text-white border-azure-700"
                          : "bg-white text-ink-muted border-slate-200 hover:border-azure-400"
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={resetAll}
                  className="text-[12.5px] font-semibold text-azure-600 hover:text-azure-700 inline-flex items-center gap-1.5"
                >
                  <RotateCcw size={13} /> Reset filters
                </button>
              )}
            </div>
          </div>

          <p className="mt-6 text-[14px] text-ink-muted">
            Showing <span className="font-bold text-ink">{filtered.length}</span>{" "}
            {filtered.length === 1 ? "journey" : "journeys"}
            {active !== "All" && ` in ${active}`}
          </p>

          {filtered.length === 0 ? (
            <div className="mt-10 bg-mist-100 border border-slate-200 rounded-3xl py-16 px-6 text-center max-w-xl mx-auto">
              <p className="font-display font-bold text-[24px] text-ink">No journeys match these filters</p>
              <p className="mt-2 text-[14.5px] text-ink-muted">
                Try clearing a budget or duration filter, or let our team plan a custom route for your dates.
              </p>
              <button type="button" onClick={resetAll} className="btn-primary mt-7">
                <RotateCcw size={14} /> Show All Packages
              </button>
            </div>
          ) : (
            <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
              {filtered.map((pkg) => (
                <PackageCard key={pkg.slug} pkg={pkg} />
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
