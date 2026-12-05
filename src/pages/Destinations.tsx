import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, CalendarDays, Plane, Compass } from "lucide-react";
import PageHero from "../components/PageHero";
import SectionHeading from "../components/SectionHeading";
import { destinations } from "../data/destinations";
import { travelAssets } from "../lib/img";

export default function Destinations() {
  const [region, setRegion] = useState("All");

  const regions = useMemo(
    () => ["All", ...Array.from(new Set(destinations.map((d) => d.region)))],
    []
  );

  const filtered =
    region === "All" ? destinations : destinations.filter((d) => d.region === region);

  return (
    <>
      <PageHero
        image={travelAssets.ladakh}
        eyebrow="Where we travel"
        title="Destinations"
        description="Six regions we know well enough to plan around weather, altitude and the seasons that actually suit them."
        crumbs={[{ label: "Destinations" }]}
      />

      {/* Region filter bar */}
      <section className="border-b border-slate-100 bg-white">
        <div className="container-page py-5 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2">
            {regions.map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => setRegion(r)}
                className={`text-[13px] font-medium px-4 py-2 rounded-full border transition-all ${
                  region === r
                    ? "bg-ink text-white border-ink shadow-sm"
                    : "bg-white text-ink-muted border-slate-200 hover:border-azure-400 hover:text-ink"
                }`}
              >
                {r}
              </button>
            ))}
          </div>

          <p className="text-[13.5px] text-ink-muted">
            Showing <span className="font-bold text-ink">{filtered.length}</span>{" "}
            {filtered.length === 1 ? "region" : "regions"}
          </p>
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-white">
        <div className="container-page space-y-16 sm:space-y-20">
          {filtered.map((d, i) => (
            <article
              key={d.slug}
              className={`grid lg:grid-cols-2 gap-10 lg:gap-14 items-center ${
                i % 2 === 1 ? "lg:[direction:rtl]" : ""
              }`}
            >
              <Link
                to={`/destinations/${d.slug}`}
                className="card-hover relative block overflow-hidden rounded-3xl aspect-[4/3] shadow-card hover:shadow-lift transition-all lg:[direction:ltr]"
              >
                <img src={d.cover} alt={d.name} loading="lazy" className="card-img" />
                <span className="absolute top-4 left-4 rounded-full bg-white/95 backdrop-blur-md text-azure-700 text-[11.5px] font-semibold px-3.5 py-1 shadow-sm">
                  {d.tourCount} {d.tourCount === 1 ? "route" : "routes"}
                </span>
              </Link>

              <div className="lg:[direction:ltr]">
                <p className="eyebrow">{d.region}</p>
                <h2 className="mt-3.5 font-display font-extrabold text-[32px] sm:text-[40px] leading-tight text-ink">
                  {d.name}
                </h2>
                <p className="mt-2 font-serif italic text-[22px] text-azure-600">
                  {d.tagline}
                </p>

                <p className="mt-5 text-[15.5px] leading-relaxed text-ink-muted">{d.intro}</p>

                <dl className="mt-6 grid sm:grid-cols-2 gap-3.5 text-[13.5px]">
                  <div className="bg-mist-100 rounded-2xl p-4 border border-slate-200/70">
                    <dt className="flex items-center gap-2 font-semibold text-ink mb-1">
                      <CalendarDays size={15} className="text-azure-600" /> Best time
                    </dt>
                    <dd className="text-ink-muted">{d.bestTime}</dd>
                  </div>
                  <div className="bg-mist-100 rounded-2xl p-4 border border-slate-200/70">
                    <dt className="flex items-center gap-2 font-semibold text-ink mb-1">
                      <Plane size={15} className="text-gold-600" /> Ideal for
                    </dt>
                    <dd className="text-ink-muted">{d.idealFor.join(" · ")}</dd>
                  </div>
                </dl>

                <div className="mt-7 flex flex-wrap gap-3.5">
                  <Link to={`/destinations/${d.slug}`} className="btn-primary">
                    <Compass size={15} /> Explore {d.name}
                  </Link>
                  <Link to={`/packages?q=${encodeURIComponent(d.name.split(" ")[0])}`} className="btn-outline">
                    Matching Packages
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="py-20 bg-mist-100">
        <div className="container-page">
          <SectionHeading
            eyebrow="Not on the list?"
            title="We plan custom routes too"
            description="Most of what we run started as one traveller's specific request. If you have a region in mind we haven't covered, tell us where and when."
          />
          <div className="mt-8 text-center">
            <Link to="/contact" className="btn-primary">
              Ask About a Custom Trip <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
