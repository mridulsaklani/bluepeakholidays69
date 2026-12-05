import { Link } from "react-router-dom";
import { Star, Clock, MapPin, ArrowRight, Heart, Scale, Calendar } from "lucide-react";
import type { TourPackage } from "../data/packages";
import { useTrips } from "../context/tripContextCore";

export default function PackageCard({ pkg }: { pkg: TourPackage }) {
  const { isSaved, toggleSave, isCompared, toggleCompare } = useTrips();
  const saved = isSaved(pkg.slug);
  const compared = isCompared(pkg.slug);

  return (
    <article className="card-hover group bg-white border border-slate-200/80 rounded-2xl overflow-hidden flex flex-col shadow-card transition-all duration-300 hover:shadow-lift hover:-translate-y-1 hover:border-azure-200">
      {/* Framed rounded photo */}
      <div className="p-2.5 pb-0">
        <div className="relative aspect-[4/3] rounded-xl overflow-hidden bg-slate-100">
          <Link to={`/packages/${pkg.slug}`} className="block w-full h-full">
            <img src={pkg.cover} alt={pkg.name} loading="lazy" className="card-img" />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent" />
          </Link>

          <span className="absolute top-3 left-3 bg-white/95 backdrop-blur-md text-azure-700 text-[11px] font-semibold px-3 py-1 rounded-full shadow-sm pointer-events-none">
            {pkg.category}
          </span>

          {/* Shortlist & Compare Actions */}
          <div className="absolute top-3 right-3 flex items-center gap-1.5 z-10">
            <button
              type="button"
              onClick={() => toggleCompare(pkg.slug, pkg.name)}
              aria-label={compared ? `Remove ${pkg.name} from compare` : `Compare ${pkg.name}`}
              aria-pressed={compared}
              title={compared ? "Added to compare" : "Compare journey"}
              className={`w-8 h-8 rounded-full flex items-center justify-center backdrop-blur-md border transition-colors ${
                compared
                  ? "bg-azure-600 border-azure-600 text-white"
                  : "bg-white/90 border-white/60 text-ink hover:bg-white"
              }`}
            >
              <Scale size={14} />
            </button>
            <button
              type="button"
              onClick={() => toggleSave(pkg.slug, pkg.name)}
              aria-label={saved ? `Remove ${pkg.name} from saved` : `Save ${pkg.name}`}
              aria-pressed={saved}
              title={saved ? "Saved to shortlist" : "Save to shortlist"}
              className={`w-8 h-8 rounded-full flex items-center justify-center backdrop-blur-md border transition-colors ${
                saved
                  ? "bg-white border-white text-azure-600"
                  : "bg-white/90 border-white/60 text-ink hover:bg-white"
              }`}
            >
              <Heart size={14} className={saved ? "fill-azure-500 text-azure-500" : ""} />
            </button>
          </div>

          <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2 pointer-events-none">
            <span className="inline-flex items-center gap-1.5 text-[12px] font-medium text-white truncate">
              <MapPin size={13} className="text-azure-300 shrink-0" />
              <span className="truncate">{pkg.location}</span>
            </span>
            <span className="inline-flex items-center gap-1 bg-white/95 backdrop-blur-md text-ink text-[11.5px] font-semibold px-2.5 py-0.5 rounded-full shrink-0">
              <Star size={11} className="fill-amber-400 text-amber-400" />
              {pkg.rating}
              <span className="text-ink-light font-normal">({pkg.reviews})</span>
            </span>
          </div>
        </div>
      </div>

      <div className="p-5 flex flex-col flex-1">
        <div className="flex flex-wrap gap-1.5 mb-2">
          {pkg.tags.slice(0, 2).map((tag) => (
            <span
              key={tag}
              className="text-[11px] font-medium bg-slate-100 text-ink-muted px-2.5 py-0.5 rounded-full"
            >
              {tag}
            </span>
          ))}
        </div>

        <h3 className="font-display font-bold text-[19px] leading-snug text-ink">
          <Link to={`/packages/${pkg.slug}`} className="hover:text-azure-600 transition-colors">
            {pkg.name}
          </Link>
        </h3>

        <p className="mt-2 text-[14px] leading-relaxed text-ink-muted line-clamp-2">
          {pkg.summary}
        </p>

        <div className="mt-3.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-[12px] text-ink-light">
          <span className="inline-flex items-center gap-1.5 font-medium text-ink-muted">
            <Clock size={13} className="text-azure-600" />
            {pkg.duration}
          </span>
          <span className="inline-flex items-center gap-1.5 truncate">
            <Calendar size={12} className="text-gold-600 shrink-0" />
            <span className="truncate">{pkg.bestTime}</span>
          </span>
        </div>

        <div className="mt-auto pt-4 mt-4 border-t border-slate-100 flex items-center justify-between gap-4">
          <div>
            <span className="block text-[11px] text-ink-light">Starting from</span>
            <span className="font-display font-bold text-[22px] text-ink leading-tight">
              ₹{pkg.price.toLocaleString("en-IN")}
              <span className="text-[12px] font-normal text-ink-light"> / pp</span>
            </span>
          </div>

          <Link
            to={`/packages/${pkg.slug}`}
            className="inline-flex items-center gap-1.5 rounded-full bg-azure-50 text-azure-700 hover:bg-azure-600 hover:text-white px-4 py-2 text-[13px] font-semibold transition-colors"
          >
            View Trip <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    </article>
  );
}
