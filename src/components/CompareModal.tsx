import { useEffect } from "react";
import { Link } from "react-router-dom";
import { X, Star, Clock, Calendar, Check, ArrowRight, Scale, Trash2 } from "lucide-react";
import { useTrips } from "../context/tripContextCore";
import { packages, type TourPackage } from "../data/packages";

export default function CompareModal() {
  const { compareSlugs, compareOpen, setCompareOpen, toggleCompare, clearCompare } = useTrips();

  const items: TourPackage[] = compareSlugs
    .map((slug) => packages.find((p) => p.slug === slug))
    .filter((p): p is TourPackage => Boolean(p));

  useEffect(() => {
    if (!compareOpen) return;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setCompareOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [compareOpen, setCompareOpen]);

  if (!compareOpen || items.length === 0) return null;

  const lowestPrice = Math.min(...items.map((p) => p.price));

  return (
    <div
      className="fixed inset-0 z-[70] bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto animate-fadeIn"
      role="dialog"
      aria-modal="true"
      aria-label="Compare tour packages"
      onClick={() => setCompareOpen(false)}
    >
      <div
        className="w-full max-w-5xl bg-mist-100 border border-slate-200 rounded-3xl shadow-lift overflow-hidden max-h-[90vh] flex flex-col animate-scaleIn"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-4 bg-white border-b border-slate-200 flex items-center justify-between gap-4 shrink-0">
          <div className="flex items-center gap-3">
            <span className="w-9 h-9 rounded-full bg-azure-50 text-azure-600 flex items-center justify-center">
              <Scale size={18} />
            </span>
            <div>
              <h2 className="font-display font-bold text-[20px] text-ink leading-none">
                Side-by-side comparison
              </h2>
              <p className="text-[12.5px] text-ink-light mt-1">
                Comparing {items.length} of up to 3 journeys
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={clearCompare}
              className="text-[12.5px] font-medium text-ink-muted hover:text-ink flex items-center gap-1.5 px-3 py-1.5 rounded-full hover:bg-slate-100"
            >
              <Trash2 size={14} /> Clear
            </button>
            <button
              type="button"
              onClick={() => setCompareOpen(false)}
              aria-label="Close comparison"
              className="w-9 h-9 rounded-full border border-slate-200 flex items-center justify-center text-ink hover:bg-slate-100 transition-colors"
            >
              <X size={16} />
            </button>
          </div>
        </div>

        <div className="overflow-auto p-6">
          <div
            className="grid gap-5 min-w-[640px]"
            style={{ gridTemplateColumns: `repeat(${items.length}, minmax(0, 1fr))` }}
          >
            {items.map((pkg) => {
              const isBestValue = items.length > 1 && pkg.price === lowestPrice;
              return (
                <div
                  key={pkg.slug}
                  className="bg-white border border-slate-200 rounded-2xl overflow-hidden flex flex-col shadow-card"
                >
                  <div className="p-2.5 pb-0">
                    <div className="relative aspect-[16/10] rounded-xl overflow-hidden">
                      <img src={pkg.cover} alt={pkg.name} className="w-full h-full object-cover" />
                      <div className="absolute inset-0 veil-bottom opacity-70" />
                      <button
                        type="button"
                        onClick={() => toggleCompare(pkg.slug, pkg.name)}
                        aria-label={`Remove ${pkg.name} from comparison`}
                        className="absolute top-2.5 right-2.5 w-7 h-7 bg-white/90 text-ink rounded-full flex items-center justify-center hover:bg-white"
                      >
                        <X size={14} />
                      </button>
                      {isBestValue && (
                        <span className="absolute top-2.5 left-2.5 bg-gold-500 text-slate-950 text-[10.5px] font-bold px-2.5 py-0.5 rounded-full">
                          Best value
                        </span>
                      )}
                      <span className="absolute bottom-2.5 left-3 text-[11px] font-medium text-white">
                        {pkg.category}
                      </span>
                    </div>
                  </div>

                  <div className="p-5 flex-1 flex flex-col space-y-4">
                    <div>
                      <h3 className="font-display font-bold text-[19px] text-ink leading-snug">
                        {pkg.name}
                      </h3>
                      <p className="text-[12.5px] text-ink-light mt-0.5">{pkg.location}</p>
                    </div>

                    <div className="pt-3 border-t border-slate-100 flex items-baseline justify-between">
                      <div>
                        <span className="text-[11px] text-ink-light block">Per person</span>
                        <span className="font-display font-bold text-[24px] text-ink leading-none">
                          ₹{pkg.price.toLocaleString("en-IN")}
                        </span>
                      </div>
                      <span className="flex items-center gap-1 text-[13px] font-semibold text-ink">
                        <Star size={13} className="fill-amber-400 text-amber-400" />
                        {pkg.rating} <span className="text-ink-light font-normal">({pkg.reviews})</span>
                      </span>
                    </div>

                    <dl className="space-y-3 pt-3 border-t border-slate-100 text-[13.5px]">
                      <div className="flex items-start gap-2.5">
                        <Clock size={15} className="text-azure-600 shrink-0 mt-0.5" />
                        <div>
                          <dt className="text-[11px] font-medium text-ink-light">Duration</dt>
                          <dd className="text-ink font-medium">{pkg.duration}</dd>
                        </div>
                      </div>
                      <div className="flex items-start gap-2.5">
                        <Calendar size={15} className="text-gold-600 shrink-0 mt-0.5" />
                        <div>
                          <dt className="text-[11px] font-medium text-ink-light">Best time</dt>
                          <dd className="text-ink-muted leading-snug">{pkg.bestTime}</dd>
                        </div>
                      </div>
                    </dl>

                    <div className="pt-3 border-t border-slate-100">
                      <p className="text-[11px] font-semibold uppercase tracking-[0.06em] text-ink-light mb-2">
                        Key highlights
                      </p>
                      <ul className="space-y-2">
                        {pkg.highlights.slice(0, 3).map((h) => (
                          <li key={h} className="flex gap-2 text-[13px] text-ink-muted leading-snug">
                            <Check size={14} className="text-azure-600 shrink-0 mt-0.5" />
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-auto pt-3 flex flex-col gap-2">
                      <Link
                        to={`/booking?package=${encodeURIComponent(pkg.name)}`}
                        onClick={() => setCompareOpen(false)}
                        className="btn-primary !py-2.5 w-full"
                      >
                        Enquire <ArrowRight size={13} />
                      </Link>
                      <Link
                        to={`/packages/${pkg.slug}`}
                        onClick={() => setCompareOpen(false)}
                        className="btn-outline !py-2.5 w-full"
                      >
                        Full Itinerary
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
