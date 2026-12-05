import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Search, X, ArrowRight, MapPin, Clock, Tag, BookOpen } from "lucide-react";
import { useTrips } from "../context/tripContextCore";
import { packages } from "../data/packages";
import { destinations } from "../data/destinations";
import { offers, posts } from "../data/content";

const quickSuggestions = [
  "Spiti",
  "Ladakh",
  "Kashmir",
  "Honeymoon",
  "Houseboat",
  "International",
  "Altitude",
];

export default function SearchModal() {
  const { searchOpen, setSearchOpen } = useTrips();
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  const close = () => {
    setSearchOpen(false);
    setQuery("");
  };

  useEffect(() => {
    if (!searchOpen) return;
    document.body.style.overflow = "hidden";
    const id = window.setTimeout(() => inputRef.current?.focus(), 40);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSearchOpen(false);
        setQuery("");
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.clearTimeout(id);
      window.removeEventListener("keydown", onKey);
    };
  }, [searchOpen, setSearchOpen]);

  const q = query.trim().toLowerCase();

  const results = useMemo(() => {
    if (!q) {
      return {
        packages: packages.slice(0, 4),
        destinations: destinations.slice(0, 3),
        offers: [] as typeof offers,
        posts: [] as typeof posts,
      };
    }
    return {
      packages: packages.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.location.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.tags.some((t) => t.toLowerCase().includes(q)) ||
          p.summary.toLowerCase().includes(q)
      ),
      destinations: destinations.filter(
        (d) =>
          d.name.toLowerCase().includes(q) ||
          d.region.toLowerCase().includes(q) ||
          d.tagline.toLowerCase().includes(q) ||
          d.idealFor.some((i) => i.toLowerCase().includes(q))
      ),
      offers: offers.filter(
        (o) =>
          o.title.toLowerCase().includes(q) ||
          o.description.toLowerCase().includes(q) ||
          o.price.toLowerCase().includes(q)
      ),
      posts: posts.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.excerpt.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q)
      ),
    };
  }, [q]);

  const totalMatches =
    results.packages.length +
    results.destinations.length +
    results.offers.length +
    results.posts.length;

  if (!searchOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[70] bg-slate-950/65 backdrop-blur-sm flex items-start justify-center pt-12 sm:pt-20 px-4 pb-8 overflow-y-auto animate-fadeIn"
      role="dialog"
      aria-modal="true"
      aria-label="Search journeys, destinations and guides"
      onClick={close}
    >
      <div
        className="w-full max-w-3xl bg-white border border-slate-200 rounded-3xl shadow-lift overflow-hidden animate-scaleIn"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-5 sm:px-6 py-4 border-b border-slate-100">
          <Search size={19} className="text-azure-600 shrink-0" />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search destinations, treks, houseboats, offers or journal notes..."
            className="flex-1 bg-transparent text-[16px] text-ink placeholder:text-slate-400 outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              className="text-[12px] font-semibold text-ink-light hover:text-ink px-2 py-1"
            >
              Clear
            </button>
          )}
          <button
            type="button"
            onClick={close}
            aria-label="Close search"
            className="w-8 h-8 rounded-full flex items-center justify-center text-ink-muted hover:text-ink bg-slate-100"
          >
            <X size={16} />
          </button>
        </div>

        <div className="px-5 sm:px-6 py-3 bg-mist-100 border-b border-slate-100 flex flex-wrap items-center gap-2">
          <span className="text-[11.5px] font-semibold text-ink-light mr-1">Popular:</span>
          {quickSuggestions.map((term) => (
            <button
              key={term}
              type="button"
              onClick={() => setQuery(term)}
              className={`text-[12px] font-medium px-3 py-1 rounded-full border transition-colors ${
                query.toLowerCase() === term.toLowerCase()
                  ? "bg-ink text-white border-ink"
                  : "bg-white border-slate-200 text-ink-muted hover:border-azure-400 hover:text-ink"
              }`}
            >
              {term}
            </button>
          ))}
        </div>

        <div className="max-h-[62vh] overflow-y-auto p-5 sm:p-6 space-y-7">
          {q && totalMatches === 0 ? (
            <div className="py-10 text-center">
              <p className="font-display font-bold text-[22px] text-ink">
                No exact match for “{query}”
              </p>
              <p className="mt-2 text-[14px] text-ink-muted">
                Tell our planners what you have in mind — most custom itineraries start from a rough idea.
              </p>
              <button
                type="button"
                onClick={() => {
                  close();
                  navigate("/booking");
                }}
                className="btn-primary mt-6"
              >
                Request Custom Trip <ArrowRight size={14} />
              </button>
            </div>
          ) : (
            <>
              {results.packages.length > 0 && (
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <p className="text-[12px] font-semibold uppercase tracking-[0.08em] text-ink-light">
                      {q ? "Matching packages" : "Popular journeys"}
                    </p>
                    <Link
                      to={q ? `/packages?q=${encodeURIComponent(query)}` : "/packages"}
                      onClick={close}
                      className="text-[12.5px] font-semibold text-azure-600 hover:text-azure-700 flex items-center gap-1"
                    >
                      See all packages <ArrowRight size={13} />
                    </Link>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-3">
                    {results.packages.slice(0, 6).map((pkg) => (
                      <Link
                        key={pkg.slug}
                        to={`/packages/${pkg.slug}`}
                        onClick={close}
                        className="group flex items-center gap-3.5 p-2.5 bg-slate-50/60 border border-slate-200/80 rounded-2xl hover:bg-white hover:border-azure-400 hover:shadow-soft transition-all"
                      >
                        <img
                          src={pkg.cover}
                          alt=""
                          className="w-16 h-16 object-cover rounded-xl shrink-0 bg-slate-100"
                        />
                        <div className="min-w-0 flex-1">
                          <p className="font-display font-bold text-[15.5px] text-ink group-hover:text-azure-600 transition-colors truncate">
                            {pkg.name}
                          </p>
                          <p className="flex items-center gap-1.5 text-[12px] text-ink-light mt-0.5 truncate">
                            <MapPin size={11} className="text-azure-600 shrink-0" />
                            {pkg.location}
                          </p>
                          <p className="flex items-center justify-between text-[12px] text-ink mt-1">
                            <span className="flex items-center gap-1 text-ink-muted">
                              <Clock size={11} className="text-azure-600" /> {pkg.duration}
                            </span>
                            <span className="font-bold">₹{pkg.price.toLocaleString("en-IN")}</span>
                          </p>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {results.destinations.length > 0 && (
                <div>
                  <p className="text-[12px] font-semibold uppercase tracking-[0.08em] text-ink-light mb-3">
                    Destination guides
                  </p>
                  <div className="grid sm:grid-cols-3 gap-3">
                    {results.destinations.map((d) => (
                      <Link
                        key={d.slug}
                        to={`/destinations/${d.slug}`}
                        onClick={close}
                        className="group flex items-center gap-3 p-2.5 bg-slate-50/60 border border-slate-200/80 rounded-2xl hover:bg-white hover:border-azure-400 transition-all"
                      >
                        <img
                          src={d.cover}
                          alt=""
                          className="w-12 h-12 object-cover rounded-xl shrink-0 bg-slate-100"
                        />
                        <div className="min-w-0">
                          <p className="text-[14px] font-semibold text-ink group-hover:text-azure-600 truncate">
                            {d.name}
                          </p>
                          <p className="text-[11.5px] text-ink-light truncate">{d.region}</p>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {results.offers.length > 0 && (
                <div>
                  <p className="text-[12px] font-semibold uppercase tracking-[0.08em] text-ink-light mb-3">
                    Special offers
                  </p>
                  <div className="space-y-2">
                    {results.offers.map((o) => (
                      <Link
                        key={o.id}
                        to="/offers"
                        onClick={close}
                        className="flex items-center justify-between gap-4 p-3 bg-slate-50/60 border border-slate-200/80 rounded-2xl hover:bg-white hover:border-azure-400 transition-all"
                      >
                        <span className="flex items-center gap-2.5 min-w-0">
                          <Tag size={14} className="text-gold-600 shrink-0" />
                          <span className="text-[14px] font-medium text-ink truncate">{o.title}</span>
                        </span>
                        <span className="text-[12.5px] text-azure-600 font-semibold shrink-0">
                          {o.price}
                        </span>
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {results.posts.length > 0 && (
                <div>
                  <p className="text-[12px] font-semibold uppercase tracking-[0.08em] text-ink-light mb-3">
                    Travel journal
                  </p>
                  <div className="space-y-2">
                    {results.posts.map((post) => (
                      <Link
                        key={post.slug}
                        to={`/journal/${post.slug}`}
                        onClick={close}
                        className="flex items-center justify-between gap-4 p-3 bg-slate-50/60 border border-slate-200/80 rounded-2xl hover:bg-white hover:border-azure-400 transition-all"
                      >
                        <span className="flex items-center gap-2.5 min-w-0">
                          <BookOpen size={14} className="text-azure-600 shrink-0" />
                          <span className="text-[14px] font-medium text-ink truncate">{post.title}</span>
                        </span>
                        <span className="text-[12px] text-ink-light shrink-0">{post.readTime}</span>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </>
          )}
        </div>

        <div className="px-5 sm:px-6 py-3 border-t border-slate-100 bg-slate-50 flex items-center justify-between text-[12px] text-ink-light">
          <span>Press Esc to close</span>
          <span className="hidden sm:inline">Shortcut: ⌘K / Ctrl+K</span>
        </div>
      </div>
    </div>
  );
}
