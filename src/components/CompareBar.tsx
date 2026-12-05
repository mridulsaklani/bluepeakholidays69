import { Scale, X, ArrowRight } from "lucide-react";
import { useTrips } from "../context/tripContextCore";
import { packages, type TourPackage } from "../data/packages";

export default function CompareBar() {
  const { compareSlugs, toggleCompare, clearCompare, setCompareOpen } = useTrips();

  if (compareSlugs.length === 0) return null;

  const items: TourPackage[] = compareSlugs
    .map((slug) => packages.find((p) => p.slug === slug))
    .filter((p): p is TourPackage => Boolean(p));

  return (
    <div className="fixed bottom-16 lg:bottom-6 left-4 right-4 lg:left-1/2 lg:-translate-x-1/2 lg:right-auto lg:max-w-4xl z-40 animate-fadeUp">
      <div className="bg-slate-900/95 backdrop-blur-xl text-white border border-slate-700 rounded-2xl lg:rounded-full shadow-lift px-4 py-2.5 flex flex-wrap lg:flex-nowrap items-center justify-between gap-4">
        <div className="flex items-center gap-3 min-w-0">
          <Scale size={16} className="text-azure-400 shrink-0 ml-1" />
          <div className="flex items-center gap-2 overflow-x-auto no-bar">
            {items.map((p) => (
              <span
                key={p.slug}
                className="inline-flex items-center gap-2 bg-slate-800 border border-slate-700 pl-1.5 pr-2.5 py-1 rounded-full text-[12px] font-medium shrink-0"
              >
                <img src={p.cover} alt="" className="w-6 h-6 rounded-full object-cover" />
                <span className="max-w-[120px] truncate">{p.name}</span>
                <button
                  type="button"
                  onClick={() => toggleCompare(p.slug, p.name)}
                  aria-label={`Remove ${p.name}`}
                  className="text-slate-400 hover:text-white"
                >
                  <X size={12} />
                </button>
              </span>
            ))}
            {items.length < 2 && (
              <span className="text-[12px] text-slate-400 hidden sm:inline">
                Pick 1 more to compare
              </span>
            )}
          </div>
        </div>

        <div className="flex items-center gap-2.5 ml-auto">
          <button
            type="button"
            onClick={clearCompare}
            className="text-[12px] font-medium text-slate-400 hover:text-white px-2 py-1"
          >
            Clear
          </button>
          <button
            type="button"
            disabled={items.length < 2}
            onClick={() => setCompareOpen(true)}
            className="bg-gradient-to-r from-azure-700 to-azure-500 text-white px-4 py-2 rounded-full text-[12.5px] font-semibold inline-flex items-center gap-1.5 hover:from-azure-800 hover:to-azure-600 transition-colors disabled:opacity-45 disabled:cursor-not-allowed"
          >
            Compare ({items.length}) <ArrowRight size={13} />
          </button>
        </div>
      </div>
    </div>
  );
}
