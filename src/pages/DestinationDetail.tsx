import { useMemo, useState } from "react";
import { useParams, Link, Navigate } from "react-router-dom";
import { ArrowRight, CalendarDays, Plane, Check, Expand } from "lucide-react";
import PageHero from "../components/PageHero";
import SectionHeading from "../components/SectionHeading";
import PackageCard from "../components/PackageCard";
import Lightbox from "../components/Lightbox";
import type { GalleryImage } from "../data/gallery";
import { getDestinationBySlug, destinations } from "../data/destinations";
import { packages } from "../data/packages";

export default function DestinationDetail() {
  const { slug } = useParams();
  const dest = slug ? getDestinationBySlug(slug) : undefined;
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const highlightPhotos: GalleryImage[] = useMemo(() => {
    if (!dest) return [];
    return dest.highlights.map((h, idx) => ({
      id: idx + 1,
      src: h.image,
      w: 800,
      h: 600,
      category: "Mountains",
      caption: `${h.title} — ${h.detail}`,
    }));
  }, [dest]);

  if (!dest) return <Navigate to="/destinations" replace />;

  const needle = dest.name.split(" ")[0].toLowerCase();
  const related = packages
    .filter((p) => {
      const hay = `${p.location} ${p.name} ${p.summary}`.toLowerCase();
      return (
        hay.includes(needle) ||
        dest.highlights.some((h) =>
          p.name.toLowerCase().includes(h.title.split("'")[0].split(" ")[0].toLowerCase())
        )
      );
    })
    .slice(0, 3);

  const others = destinations.filter((d) => d.slug !== dest.slug).slice(0, 3);

  return (
    <>
      <PageHero
        image={dest.cover}
        size="tall"
        eyebrow={dest.region}
        title={dest.name}
        description={dest.tagline}
        crumbs={[{ label: "Destinations", to: "/destinations" }, { label: dest.name }]}
      />

      {/* INTRO + FACTS */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="container-page grid lg:grid-cols-[1.35fr_0.95fr] gap-12 lg:gap-16 items-start">
          <div>
            <p className="font-display font-semibold text-[21px] sm:text-[25px] leading-[1.45] text-ink">
              {dest.intro}
            </p>
            <div className="mt-7 space-y-5 text-[15.5px] leading-relaxed text-ink-muted">
              {dest.body.map((para) => (
                <p key={para}>{para}</p>
              ))}
            </div>
          </div>

          <aside className="border border-slate-200 rounded-3xl bg-mist-100 p-7 sm:p-8 space-y-6 lg:sticky lg:top-28 shadow-card">
            <div>
              <p className="flex items-center gap-2 text-[12px] font-bold uppercase tracking-[0.08em] text-azure-600">
                <CalendarDays size={15} /> Best time to visit
              </p>
              <p className="mt-2 text-[14.5px] text-ink-muted leading-relaxed">{dest.bestTime}</p>
            </div>

            <div className="border-t border-slate-200/80 pt-6">
              <p className="flex items-center gap-2 text-[12px] font-bold uppercase tracking-[0.08em] text-gold-600">
                <Plane size={15} /> Getting there
              </p>
              <p className="mt-2 text-[14.5px] text-ink-muted leading-relaxed">{dest.gettingThere}</p>
            </div>

            <div className="border-t border-slate-200/80 pt-6">
              <p className="text-[12px] font-bold uppercase tracking-[0.08em] text-azure-600 mb-3">Ideal for</p>
              <ul className="space-y-2">
                {dest.idealFor.map((t) => (
                  <li key={t} className="flex gap-2.5 text-[14px] text-ink-muted">
                    <Check size={15} className="text-azure-600 shrink-0 mt-0.5" strokeWidth={2.5} />
                    {t}
                  </li>
                ))}
              </ul>
            </div>

            <Link to={`/booking?destination=${encodeURIComponent(dest.name)}`} className="btn-primary w-full">
              Plan a Trip Here <ArrowRight size={14} />
            </Link>
          </aside>
        </div>
      </section>

      {/* HIGHLIGHTS */}
      <section className="py-16 sm:py-20 bg-mist-100">
        <div className="container-page">
          <SectionHeading eyebrow="Don't miss" title={`Highlights of ${dest.name}`} />

          <div className="mt-12 grid md:grid-cols-3 gap-6 sm:gap-7">
            {dest.highlights.map((h, idx) => (
              <article key={h.title} className="card-hover group bg-white border border-slate-200/80 rounded-2xl overflow-hidden shadow-card hover:shadow-lift transition-all">
                <div className="p-2.5 pb-0">
                  <button
                    type="button"
                    onClick={() => setLightboxIdx(idx)}
                    aria-label={`Enlarge ${h.title}`}
                    className="relative block w-full overflow-hidden rounded-xl aspect-[4/3]"
                  >
                    <img src={h.image} alt={h.title} loading="lazy" className="card-img" />
                    <span className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/90 text-ink flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-sm">
                      <Expand size={14} />
                    </span>
                  </button>
                </div>
                <div className="p-5">
                  <h3 className="font-display font-bold text-[19px] text-ink">{h.title}</h3>
                  <p className="mt-2 text-[14px] leading-relaxed text-ink-muted">{h.detail}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* RELATED PACKAGES */}
      {related.length > 0 && (
        <section className="py-16 sm:py-20 bg-white">
          <div className="container-page">
            <SectionHeading eyebrow="Ready to go" title={`Packages in ${dest.name}`} />
            <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
              {related.map((p) => (
                <PackageCard key={p.slug} pkg={p} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* OTHER DESTINATIONS */}
      <section className="py-16 sm:py-20 bg-mist-100">
        <div className="container-page">
          <h2 className="font-display font-bold text-[28px] text-ink text-center">Other destinations</h2>
          <div className="mt-10 grid sm:grid-cols-3 gap-6">
            {others.map((d) => (
              <Link key={d.slug} to={`/destinations/${d.slug}`} className="card-hover group relative block overflow-hidden rounded-3xl aspect-[16/10] shadow-card">
                <img src={d.cover} alt={d.name} loading="lazy" className="card-img absolute inset-0" />
                <div className="absolute inset-0 veil-bottom" />
                <div className="absolute inset-x-0 bottom-0 p-5">
                  <h3 className="font-display font-bold text-[22px] text-white">{d.name}</h3>
                  <span className="mt-1.5 inline-flex items-center gap-1.5 text-[12px] font-semibold text-azure-300">
                    Explore <ArrowRight size={13} className="transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {lightboxIdx !== null && (
        <Lightbox
          images={highlightPhotos}
          index={lightboxIdx}
          onClose={() => setLightboxIdx(null)}
          onNavigate={setLightboxIdx}
        />
      )}
    </>
  );
}
