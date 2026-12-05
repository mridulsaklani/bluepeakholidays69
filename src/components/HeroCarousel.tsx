import { useEffect, useState, useCallback, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Search,
  Compass,
  Clock,
  MapPin,
  ArrowRight,
  Star,
  ChevronLeft,
  ChevronRight,
  Sparkles,
} from "lucide-react";
import { categories } from "../data/packages";
import { avatar } from "../lib/img";

import himachal from "../assets/hero/himachal.jpg";
import himachalOne from "../assets/hero/himachal_one.jpg";
import himachalTwo from "../assets/hero/himachal_two.jpg";
import spiti from "../assets/travel/spiti.jpg";

const slides = [
  {
    image: spiti,
    badge: "Spiti & Kunzum Pass",
    eyebrow: "9 Days · Small Group",
    price: "₹46,900",
    title: "High passes, ancient monasteries & star-filled valleys",
    text: "Small-group road journeys across Spiti's cold desert, Chandratal Lake, and Kinnaur with acclimatisation built in.",
    cta: { label: "Explore Spiti Trip", to: "/packages/spiti-valley-offroad" },
  },
  {
    image: himachalOne,
    badge: "Solang & Manali",
    eyebrow: "6 Days · Adventure",
    price: "₹18,500",
    title: "Pine forests, river cafés & alpine trails",
    text: "Paragliding over Solang, rafting on the Beas, Atal Tunnel views, and relaxed evenings in Old Manali.",
    cta: { label: "Explore Manali Trip", to: "/packages/manali-adventure-trail" },
  },
  {
    image: himachal,
    badge: "Kullu & Himachal",
    eyebrow: "Curated Region",
    price: "From ₹18,500",
    title: "Lush meadows, orchards & mountain quiet",
    text: "From first-time mountain holidays to high-altitude circuits planned around the season that suits them.",
    cta: { label: "Explore Himachal", to: "/destinations/himachal-pradesh" },
  },
  {
    image: himachalTwo,
    badge: "Eastern & High Himalayas",
    eyebrow: "7 Days · Scenic",
    price: "₹34,500",
    title: "Trails paced so you actually remember them",
    text: "Fewer rushed stops, handpicked local hosts, and a dedicated planner reachable throughout your trip.",
    cta: { label: "View Himalayan Treks", to: "/packages?category=Himalayan+Treks" },
  },
];

const socialAvatars = [
  avatar(32, "women"),
  avatar(45, "men"),
  avatar(56, "women"),
  avatar(12, "men"),
];

