import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Clock, User, Search, X } from "lucide-react";
import PageHero from "../components/PageHero";
import { posts } from "../data/content";
import { travelAssets } from "../lib/img";

export default function Journal() {
  const [active, setActive] = useState<string>("All");
  const [query, setQuery] = useState("");

  const categories = useMemo(
    () => ["All", ...Array.from(new Set(posts.map((p) => p.category)))],
    []
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return posts.filter((p) => {
      if (active !== "All" && p.category !== active) return false;
      if (q) {
        const hay = `${p.title} ${p.excerpt} ${p.category} ${p.author}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [active, query]);

  const [featured, ...rest] = filtered;

  return (
    <>
      <PageHero
        image={travelAssets.spiti}
        eyebrow="Travel journal"
        title="Notes from the road"
        description="Planning guides, seasonal advice and the practical things we get asked most often."
        crumbs={[{ label: "Journal" }]}
      />

      <section className="py-14 sm:py-20 bg-white">
        <div className="container-page">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5 pb-8 border-b border-slate-100">
            <div className="flex flex-wrap gap-2">
              {categories.map((c) => {
                const count =
                  c === "All" ? posts.length : posts.filter((p) => p.category === c).length;
                return (
                  <button
                    key={c}
                    type="button"
                    onClick={() => setActive(c)}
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

            <div className="relative w-full lg:w-72">
              <Search size={14} className="absolute left-4 top-1/2 -translate-y-1/2 text-azure-600" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search articles..."
                aria-label="Search journal articles"
                className="w-full bg-mist-100 border border-slate-200 rounded-full pl-10 pr-9 py-2.5 text-[13.5px] text-ink placeholder:text-slate-400 focus:border-azure-500 focus:bg-white outline-none"
              />
              {query && (
                <button
                  type="button"
                  aria-label="Clear search"
                  onClick={() => setQuery("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-ink-light hover:text-ink"
                >
                  <X size={13} />
                </button>
              )}
            </div>
          </div>

          {filtered.length === 0 ? (
            <div className="mt-12 bg-mist-100 border border-slate-200 rounded-3xl py-14 px-6 text-center max-w-xl mx-auto">
              <p className="font-display font-bold text-[24px] text-ink">No articles match your search</p>
              <button
                type="button"
                onClick={() => {
                  setQuery("");
                  setActive("All");
                }}
                className="btn-outline mt-6"
              >
                Show all articles
              </button>
            </div>
          ) : (
            <>
              {featured && (
                <Link
                  to={`/journal/${featured.slug}`}
                  className="card-hover group grid lg:grid-cols-2 gap-8 lg:gap-12 items-center mt-10 bg-mist-100 border border-slate-200/80 rounded-3xl p-4 sm:p-6 shadow-card hover:shadow-lift transition-all"
                >
                  <div className="overflow-hidden rounded-2xl aspect-[16/10] bg-slate-100">
                    <img src={featured.cover} alt={featured.title} className="card-img" />
                  </div>
                  <div className="px-2 sm:px-4">
                    <span className="eyebrow">{featured.category}</span>
                    <h2 className="mt-3.5 font-display font-extrabold text-[28px] sm:text-[34px] leading-tight text-ink group-hover:text-azure-600 transition-colors text-balance">
                      {featured.title}
                    </h2>
                    <p className="mt-3.5 text-[15.5px] leading-relaxed text-ink-muted">
                      {featured.excerpt}
                    </p>
                    <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 text-[13px] text-ink-light">
                      <span className="flex items-center gap-2 font-medium text-ink"><User size={13} className="text-azure-600" /> {featured.author}</span>
                      <span className="flex items-center gap-2"><Clock size={13} className="text-gold-600" /> {featured.readTime}</span>
                      <span>{featured.date}</span>
                    </div>
                    <span className="link-more mt-5">
                      Read article <ArrowRight size={14} />
                    </span>
                  </div>
                </Link>
              )}

              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7 mt-10">
                {rest.map((p) => (
                  <Link
                    key={p.slug}
                    to={`/journal/${p.slug}`}
                    className="card-hover group bg-white border border-slate-200/80 rounded-2xl overflow-hidden flex flex-col shadow-card hover:shadow-lift hover:-translate-y-1 transition-all"
                  >
                    <div className="p-2.5 pb-0">
                      <div className="overflow-hidden rounded-xl aspect-[4/3] bg-slate-100">
                        <img src={p.cover} alt={p.title} loading="lazy" className="card-img" />
                      </div>
                    </div>
                    <div className="p-5 flex flex-col flex-1">
                      <span className="eyebrow self-start">{p.category}</span>
                      <h3 className="mt-3 font-display font-bold text-[19px] leading-snug text-ink group-hover:text-azure-600 transition-colors">
                        {p.title}
                      </h3>
                      <p className="mt-2 text-[14px] leading-relaxed text-ink-muted line-clamp-3">
                        {p.excerpt}
                      </p>
                      <div className="mt-auto pt-4 flex items-center gap-4 text-[12px] text-ink-light">
                        <span>{p.date}</span>
                        <span className="flex items-center gap-1.5"><Clock size={12} className="text-gold-600" /> {p.readTime}</span>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </>
          )}
        </div>
      </section>
    </>
  );
}
