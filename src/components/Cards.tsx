import { Link } from "react-router-dom";
import { ArrowRight, Tag, CalendarDays } from "lucide-react";
import type { Destination } from "../data/destinations";
import type { Offer } from "../data/content";

/** Modern rounded image tile with glass pills — used for destinations. */
export function DestinationCard({
  dest,
  tall = false,
  wide = false,
}: {
  dest: Destination;
  tall?: boolean;
  wide?: boolean;
}) {
  return (
    <Link
      to={`/destinations/${dest.slug}`}
      className={`card-hover group relative block overflow-hidden rounded-3xl shadow-card hover:shadow-lift transition-all duration-300 ${
        tall ? "h-full min-h-[360px]" : wide ? "aspect-[16/10] md:aspect-[16/9]" : "aspect-[4/4.6]"
      }`}
    >
      <img src={dest.cover} alt={dest.name} loading="lazy" className="card-img absolute inset-0" />
      <div className="absolute inset-0 veil-bottom" />

      <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
        <span className="rounded-full bg-white/90 backdrop-blur-md text-ink text-[11px] font-semibold px-3 py-1 shadow-sm">
          {dest.region}
        </span>
        <span className="rounded-full bg-slate-900/70 backdrop-blur-md text-white text-[11px] font-medium px-3 py-1 border border-white/20">
          {dest.tourCount} {dest.tourCount === 1 ? "route" : "routes"}
        </span>
      </div>

      <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
        <h3 className="font-display font-bold text-[24px] sm:text-[28px] text-white leading-tight">
          {dest.name}
        </h3>
        <p className="mt-1.5 text-[13.5px] text-slate-200 leading-relaxed line-clamp-2">
          {dest.tagline}
        </p>

        <span className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-white/15 backdrop-blur-md border border-white/25 px-3.5 py-1.5 text-[12px] font-semibold text-white group-hover:bg-white group-hover:text-ink transition-colors">
          Explore
          <ArrowRight size={13} className="transition-transform duration-300 group-hover:translate-x-0.5" />
        </span>
      </div>
    </Link>
  );
}

/** Modern Offer Card */
export function OfferCard({ offer }: { offer: Offer }) {
  return (
    <article className="card-hover group bg-white border border-slate-200/80 rounded-2xl overflow-hidden flex flex-col h-full shadow-card hover:shadow-lift hover:-translate-y-1 transition-all duration-300">
      <div className="p-2.5 pb-0">
        <div className="relative aspect-[16/10] rounded-xl overflow-hidden bg-slate-100">
          <img src={offer.image} alt={offer.title} loading="lazy" className="card-img" />
          {offer.badge && (
            <span className="absolute top-3 left-3 bg-gradient-to-r from-azure-700 to-azure-500 text-white text-[11px] font-semibold px-3 py-1 rounded-full shadow-sm">
              {offer.badge}
            </span>
          )}
        </div>
      </div>

      <div className="p-5 flex flex-col flex-1">
        <h3 className="font-display font-bold text-[20px] leading-snug text-ink">{offer.title}</h3>

        <p className="mt-2.5 text-[14px] leading-relaxed text-ink-muted">{offer.description}</p>

        <div className="mt-auto pt-4">
          <div className="bg-mist-100 rounded-xl p-3.5 space-y-2 border border-slate-200/60">
            <p className="flex items-start gap-2.5 text-[13px] text-ink-muted">
              <CalendarDays size={15} className="text-azure-600 shrink-0 mt-0.5" />
              {offer.validity}
            </p>
            <p className="flex items-start gap-2.5 text-[13px] text-azure-700 font-semibold">
              <Tag size={15} className="text-gold-600 shrink-0 mt-0.5" />
              {offer.price}
            </p>
          </div>

          <Link to={`/booking?offer=${encodeURIComponent(offer.title)}`} className="btn-outline w-full mt-4 !py-2.5">
            Claim Offer <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    </article>
  );
}
