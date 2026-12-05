import { useMemo, useState } from "react";
import { useParams, Link, Navigate } from "react-router-dom";
import {
  Star,
  Clock,
  MapPin,
  Calendar,
  Check,
  X as XIcon,
  ChevronDown,
  ChevronRight,
  ArrowRight,
  Users,
  Heart,
  Scale,
  Share2,
  Expand,
  Minus,
  Plus,
} from "lucide-react";
import { getPackageBySlug, relatedPackages } from "../data/packages";
import PackageCard from "../components/PackageCard";
import SectionHeading from "../components/SectionHeading";
import Lightbox from "../components/Lightbox";
import type { GalleryImage } from "../data/gallery";
import { whatsappHref } from "../lib/siteConfig";
import { useTrips } from "../context/tripContextCore";

export default function PackageDetail() {
  const { slug } = useParams();
  const pkg = slug ? getPackageBySlug(slug) : undefined;
  const [openDays, setOpenDays] = useState<number[]>([0]);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const [tripMode, setTripMode] = useState<"Private trip" | "Join a group departure">("Private trip");
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);

  const { isSaved, toggleSave, isCompared, toggleCompare, showToast } = useTrips();

  const galleryItems: GalleryImage[] = useMemo(() => {
    if (!pkg) return [];
    const srcs = [pkg.cover, ...pkg.gallery];
    return srcs.map((src, i) => ({
      id: i + 1,
      src,
      w: 1200,
      h: 800,
      category: "Mountains",
      caption: i === 0 ? `${pkg.name} — ${pkg.location}` : `${pkg.name} — View ${i}`,
    }));
  }, [pkg]);

  if (!pkg) return <Navigate to="/packages" replace />;

  const related = relatedPackages(pkg);
  const saved = isSaved(pkg.slug);
  const compared = isCompared(pkg.slug);
  const allExpanded = openDays.length === pkg.itinerary.length;

  const toggleDay = (idx: number) => {
    setOpenDays((prev) => (prev.includes(idx) ? prev.filter((i) => i !== idx) : [...prev, idx]));
  };

  const toggleAllDays = () => {
    setOpenDays(allExpanded ? [] : pkg.itinerary.map((_, i) => i));
  };

  const estimatedTotal = Math.round(adults * pkg.price + children * pkg.price * 0.7);

  const handleShare = async () => {
    const url = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({ title: pkg.name, text: pkg.summary, url });
        return;
      } catch {
        // Fall through to clipboard
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      showToast("Trip link copied to clipboard");
    } catch {
      showToast("Copy the URL from your address bar to share");
    }
  };

  const bookingQuery = new URLSearchParams({
    package: pkg.name,
    type: tripMode,
    adults: String(adults),
    children: String(children),
  }).toString();

  return (
    <>
      {/* MODERN SPLIT DETAIL HEADER */}
      <section className="bg-gradient-to-br from-azure-50/85 via-white to-gold-50/60 pt-28 pb-10 sm:pt-32 sm:pb-12 border-b border-slate-100">
        <div className="container-page">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-[12.5px] text-ink-light mb-5">
            <Link to="/" className="hover:text-azure-700 font-medium">Home</Link>
            <ChevronRight size={13} className="text-slate-400" />
            <Link to="/packages" className="hover:text-azure-700 font-medium">Packages</Link>
            <ChevronRight size={13} className="text-slate-400" />
            <Link to={`/packages?category=${encodeURIComponent(pkg.category)}`} className="text-ink font-semibold hover:text-azure-600">
              {pkg.category}
            </Link>
          </nav>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-3xl">
              <div className="flex flex-wrap gap-2 mb-3">
                {pkg.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-azure-50 border border-azure-200 px-3 py-1 text-[11.5px] font-semibold text-azure-700"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <h1 className="font-display font-extrabold text-[34px] sm:text-[48px] leading-[1.08] tracking-tight text-ink">
                {pkg.name}
              </h1>

              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 mt-4 text-[14px] text-ink-muted font-medium">
                <span className="flex items-center gap-1.5">
                  <MapPin size={15} className="text-azure-600" /> {pkg.location}
                </span>
                <span className="flex items-center gap-1.5">
                  <Clock size={15} className="text-gold-600" /> {pkg.duration}
                </span>
                <span className="flex items-center gap-1.5">
                  <Users size={15} className="text-azure-600" /> Max 12 travellers
                </span>
                <span className="flex items-center gap-1.5 text-ink">
                  <Star size={15} className="fill-amber-400 text-amber-400" /> {pkg.rating} ({pkg.reviews} reviews)
                </span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={() => setLightboxIdx(0)}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white border border-slate-200 text-ink text-[13px] font-semibold hover:border-azure-400 transition-colors shadow-sm"
              >
                <Expand size={14} className="text-azure-600" /> Photos ({galleryItems.length})
              </button>
              <button
                type="button"
                onClick={() => toggleSave(pkg.slug, pkg.name)}
                aria-pressed={saved}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-full border text-[13px] font-semibold transition-colors shadow-sm ${
                  saved
                    ? "bg-azure-50 border-azure-400 text-azure-700"
                    : "bg-white border-slate-200 text-ink hover:border-azure-400"
                }`}
              >
                <Heart size={14} className={saved ? "fill-azure-500 text-azure-500" : ""} />
                {saved ? "Saved" : "Save"}
              </button>
              <button
                type="button"
                onClick={() => toggleCompare(pkg.slug, pkg.name)}
                aria-pressed={compared}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-full border text-[13px] font-semibold transition-colors shadow-sm ${
                  compared
                    ? "bg-ink border-ink text-white"
                    : "bg-white border-slate-200 text-ink hover:border-azure-400"
                }`}
              >
                <Scale size={14} />
                {compared ? "Comparing" : "Compare"}
              </button>
              <button
                type="button"
                onClick={handleShare}
                aria-label="Share trip link"
                className="w-10 h-10 rounded-full bg-white border border-slate-200 text-ink flex items-center justify-center hover:border-azure-400 transition-colors shadow-sm"
              >
                <Share2 size={15} />
              </button>
            </div>
          </div>

          {/* Photo Collage Grid */}
          <div className="mt-8 grid md:grid-cols-4 gap-3">
            <button
              type="button"
              onClick={() => setLightboxIdx(0)}
              className="md:col-span-2 md:row-span-2 relative rounded-3xl overflow-hidden aspect-[16/10] md:aspect-auto md:h-full card-hover group text-left shadow-card"
            >
              <img src={pkg.cover} alt={pkg.name} className="card-img" />
              <span className="absolute bottom-4 right-4 rounded-full bg-white/90 backdrop-blur-md px-3.5 py-1.5 text-[12px] font-semibold text-ink opacity-90 group-hover:opacity-100 inline-flex items-center gap-1.5 shadow-sm">
                <Expand size={13} /> View gallery
              </span>
            </button>
            {pkg.gallery.map((g, i) => (
              <button
                key={g + i}
                type="button"
                onClick={() => setLightboxIdx(i + 1)}
                aria-label={`Open photo ${i + 1} of ${pkg.name}`}
                className={`relative rounded-2xl overflow-hidden aspect-[4/3] card-hover group ${
                  i === 2 ? "md:col-span-2 md:aspect-[16/7]" : ""
                }`}
              >
                <img src={g} alt={`${pkg.name} ${i + 1}`} loading="lazy" className="card-img" />
                <span className="absolute inset-0 bg-slate-950/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white">
                  <Expand size={18} />
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* QUICK ANCHOR NAV */}
      <div className="border-b border-slate-200/70 bg-white sticky top-[72px] lg:top-[78px] z-30">
        <div className="container-page flex items-center gap-2 overflow-x-auto no-bar py-3 text-[13px] font-semibold">
          <a href="#overview" className="px-3.5 py-1.5 rounded-full bg-mist-100 text-ink hover:bg-azure-50 hover:text-azure-700 whitespace-nowrap">Overview</a>
          <a href="#highlights" className="px-3.5 py-1.5 rounded-full text-ink-muted hover:bg-mist-100 hover:text-ink whitespace-nowrap">Highlights</a>
          <a href="#itinerary" className="px-3.5 py-1.5 rounded-full text-ink-muted hover:bg-mist-100 hover:text-ink whitespace-nowrap">
            Itinerary ({pkg.itinerary.length} Days)
          </a>
          <a href="#inclusions" className="px-3.5 py-1.5 rounded-full text-ink-muted hover:bg-mist-100 hover:text-ink whitespace-nowrap">Inclusions</a>
        </div>
      </div>

      {/* BODY */}
      <section className="py-12 sm:py-16 bg-white">
        <div className="container-page grid lg:grid-cols-[1fr_390px] gap-12 lg:gap-14 items-start">
          <div>
            {/* Overview */}
            <div id="overview" className="scroll-mt-36">
              <h2 className="font-display font-bold text-[24px] text-ink mb-3">About this journey</h2>
              <p className="text-[17px] leading-[1.7] text-ink-muted">
                {pkg.summary}
              </p>
            </div>

            {/* Highlights */}
            <div id="highlights" className="scroll-mt-36 mt-12">
              <h2 className="font-display font-bold text-[24px] text-ink mb-5">Trip highlights</h2>
              <ul className="grid sm:grid-cols-2 gap-3.5">
                {pkg.highlights.map((h) => (
                  <li key={h} className="flex gap-3 text-[14.5px] text-ink-muted leading-relaxed bg-mist-100 border border-slate-200/70 rounded-2xl p-4">
                    <span className="w-6 h-6 rounded-full bg-azure-100 text-azure-700 flex items-center justify-center shrink-0 mt-0.5">
                      <Check size={14} strokeWidth={2.5} />
                    </span>
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Itinerary with vertical timeline & expand-all */}
            <div id="itinerary" className="scroll-mt-36 mt-12">
              <div className="flex items-center justify-between gap-4 mb-5">
                <h2 className="font-display font-bold text-[24px] text-ink">Day-by-day itinerary</h2>
                <button
                  type="button"
                  onClick={toggleAllDays}
                  className="text-[13px] font-semibold text-azure-600 hover:text-azure-700 rounded-full bg-azure-50 px-3.5 py-1.5"
                >
                  {allExpanded ? "Collapse all" : "Expand all days"}
                </button>
              </div>

              <div className="space-y-3">
                {pkg.itinerary.map((day, i) => {
                  const isOpen = openDays.includes(i);
                  return (
                    <div
                      key={day.day}
                      className={`border rounded-2xl transition-colors overflow-hidden ${
                        isOpen ? "border-azure-300 bg-mist-100/70" : "border-slate-200 bg-white"
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => toggleDay(i)}
                        aria-expanded={isOpen}
                        className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left group"
                      >
                        <span className="flex items-center gap-3.5 min-w-0">
                          <span className="rounded-full bg-azure-50 border border-azure-200 text-azure-700 text-[12px] font-bold px-3 py-1 shrink-0">
                            {day.day}
                          </span>
                          <span className="text-[16px] font-semibold text-ink group-hover:text-azure-600 transition-colors">
                            {day.title}
                          </span>
                        </span>
                        <ChevronDown
                          size={18}
                          className={`text-ink-light shrink-0 transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}
                        />
                      </button>

                      <div className="accordion-grid" data-open={isOpen}>
                        <div className="accordion-inner">
                          <p className="px-5 pb-5 text-[14.5px] leading-[1.8] text-ink-muted">
                            {day.detail}
                          </p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Inclusions */}
            <div id="inclusions" className="scroll-mt-36 grid sm:grid-cols-2 gap-6 mt-12">
              <div className="bg-azure-50/60 border border-azure-200/70 rounded-2xl p-6">
                <h3 className="font-display font-bold text-[20px] text-azure-900 mb-4">What's included</h3>
                <ul className="space-y-3">
                  {pkg.inclusions.map((inc) => (
                    <li key={inc} className="flex gap-3 text-[14px] text-ink-muted">
                      <Check size={16} className="text-azure-600 shrink-0 mt-0.5" strokeWidth={2.5} /> {inc}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="bg-slate-50 border border-slate-200/80 rounded-2xl p-6">
                <h3 className="font-display font-bold text-[20px] text-ink mb-4">Not included</h3>
                <ul className="space-y-3">
                  {pkg.exclusions.map((exc) => (
                    <li key={exc} className="flex gap-3 text-[14px] text-ink-muted">
                      <XIcon size={16} className="text-slate-400 shrink-0 mt-0.5" /> {exc}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* INTERACTIVE STICKY BOOKING & COST ESTIMATOR CARD */}
          <aside className="lg:sticky lg:top-36 border border-slate-200 rounded-3xl bg-white overflow-hidden shadow-lift">
            <div className="bg-gradient-to-r from-azure-700 to-azure-600 text-white px-7 py-6">
              <p className="text-[12px] font-medium text-azure-200">Starting from</p>
              <div className="flex items-baseline gap-2 mt-1">
                <p className="font-display font-extrabold text-[36px] leading-none">
                  ₹{pkg.price.toLocaleString("en-IN")}
                </p>
                <p className="text-[13px] text-slate-200">per person, twin sharing</p>
              </div>
            </div>

            <div className="px-6 py-5 space-y-3.5 border-b border-slate-100 text-[13.5px] text-ink-muted">
              <p className="flex items-start gap-3">
                <Clock size={16} className="text-azure-600 shrink-0 mt-0.5" />
                <span className="font-medium text-ink">{pkg.duration}</span>
              </p>
              <p className="flex items-start gap-3">
                <Calendar size={16} className="text-azure-600 shrink-0 mt-0.5" />
                <span>
                  <span className="font-medium text-ink">Best season: </span>
                  {pkg.bestTime}
                </span>
              </p>
            </div>

            {/* Interactive Trip Estimator */}
            <div className="px-6 py-5 space-y-5 bg-mist-100/70">
              <div>
                <span className="field-label">Format</span>
                <div className="grid grid-cols-2 gap-2">
                  {(["Private trip", "Join a group departure"] as const).map((mode) => (
                    <button
                      key={mode}
                      type="button"
                      onClick={() => setTripMode(mode)}
                      className={`text-[12.5px] font-semibold px-3 py-2.5 rounded-xl border transition-all ${
                        tripMode === mode
                          ? "border-azure-500 bg-white text-azure-700 shadow-sm"
                          : "border-slate-200 bg-white/60 text-ink-muted hover:border-slate-300"
                      }`}
                    >
                      {mode === "Private trip" ? "Private trip" : "Small group"}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <Stepper label="Adults" value={adults} min={1} max={12} onChange={setAdults} />
                <Stepper label="Children (<12)" value={children} min={0} max={8} onChange={setChildren} />
              </div>

              <div className="pt-3 border-t border-slate-200 flex items-baseline justify-between">
                <div>
                  <span className="text-[11.5px] font-semibold text-ink-light block">
                    Indicative estimate
                  </span>
                  <span className="text-[12px] text-ink-muted">
                    {adults} adult{adults > 1 ? "s" : ""}
                    {children > 0 ? `, ${children} child${children > 1 ? "ren" : ""}` : ""}
                  </span>
                </div>
                <span className="font-display font-extrabold text-[26px] text-ink leading-none">
                  ₹{estimatedTotal.toLocaleString("en-IN")}
                </span>
              </div>
            </div>

            <div className="px-6 pb-6 pt-5 space-y-3 bg-white">
              <Link to={`/booking?${bookingQuery}`} className="btn-primary w-full">
                Enquire With This Plan <ArrowRight size={14} />
              </Link>
              <a
                href={whatsappHref(
                  `Hi! I'd like details on ${pkg.name} (${tripMode}, ${adults} adult(s)${
                    children > 0 ? `, ${children} child(ren)` : ""
                  }).`
                )}
                target="_blank"
                rel="noreferrer"
                className="btn-outline w-full"
              >
                Ask on WhatsApp
              </a>
              <p className="text-[12px] text-ink-light text-center leading-relaxed pt-1">
                No payment required to enquire. A planner calls you back with a written itinerary.
              </p>
            </div>
          </aside>
        </div>
      </section>

      {/* RELATED */}
      {related.length > 0 && (
        <section className="py-16 sm:py-20 bg-mist-100">
          <div className="container-page">
            <SectionHeading eyebrow="Keep looking" title="You might also like" />
            <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
              {related.map((p) => (
                <PackageCard key={p.slug} pkg={p} />
              ))}
            </div>
            <div className="mt-12 text-center">
              <Link to="/packages" className="btn-outline">
                All Packages <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </section>
      )}

      {lightboxIdx !== null && (
        <Lightbox
          images={galleryItems}
          index={lightboxIdx}
          onClose={() => setLightboxIdx(null)}
          onNavigate={setLightboxIdx}
        />
      )}
    </>
  );
}

function Stepper({
  label,
  value,
  min,
  max,
  onChange,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  onChange: (n: number) => void;
}) {
  return (
    <div className="bg-white border border-slate-200 rounded-xl px-3 py-2.5">
      <span className="block text-[11px] font-semibold text-ink-light mb-1.5">
        {label}
      </span>
      <div className="flex items-center justify-between">
        <button
          type="button"
          onClick={() => onChange(Math.max(min, value - 1))}
          disabled={value <= min}
          aria-label={`Decrease ${label}`}
          className="w-7 h-7 rounded-full border border-slate-200 flex items-center justify-center text-ink hover:bg-slate-50 disabled:opacity-35"
        >
          <Minus size={13} />
        </button>
        <span className="text-[15px] font-bold text-ink tabular-nums">{value}</span>
        <button
          type="button"
          onClick={() => onChange(Math.min(max, value + 1))}
          disabled={value >= max}
          aria-label={`Increase ${label}`}
          className="w-7 h-7 rounded-full border border-slate-200 flex items-center justify-center text-ink hover:bg-slate-50 disabled:opacity-35"
        >
          <Plus size={13} />
        </button>
      </div>
    </div>
  );
}
