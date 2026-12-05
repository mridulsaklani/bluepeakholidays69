import { useEffect } from "react";
import { Link } from "react-router-dom";
import { X, Heart, Trash2, ArrowRight, MessageCircle, Scale, Clock, MapPin } from "lucide-react";
import { useTrips } from "../context/tripContextCore";
import { packages, type TourPackage } from "../data/packages";
import { whatsappHref } from "../lib/siteConfig";

export default function ShortlistDrawer() {
  const {
    savedSlugs,
    savedOpen,
    setSavedOpen,
    toggleSave,
    clearSaved,
    isCompared,
    toggleCompare,
    setCompareOpen,
  } = useTrips();

  const items: TourPackage[] = savedSlugs
    .map((slug) => packages.find((p) => p.slug === slug))
    .filter((p): p is TourPackage => Boolean(p));

  useEffect(() => {
    if (!savedOpen) return;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSavedOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [savedOpen, setSavedOpen]);

  if (!savedOpen) return null;

  const waText =
    items.length > 0
      ? `Hi! I've shortlisted these Blue Peak Holidays trips and would love some help choosing:\n${items
          .map((p) => `• ${p.name} (${p.duration})`)
          .join("\n")}`
      : "Hi! I'd like help planning a trip.";

  return (
    <div
      className="fixed inset-0 z-[70] animate-fadeIn"
      role="dialog"
      aria-modal="true"
      aria-label="Saved journeys"
    >
      <div className="absolute inset-0 bg-slate-950/55 backdrop-blur-xs" onClick={() => setSavedOpen(false)} />

      <aside className="absolute right-0 top-0 h-full w-full max-w-md bg-mist-100 border-l border-slate-200 shadow-lift flex flex-col">
        <div className="px-6 py-5 border-b border-slate-200 flex items-center justify-between bg-white">
          <div className="flex items-center gap-3">
            <span className="w-9 h-9 rounded-full bg-azure-50 text-azure-600 flex items-center justify-center">
              <Heart size={18} className="fill-azure-500" />
            </span>
            <div>
              <h2 className="font-display font-bold text-[20px] text-ink leading-none">
                Saved journeys
              </h2>
              <p className="text-[12.5px] text-ink-light mt-1">
                {items.length} {items.length === 1 ? "route" : "routes"} shortlisted
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setSavedOpen(false)}
            aria-label="Close saved journeys"
            className="w-9 h-9 rounded-full flex items-center justify-center border border-slate-200 text-ink hover:bg-slate-100"
          >
            <X size={16} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5 space-y-3.5">
          {items.length === 0 ? (
            <div className="py-16 text-center px-4">
              <div className="w-14 h-14 mx-auto rounded-full border border-azure-200 bg-azure-50 flex items-center justify-center text-azure-600">
                <Heart size={22} strokeWidth={1.6} />
              </div>
              <p className="mt-5 font-display font-bold text-[22px] text-ink">No journeys saved yet</p>
              <p className="mt-2 text-[14px] text-ink-muted leading-relaxed">
                Tap the heart icon on any tour package to build your shortlist and compare options side by side.
              </p>
              <Link
                to="/packages"
                onClick={() => setSavedOpen(false)}
                className="btn-primary mt-7"
              >
                Browse Packages <ArrowRight size={14} />
              </Link>
            </div>
          ) : (
            items.map((pkg) => {
              const compared = isCompared(pkg.slug);
              return (
                <div
                  key={pkg.slug}
                  className="bg-white border border-slate-200/80 rounded-2xl p-3.5 flex gap-3.5 items-start shadow-card"
                >
                  <Link
                    to={`/packages/${pkg.slug}`}
                    onClick={() => setSavedOpen(false)}
                    className="w-20 h-20 rounded-xl overflow-hidden shrink-0 bg-slate-100"
                  >
                    <img src={pkg.cover} alt={pkg.name} className="w-full h-full object-cover" />
                  </Link>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-2">
                      <Link
                        to={`/packages/${pkg.slug}`}
                        onClick={() => setSavedOpen(false)}
                        className="font-display font-bold text-[16px] text-ink hover:text-azure-600 leading-tight"
                      >
                        {pkg.name}
                      </Link>
                      <button
                        type="button"
                        onClick={() => toggleSave(pkg.slug, pkg.name)}
                        aria-label={`Remove ${pkg.name} from saved`}
                        className="text-ink-light hover:text-ink p-1 shrink-0"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>

                    <p className="flex items-center gap-1.5 text-[12px] text-ink-light mt-1">
                      <MapPin size={11} className="text-azure-600 shrink-0" />
                      <span className="truncate">{pkg.location}</span>
                    </p>

                    <div className="mt-2.5 flex items-center justify-between gap-2">
                      <span className="text-[12px] text-ink-muted flex items-center gap-1">
                        <Clock size={11} className="text-azure-600" /> {pkg.duration}
                      </span>
                      <span className="font-display font-bold text-[17px] text-ink leading-none">
                        ₹{pkg.price.toLocaleString("en-IN")}
                      </span>
                    </div>

                    <div className="mt-3 pt-2.5 border-t border-slate-100 flex items-center justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => toggleCompare(pkg.slug, pkg.name)}
                        className={`text-[12px] font-semibold flex items-center gap-1.5 transition-colors ${
                          compared ? "text-azure-600" : "text-ink-muted hover:text-ink"
                        }`}
                      >
                        <Scale size={12} /> {compared ? "In compare" : "Compare"}
                      </button>
                      <Link
                        to={`/booking?package=${encodeURIComponent(pkg.name)}`}
                        onClick={() => setSavedOpen(false)}
                        className="text-[12px] text-azure-600 font-semibold hover:text-azure-700"
                      >
                        Enquire →
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {items.length > 0 && (
          <div className="p-5 border-t border-slate-200 bg-white space-y-2.5">
            {items.length >= 2 && (
              <button
                type="button"
                onClick={() => {
                  items.slice(0, 3).forEach((p) => {
                    if (!isCompared(p.slug)) toggleCompare(p.slug, p.name);
                  });
                  setSavedOpen(false);
                  setCompareOpen(true);
                }}
                className="btn-outline !py-2.5 w-full"
              >
                <Scale size={14} /> Compare Shortlisted ({Math.min(items.length, 3)})
              </button>
            )}
            <a
              href={whatsappHref(waText)}
              target="_blank"
              rel="noreferrer"
              className="btn-primary !py-3 w-full"
            >
              <MessageCircle size={15} /> Send Shortlist on WhatsApp
            </a>
            <button
              type="button"
              onClick={clearSaved}
              className="w-full text-center text-[12px] font-medium text-ink-light hover:text-ink pt-1"
            >
              Clear shortlist
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
