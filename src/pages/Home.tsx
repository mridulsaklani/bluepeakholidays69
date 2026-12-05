import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Compass,
  UsersRound,
  ShieldCheck,
  HeartHandshake,
  Star,
  Clock,
  Mountain,
  Palmtree,
  Landmark,
  Heart,
  Users,
  Globe2,
  Quote,
} from "lucide-react";
import HeroCarousel from "../components/HeroCarousel";
import SectionHeading from "../components/SectionHeading";
import PackageCard from "../components/PackageCard";
import { DestinationCard, OfferCard } from "../components/Cards";
import { packages, categories, type Category } from "../data/packages";
import { destinations } from "../data/destinations";
import { offers, posts } from "../data/content";
import { testimonials } from "../data/testimonials";
import { siteConfig } from "../lib/siteConfig";
import logoImg from "../assets/logo.jpeg";

const stats = [
  { value: "13+", label: "Years planning trips", tone: "bg-azure-50 text-azure-700 border-azure-100" },
  { value: "9,400+", label: "Travellers hosted", tone: "bg-gold-50 text-gold-700 border-gold-200/80" },
  { value: "60+", label: "Curated routes", tone: "bg-gold-50 text-gold-700 border-gold-200/80" },
  { value: "4.8 ★", label: "Average rating", tone: "bg-azure-50 text-azure-700 border-azure-100" },
];

const categoryPills: { name: Category; icon: typeof Mountain }[] = [
  { name: "Himalayan Treks", icon: Mountain },
  { name: "Honeymoon Specials", icon: Heart },
  { name: "Beach & Islands", icon: Palmtree },
  { name: "Heritage & Culture", icon: Landmark },
  { name: "Family Tours", icon: Users },
  { name: "International", icon: Globe2 },
];

const pillars = [
  {
    icon: Compass,
    title: "Routes we've travelled",
    body: "Every itinerary goes on sale only after someone on our team has actually driven, walked or stayed it.",
    accent: "bg-azure-50 text-azure-700",
  },
  {
    icon: UsersRound,
    title: "Small groups, or private",
    body: "Fixed departures cap at 10–12 travellers. Any route can also be tailored privately on your own dates.",
    accent: "bg-gold-50 text-gold-600",
  },
  {
    icon: ShieldCheck,
    title: "Buffer days built in",
    body: "High-altitude routes carry spare days for weather and acclimatisation — safety and comfort come first.",
    accent: "bg-gold-50 text-gold-600",
  },
  {
    icon: HeartHandshake,
    title: "One coordinator start to end",
    body: "A direct line to the planner who designed your trip, reachable while you're on the road.",
    accent: "bg-azure-50 text-azure-700",
  },
];

