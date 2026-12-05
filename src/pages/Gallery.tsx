import { useMemo, useState } from "react";
import { Expand } from "lucide-react";
import PageHero from "../components/PageHero";
import Lightbox from "../components/Lightbox";
import { galleryImages, galleryCategories, type GalleryCategory } from "../data/gallery";
import { travelAssets } from "../lib/img";

export default function Gallery() {
  const [active, setActive] = useState<GalleryCategory | "All">("All");
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const filtered = useMemo(
    () => (active === "All" ? galleryImages : galleryImages.filter((g) => g.category === active)),
    [active]
  );

  return (
    <>
      <PageHero
        image={travelAssets.andaman}
        eyebrow="From the trips"
        title="Gallery"
        description="Frames from past departures across mountains, islands and heritage routes."
        crumbs={[{ label: "Gallery" }]}
      />

      <section className="py-14 sm:py-20 bg-white">
        <div className="container-page">
          {/* Pill Filters */}
          <div className="flex flex-wrap justify-center gap-2 pb-8">
            {(["All", ...galleryCategories] as (GalleryCategory | "All")[]).map((c) => {
              const count =
                c === "All"
                  ? galleryImages.length
                  : galleryImages.filter((g) => g.category === c).length;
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

          {/* Rounded Masonry */}
          <div className="masonry columns-2 lg:columns-3 mt-4">
            {filtered.map((img, i) => (
              <button
                key={img.id}
                type="button"
                onClick={() => setOpenIndex(i)}
                aria-label={`View image: ${img.caption}`}
                className="card-hover group relative block w-full overflow-hidden rounded-2xl text-left shadow-card"
              >
                <img
                  src={img.src}
                  alt={img.caption}
                  width={img.w}
                  height={img.h}
                  loading="lazy"
                  className="card-img !h-auto"
                />

                <span className="absolute inset-0 veil-bottom opacity-65 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-300" />

                <span className="absolute top-3.5 right-3.5 w-9 h-9 rounded-full bg-white/90 text-ink flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 shadow-sm">
                  <Expand size={15} />
                </span>

                <span className="absolute bottom-3.5 left-3.5 right-3.5 text-left sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-300">
                  <span className="inline-block rounded-full bg-white/20 backdrop-blur-md px-2.5 py-0.5 text-[10.5px] font-semibold text-azure-200">
                    {img.category}
                  </span>
                  <span className="block text-[13px] font-medium text-white mt-1 leading-snug">
                    {img.caption}
                  </span>
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {openIndex !== null && (
        <Lightbox
          images={filtered}
          index={openIndex}
          onClose={() => setOpenIndex(null)}
          onNavigate={setOpenIndex}
        />
      )}
    </>
  );
}
