import { useEffect, useCallback, useRef } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import type { GalleryImage } from "../data/gallery";

type Props = {
  images: GalleryImage[];
  index: number;
  onClose: () => void;
  onNavigate: (index: number) => void;
};

export default function Lightbox({ images, index, onClose, onNavigate }: Props) {
  const image = images[index];
  const touchStartX = useRef<number | null>(null);

  const goPrev = useCallback(
    () => onNavigate((index - 1 + images.length) % images.length),
    [index, images.length, onNavigate]
  );

  const goNext = useCallback(
    () => onNavigate((index + 1) % images.length),
    [index, images.length, onNavigate]
  );

  const handleKey = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") goNext();
      if (e.key === "ArrowLeft") goPrev();
    },
    [onClose, goNext, goPrev]
  );

  useEffect(() => {
    document.addEventListener("keydown", handleKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
    };
  }, [handleKey]);

  if (!image) return null;

  return (
    <div
      className="fixed inset-0 z-[75] bg-slate-950/95 backdrop-blur-md flex flex-col justify-between p-4 sm:p-6 animate-fadeIn"
      role="dialog"
      aria-modal="true"
      aria-label={image.caption}
      onClick={onClose}
      onTouchStart={(e) => {
        touchStartX.current = e.touches[0]?.clientX ?? null;
      }}
      onTouchEnd={(e) => {
        if (touchStartX.current === null) return;
        const delta = (e.changedTouches[0]?.clientX ?? 0) - touchStartX.current;
        if (Math.abs(delta) > 45) {
          if (delta < 0) goNext();
          else goPrev();
        }
        touchStartX.current = null;
      }}
    >
      <div className="flex items-center justify-between text-slate-200" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center gap-3 text-[12.5px] font-medium">
          <span className="rounded-full bg-white/15 px-3 py-1 text-azure-300">{image.category}</span>
          <span className="tabular-nums text-slate-400">
            {index + 1} / {images.length}
          </span>
        </div>

        <button
          type="button"
          aria-label="Close lightbox"
          className="w-10 h-10 rounded-full border border-white/20 text-white hover:bg-white/15 flex items-center justify-center transition-colors"
          onClick={onClose}
        >
          <X size={20} />
        </button>
      </div>

      <div className="relative flex-1 flex items-center justify-center min-h-0 my-3">
        {images.length > 1 && (
          <button
            type="button"
            aria-label="Previous image"
            className="hidden sm:flex absolute left-1 sm:left-3 z-10 w-11 h-11 rounded-full border border-white/20 bg-slate-900/60 text-white hover:bg-white hover:text-ink items-center justify-center transition-colors"
            onClick={(e) => {
              e.stopPropagation();
              goPrev();
            }}
          >
            <ChevronLeft size={22} />
          </button>
        )}

        <figure
          className="max-w-5xl w-full flex flex-col items-center"
          onClick={(e) => e.stopPropagation()}
        >
          <img
            key={image.src}
            src={image.src}
            alt={image.caption}
            className="max-w-full max-h-[68vh] object-contain rounded-2xl shadow-lift animate-scaleIn"
          />
          <figcaption className="text-slate-200 text-[14.5px] mt-4 text-center max-w-xl">
            {image.caption}
          </figcaption>
        </figure>

        {images.length > 1 && (
          <button
            type="button"
            aria-label="Next image"
            className="hidden sm:flex absolute right-1 sm:right-3 z-10 w-11 h-11 rounded-full border border-white/20 bg-slate-900/60 text-white hover:bg-white hover:text-ink items-center justify-center transition-colors"
            onClick={(e) => {
              e.stopPropagation();
              goNext();
            }}
          >
            <ChevronRight size={22} />
          </button>
        )}
      </div>

      {images.length > 1 && (
        <div
          className="flex items-center justify-center gap-2 overflow-x-auto no-bar py-1"
          onClick={(e) => e.stopPropagation()}
        >
          {images.map((item, idx) => (
            <button
              key={item.id + "-" + idx}
              type="button"
              onClick={() => onNavigate(idx)}
              aria-label={`View image ${idx + 1}: ${item.caption}`}
              className={`w-12 h-9 sm:w-14 sm:h-10 rounded-lg overflow-hidden shrink-0 border-2 transition-all ${
                idx === index
                  ? "border-azure-400 opacity-100 scale-105"
                  : "border-transparent opacity-45 hover:opacity-80"
              }`}
            >
              <img src={item.src} alt="" className="w-full h-full object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