export default function Home() {
  const [tIndex, setTIndex] = useState(0);
  const [activeCategory, setActiveCategory] = useState<Category | "All">("All");

  const t = testimonials[tIndex];
  const reviewedPackage = packages.find((p) => p.name === t.trip);

  const visiblePackages =
    activeCategory === "All"
      ? packages.slice(0, 6)
      : packages.filter((p) => p.category === activeCategory);

  const [leadPost, ...sidePosts] = posts.slice(0, 3);

  return (
    <>
      <HeroCarousel />

      {/* ---------- BROWSE BY TRAVEL VIBE ---------- */}
      <section className="py-8 bg-white border-b border-slate-100">
        <div className="container-page">
          <div className="flex items-center gap-3 overflow-x-auto no-bar py-1">
            <span className="text-[12px] font-semibold text-ink-light shrink-0 mr-1">
              Explore by style:
            </span>
            {categoryPills.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.name}
                  to={`/packages?category=${encodeURIComponent(item.name)}`}
                  className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50/70 hover:bg-azure-50 hover:border-azure-300 hover:text-azure-700 px-4 py-2 text-[13px] font-medium text-ink transition-colors shrink-0"
                >
                  <Icon size={14} className="text-azure-600" />
                  <span>{item.name}</span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* ---------- FEATURED JOURNEYS GRID ---------- */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="container-page">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <SectionHeading
              align="left"
              eyebrow="Handpicked departures"
              title="Popular journeys"
              description="Our most-requested routes across India and Asia — book a fixed group date or run any itinerary privately."
            />
            <Link to="/packages" className="btn-outline shrink-0 self-start lg:self-auto !py-2.5 !px-5">
              View All 12 Trips <ArrowRight size={14} />
            </Link>
          </div>

          {/* Interactive category filter pills */}
          <div className="mt-8 flex flex-wrap gap-2">
            {(["All", ...categories] as (Category | "All")[]).map((c) => {
              const selected = activeCategory === c;
              return (
                <button
                  key={c}
                  type="button"
                  onClick={() => setActiveCategory(c)}
                  className={`text-[13px] font-medium px-4 py-2 rounded-full border transition-all ${
                    selected
                      ? "bg-ink text-white border-ink shadow-sm"
                      : "bg-white text-ink-muted border-slate-200 hover:border-azure-400 hover:text-ink"
                  }`}
                >
                  {c === "All" ? "Featured (6)" : c}
                </button>
              );
            })}
          </div>

          <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
            {visiblePackages.map((pkg) => (
              <PackageCard key={pkg.slug} pkg={pkg} />
            ))}
          </div>
        </div>
      </section>

      {/* ---------- DESTINATIONS BENTO MOSAIC ---------- */}
      <section className="py-16 sm:py-24 bg-mist-100">
        <div className="container-page">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
            <SectionHeading
              align="left"
              eyebrow="Where we travel"
              title="Six signature regions"
              description="Regions we know intimately — planned around weather, altitude, and the seasons that actually suit them."
            />
            <Link to="/destinations" className="link-more shrink-0 pb-1">
              Explore all regions <ArrowRight size={14} />
            </Link>
          </div>

          <div className="mt-12 grid md:grid-cols-4 gap-5">
            <div className="md:col-span-2 md:row-span-2">
              <DestinationCard dest={destinations[0]} tall />
            </div>
            {destinations.slice(1, 5).map((d) => (
              <DestinationCard key={d.slug} dest={d} />
            ))}

            <div className="md:col-span-2">
              <DestinationCard dest={destinations[5]} wide />
            </div>

            <Link
              to="/contact"
              className="md:col-span-2 group rounded-3xl bg-gradient-to-br from-azure-700 via-azure-800 to-azure-900 text-white p-8 sm:p-10 flex flex-col justify-between shadow-card hover:shadow-lift transition-all"
            >
              <div>
                <span className="inline-flex items-center rounded-full bg-white/15 backdrop-blur-md px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.08em] text-azure-200">
                  Bespoke Planning
                </span>
                <h3 className="mt-4 font-display font-bold text-[26px] sm:text-[32px] text-white leading-tight">
                  Have a different route in mind?
                </h3>
                <p className="mt-2.5 text-[14.5px] text-slate-100/90 max-w-md leading-relaxed">
                  Tell us roughly where and when you want to travel — our planners design custom
                  itineraries tailored around your pace and budget.
                </p>
              </div>

              <span className="mt-6 inline-flex items-center gap-2 self-start rounded-full bg-white text-ink px-5 py-2.5 text-[13px] font-semibold group-hover:bg-azure-50 transition-colors">
                Design a Custom Trip <ArrowRight size={14} />
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* ---------- WHY US + STORY BENTO ---------- */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="container-page grid lg:grid-cols-[0.95fr_1.05fr] gap-12 lg:gap-16 items-center">
          <div>
            <span className="eyebrow">Since {siteConfig.foundedYear}</span>
            <h2 className="mt-4 font-display font-extrabold text-[32px] sm:text-[42px] leading-[1.1] tracking-tight text-ink">
              The planning happens{" "}
              <span className="font-serif italic font-normal text-azure-600 text-[36px] sm:text-[46px]">
                before
              </span>{" "}
              you notice it
            </h2>
            <p className="mt-5 text-[15.5px] leading-relaxed text-ink-muted">
              {siteConfig.name} began in 2013 planning Himachal trips for friends. Thirteen years
              later, our rule hasn't changed: we never list an itinerary until someone here has
              travelled it first — fewer rushed stops, trusted local hosts, and genuine buffer days.
            </p>

            {/* 2x2 Bento Stats */}
            <div className="mt-8 grid grid-cols-2 gap-3.5">
              {stats.map((s) => (
                <div key={s.label} className={`rounded-2xl border p-5 ${s.tone}`}>
                  <p className="font-display font-extrabold text-[28px] sm:text-[32px] leading-none">
                    {s.value}
                  </p>
                  <p className="text-[12.5px] font-medium mt-1.5 opacity-85">{s.label}</p>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap gap-3.5">
              <Link to="/about" className="btn-dark">
                Read Our Story
              </Link>
              <Link to="/booking" className="btn-outline">
                Talk to a Planner
              </Link>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            {pillars.map((p) => (
              <div
                key={p.title}
                className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-card hover:shadow-soft hover:border-azure-200 transition-all"
              >
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${p.accent}`}>
                  <p.icon size={22} strokeWidth={1.8} />
                </div>
                <h3 className="mt-5 font-display font-bold text-[18px] text-ink">{p.title}</h3>
                <p className="mt-2 text-[14px] leading-relaxed text-ink-muted">{p.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- SEASONAL OFFERS ---------- */}
      <section className="py-16 sm:py-24 bg-mist-100">
        <div className="container-page">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
            <SectionHeading
              align="left"
              eyebrow="Limited time"
              title="Seasonal offers"
              description="Genuine early-bird savings, couple escapes, and family offers — transparent terms included."
            />
            <Link to="/offers" className="link-more shrink-0 pb-1">
              All 6 Offers <ArrowRight size={14} />
            </Link>
          </div>

          <div className="mt-10 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {offers.slice(0, 3).map((o) => (
              <OfferCard key={o.id} offer={o} />
            ))}
          </div>
        </div>
      </section>

      {/* ---------- TRAVELLER STORIES (LIGHT MODERN CARD) ---------- */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="container-page">
          <div className="rounded-3xl bg-gradient-to-br from-azure-50 via-white to-gold-50/70 border border-slate-200/80 p-8 sm:p-12 lg:p-16 shadow-card">
            <div className="grid lg:grid-cols-[1.15fr_0.85fr] gap-10 items-center">
              <div>
                <div className="flex items-center gap-2">
                  <span className="eyebrow">Traveller Reviews</span>
                  <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 border border-amber-200 px-2.5 py-0.5 text-[11.5px] font-semibold text-amber-700">
                    <Star size={11} className="fill-amber-400 text-amber-400" /> 5.0 Verified
                  </span>
                </div>

                <div key={t.id} className="mt-6 animate-fadeIn">
                  <Quote size={30} className="text-azure-400 mb-3" />
                  <blockquote className="font-display font-semibold text-[21px] sm:text-[26px] leading-[1.45] text-ink">
                    “{t.quote}”
                  </blockquote>

                  <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
                    <div className="flex items-center gap-3.5">
                      <img
                        src={t.avatarUrl}
                        alt={t.name}
                        className="w-12 h-12 rounded-full object-cover ring-2 ring-azure-200"
                      />
                      <div>
                        <p className="text-[15px] font-bold text-ink">
                          {t.name}{" "}
                          <span className="font-normal text-ink-light text-[13px]">· {t.location}</span>
                        </p>
                        {reviewedPackage ? (
                          <Link
                            to={`/packages/${reviewedPackage.slug}`}
                            className="text-[12.5px] font-semibold text-azure-600 hover:text-azure-700 inline-flex items-center gap-1"
                          >
                            {t.trip} <ArrowRight size={12} />
                          </Link>
                        ) : (
                          <p className="text-[12.5px] font-semibold text-azure-600">{t.trip}</p>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        aria-label="Previous testimonial"
                        onClick={() => setTIndex((tIndex - 1 + testimonials.length) % testimonials.length)}
                        className="w-10 h-10 rounded-full border border-slate-200 bg-white flex items-center justify-center text-ink hover:border-azure-500 hover:text-azure-600 transition-colors"
                      >
                        <ChevronLeft size={17} />
                      </button>
                      <button
                        type="button"
                        aria-label="Next testimonial"
                        onClick={() => setTIndex((tIndex + 1) % testimonials.length)}
                        className="w-10 h-10 rounded-full border border-slate-200 bg-white flex items-center justify-center text-ink hover:border-azure-500 hover:text-azure-600 transition-colors"
                      >
                        <ChevronRight size={17} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right quick review switcher stack */}
              <div className="space-y-2.5">
                {testimonials.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setTIndex(idx)}
                    className={`w-full text-left flex items-center justify-between gap-3 p-3.5 rounded-2xl border transition-all ${
                      idx === tIndex
                        ? "bg-white border-azure-400 shadow-soft"
                        : "bg-white/60 border-transparent hover:bg-white hover:border-slate-200"
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <img src={item.avatarUrl} alt="" className="w-9 h-9 rounded-full object-cover shrink-0" />
                      <div className="min-w-0">
                        <p className="text-[13.5px] font-semibold text-ink truncate">{item.name}</p>
                        <p className="text-[12px] text-ink-light truncate">{item.trip}</p>
                      </div>
                    </div>
                    <span className="text-[12px] font-semibold text-amber-600 shrink-0">★ 5.0</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- TRAVEL JOURNAL ASYMMETRIC MAGAZINE ---------- */}
      <section className="py-16 sm:py-24 bg-mist-100">
        <div className="container-page">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
            <SectionHeading
              align="left"
              eyebrow="Travel journal"
              title="Notes from the road"
              description="Practical planning guides on seasons, altitude, and packing — written by our trip leads."
            />
            <Link to="/journal" className="link-more shrink-0 pb-1">
              All 6 Articles <ArrowRight size={14} />
            </Link>
          </div>

          <div className="mt-10 grid lg:grid-cols-[1.15fr_0.85fr] gap-6">
            {leadPost && (
              <Link
                to={`/journal/${leadPost.slug}`}
                className="card-hover group bg-white border border-slate-200/80 rounded-2xl overflow-hidden flex flex-col shadow-card hover:shadow-lift transition-all"
              >
                <div className="overflow-hidden aspect-[16/10] bg-slate-100">
                  <img src={leadPost.cover} alt={leadPost.title} loading="lazy" className="card-img" />
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <span className="eyebrow self-start">{leadPost.category}</span>
                  <h3 className="mt-3 font-display font-bold text-[24px] leading-snug text-ink group-hover:text-azure-600 transition-colors">
                    {leadPost.title}
                  </h3>
                  <p className="mt-2.5 text-[14.5px] leading-relaxed text-ink-muted">
                    {leadPost.excerpt}
                  </p>
                  <div className="mt-auto pt-5 flex items-center justify-between text-[12.5px] text-ink-light">
                    <span className="inline-flex items-center gap-1.5">
                      <Clock size={13} className="text-azure-600" /> {leadPost.readTime}
                    </span>
                    <span className="text-azure-600 font-semibold">Read article →</span>
                  </div>
                </div>
              </Link>
            )}

            <div className="flex flex-col gap-5">
              {sidePosts.map((post) => (
                <Link
                  key={post.slug}
                  to={`/journal/${post.slug}`}
                  className="card-hover group bg-white border border-slate-200/80 rounded-2xl p-4 flex gap-4 items-center shadow-card hover:shadow-lift transition-all flex-1"
                >
                  <div className="w-28 sm:w-36 aspect-[4/3] rounded-xl overflow-hidden shrink-0 bg-slate-100">
                    <img src={post.cover} alt={post.title} loading="lazy" className="card-img" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-azure-600">
                      {post.category}
                    </span>
                    <h3 className="mt-1 font-display font-bold text-[18px] leading-snug text-ink group-hover:text-azure-600 transition-colors line-clamp-2">
                      {post.title}
                    </h3>
                    <p className="mt-1.5 text-[13px] text-ink-muted line-clamp-2 hidden sm:block">
                      {post.excerpt}
                    </p>
                    <p className="mt-2.5 text-[12px] text-ink-light flex items-center gap-1.5">
                      <Clock size={12} className="text-azure-600" /> {post.readTime}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ---------- GRADIENT CTA BANNER ---------- */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="container-page">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-azure-800 via-azure-700 to-azure-900 px-7 sm:px-14 py-12 sm:py-16 text-white shadow-lift">
            <div aria-hidden="true" className="absolute -top-24 -right-24 w-80 h-80 rounded-full bg-azure-400/20 blur-3xl" />
            <div aria-hidden="true" className="absolute -bottom-24 -left-24 w-80 h-80 rounded-full bg-gold-400/20 blur-3xl" />

            <div className="relative flex flex-col lg:flex-row lg:items-center justify-between gap-8">
              <div className="max-w-2xl">
                <div className="inline-flex items-center gap-2.5 rounded-full bg-white/15 backdrop-blur-md px-3.5 py-1.5 text-[12px] font-medium text-white mb-5">
                  <img src={logoImg} alt="" className="w-5 h-5 rounded-full bg-white object-contain" />
                  <span>{siteConfig.name} · {siteConfig.tagline}</span>
                </div>
                <h2 className="font-display font-extrabold text-[30px] sm:text-[40px] leading-tight text-white">
                  Tell us roughly where and when. We'll take it from there.
                </h2>
                <p className="mt-3.5 text-[15.5px] text-slate-100/90 leading-relaxed">
                  No payment needed to enquire. A planner calls you back within one business day
                  with a written itinerary before anything is confirmed.
                </p>
              </div>

              <div className="flex flex-wrap gap-3.5 shrink-0">
                <Link
                  to="/booking"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-white text-ink px-7 py-3.5 text-[14px] font-semibold hover:bg-azure-50 transition-colors shadow-soft"
                >
                  Plan My Trip <ArrowRight size={15} />
                </Link>
                <Link to="/contact" className="btn-outline-light">
                  Talk to a Planner
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