export default function HeroCarousel() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [where, setWhere] = useState("");
  const [category, setCategory] = useState("All");
  const [duration, setDuration] = useState("all");
  const navigate = useNavigate();

  const next = useCallback(() => setIndex((i) => (i + 1) % slides.length), []);
  const prev = useCallback(() => setIndex((i) => (i - 1 + slides.length) % slides.length), []);

  useEffect(() => {
    if (paused) return;
    const id = setInterval(next, 6500);
    return () => clearInterval(id);
  }, [next, paused]);

  const handleFindTrips = (e: FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (where.trim()) params.set("q", where.trim());
    if (category !== "All") params.set("category", category);
    if (duration !== "all") params.set("duration", duration);
    const qs = params.toString();
    navigate(qs ? `/packages?${qs}` : "/packages");
  };

  const slide = slides[index];

  return (
    <section
      className="relative overflow-hidden bg-gradient-to-br from-azure-50 via-white to-gold-50/60 pt-24 sm:pt-28 pb-12 sm:pb-16 border-b border-slate-100"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      aria-label="Featured destinations and trip search"
    >
      {/* Soft ambient background glows */}
      <div aria-hidden="true" className="pointer-events-none absolute -top-24 -left-24 w-96 h-96 rounded-full bg-gold-200/35 blur-3xl" />
      <div aria-hidden="true" className="pointer-events-none absolute top-10 -right-24 w-[28rem] h-[28rem] rounded-full bg-azure-200/40 blur-3xl" />

      <div className="relative container-page">
        <div className="grid lg:grid-cols-[1.02fr_1fr] gap-10 lg:gap-14 items-center">
          {/* LEFT EDITORIAL COPY */}
          <div className="max-w-xl">
            <span className="eyebrow">
              <Sparkles size={13} className="text-azure-600" />
              Explore · Discover · Create Memories
            </span>

            <h1 className="mt-5 font-display font-extrabold text-[36px] sm:text-[50px] lg:text-[56px] leading-[1.06] tracking-tight text-ink">
              Journeys crafted around{" "}
              <span className="font-serif italic font-normal text-azure-600 text-[42px] sm:text-[58px] lg:text-[64px]">
                unforgettable
              </span>{" "}
              places
            </h1>

            <p className="mt-5 text-[16px] sm:text-[17.5px] leading-relaxed text-ink-muted">
              Small-group and private holidays across the Himalayas, Kashmir, Kerala, Rajasthan,
              Andaman Islands, and Asia — personally scouted and paced for real discovery.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Link to={slide.cta.to} className="btn-primary">
                {slide.cta.label} <ArrowRight size={15} />
              </Link>
              <Link to="/packages" className="btn-outline">
                Browse All 12 Trips
              </Link>
            </div>

            {/* Social Proof Pill Strip */}
            <div className="mt-9 pt-7 border-t border-slate-200/80 flex flex-wrap items-center gap-4">
              <div className="flex -space-x-2.5">
                {socialAvatars.map((src, idx) => (
                  <img
                    key={idx}
                    src={src}
                    alt=""
                    className="w-9 h-9 rounded-full object-cover ring-2 ring-white bg-slate-200"
                  />
                ))}
              </div>
              <div className="text-[13px]">
                <div className="flex items-center gap-1.5 font-semibold text-ink">
                  <Star size={14} className="fill-gold-400 text-gold-400" />
                  <span>4.8 / 5 rating</span>
                  <span className="text-slate-300">·</span>
                  <span className="text-azure-700">9,400+ travellers</span>
                </div>
                <p className="text-[12px] text-ink-light mt-0.5">
                  Max 12 per group · Custom dates available on every route
                </p>
              </div>
            </div>
          </div>

          {/* RIGHT INTERACTIVE BENTO SHOWCASE */}
          <div className="space-y-3">
            <div className="relative rounded-3xl overflow-hidden shadow-lift bg-slate-900 aspect-[4/3] sm:aspect-[16/11]">
              {slides.map((s, i) => (
                <img
                  key={s.badge}
                  src={s.image}
                  alt={s.badge}
                  fetchPriority={i === 0 ? "high" : "auto"}
                  className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${
                    i === index ? "opacity-100 animate-kenburns" : "opacity-0 pointer-events-none"
                  }`}
                />
              ))}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/10 to-transparent" />

              {/* Top floating slide controls */}
              <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/90 backdrop-blur-md px-3.5 py-1.5 text-[12px] font-semibold text-ink shadow-sm">
                  <MapPin size={12} className="text-azure-600" />
                  {slide.badge}
                </span>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={prev}
                    aria-label="Previous showcase slide"
                    className="w-8 h-8 rounded-full bg-white/85 backdrop-blur-md text-ink flex items-center justify-center hover:bg-white transition-colors shadow-sm"
                  >
                    <ChevronLeft size={15} />
                  </button>
                  <button
                    type="button"
                    onClick={next}
                    aria-label="Next showcase slide"
                    className="w-8 h-8 rounded-full bg-white/85 backdrop-blur-md text-ink flex items-center justify-center hover:bg-white transition-colors shadow-sm"
                  >
                    <ChevronRight size={15} />
                  </button>
                </div>
              </div>

              {/* Bottom frosted overlay card */}
              <Link
                to={slide.cta.to}
                className="group absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-md rounded-2xl p-4 sm:p-5 shadow-lift flex items-center justify-between gap-4 hover:bg-white transition-colors"
              >
                <div className="min-w-0">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-azure-600">
                    {slide.eyebrow} · {slide.price} pp
                  </span>
                  <p className="font-display font-bold text-[17px] sm:text-[19px] text-ink mt-0.5 truncate group-hover:text-azure-700 transition-colors">
                    {slide.title}
                  </p>
                </div>
                <span className="w-10 h-10 rounded-full bg-gradient-to-r from-azure-700 to-azure-500 text-white flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                  <ArrowRight size={16} />
                </span>
              </Link>
            </div>

            {/* Thumbnail switcher strip */}
            <div className="grid grid-cols-4 gap-2.5">
              {slides.map((s, i) => (
                <button
                  key={s.badge}
                  type="button"
                  onClick={() => setIndex(i)}
                  className={`group relative rounded-xl overflow-hidden text-left border-2 transition-all ${
                    i === index
                      ? "border-azure-500 shadow-soft"
                      : "border-transparent opacity-70 hover:opacity-100"
                  }`}
                >
                  <div className="aspect-[16/10] bg-slate-100">
                    <img src={s.image} alt="" className="w-full h-full object-cover" />
                  </div>
                  <div className="bg-white px-2 py-1.5 hidden sm:block">
                    <p className="text-[11px] font-semibold text-ink truncate">{s.badge}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* FLOATING PILL TRIP SEARCH BAR */}
        <form
          onSubmit={handleFindTrips}
          className="mt-10 sm:mt-12 bg-white border border-slate-200/90 rounded-2xl lg:rounded-full shadow-lift p-3 sm:p-2.5 grid sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_0.9fr_auto] gap-2.5 items-center"
        >
          <label className="flex items-center gap-3 px-4 py-2 rounded-xl lg:rounded-full hover:bg-slate-50 transition-colors cursor-text">
            <MapPin size={18} className="text-azure-600 shrink-0" />
            <span className="flex-1 min-w-0">
              <span className="block text-[11px] font-semibold text-ink-light">Where to?</span>
              <input
                type="text"
                value={where}
                onChange={(e) => setWhere(e.target.value)}
                placeholder="Spiti, Ladakh, Kashmir, Kerala..."
                className="w-full bg-transparent text-[14px] font-medium text-ink placeholder:text-slate-400 outline-none"
              />
            </span>
          </label>

          <label className="flex items-center gap-3 px-4 py-2 rounded-xl lg:rounded-full lg:border-l lg:border-slate-200 hover:bg-slate-50 transition-colors cursor-pointer">
            <Compass size={18} className="text-gold-600 shrink-0" />
            <span className="flex-1 min-w-0">
              <span className="block text-[11px] font-semibold text-ink-light">Travel style</span>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full bg-transparent text-[14px] font-medium text-ink outline-none cursor-pointer"
              >
                <option value="All">All styles</option>
                {categories.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </span>
          </label>

          <label className="flex items-center gap-3 px-4 py-2 rounded-xl lg:rounded-full lg:border-l lg:border-slate-200 hover:bg-slate-50 transition-colors cursor-pointer">
            <Clock size={18} className="text-azure-600 shrink-0" />
            <span className="flex-1 min-w-0">
              <span className="block text-[11px] font-semibold text-ink-light">Duration</span>
              <select
                value={duration}
                onChange={(e) => setDuration(e.target.value)}
                className="w-full bg-transparent text-[14px] font-medium text-ink outline-none cursor-pointer"
              >
                <option value="all">Any duration</option>
                <option value="short">4 – 6 Days</option>
                <option value="long">7 – 9 Days</option>
              </select>
            </span>
          </label>

          <button type="submit" className="btn-primary !py-3.5 !px-7 w-full lg:w-auto">
            <Search size={16} /> Find Journeys
          </button>
        </form>
      </div>
    </section>
  );
}
