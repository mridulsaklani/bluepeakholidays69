import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Phone, MessageCircle, CalendarCheck, Heart, ArrowUp } from "lucide-react";
import { siteConfig, whatsappHref } from "../lib/siteConfig";
import { useTrips } from "../context/tripContextCore";

export default function StickyActions() {
  const wa = whatsappHref("Hi! I'd like to know more about your tour packages.");
  const { savedSlugs, compareSlugs, setSavedOpen } = useTrips();
  const [scrolledPastHero, setScrolledPastHero] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolledPastHero(window.scrollY > 220);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const desktopBottomClass = compareSlugs.length > 0 ? "bottom-32" : "bottom-5";

  return (
    <>
      {/* Mobile bottom bar */}
      <div className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur-lg border-t border-slate-200 grid grid-cols-4 text-ink shadow-[0_-8px_25px_-12px_rgba(15,23,42,0.18)] pb-[env(safe-area-inset-bottom)]">
        <a
          href={`tel:${siteConfig.contact.phoneHref}`}
          className="flex flex-col items-center justify-center gap-1 py-2.5 active:bg-slate-50 transition-colors"
        >
          <Phone size={16} className="text-azure-600" />
          <span className="text-[10.5px] font-semibold">Call</span>
        </a>
        <a
          href={wa}
          target="_blank"
          rel="noreferrer"
          className="flex flex-col items-center justify-center gap-1 py-2.5 border-l border-slate-100 active:bg-slate-50 transition-colors"
        >
          <MessageCircle size={16} className="text-azure-600" />
          <span className="text-[10.5px] font-semibold">WhatsApp</span>
        </a>
        <button
          type="button"
          onClick={() => setSavedOpen(true)}
          className="relative flex flex-col items-center justify-center gap-1 py-2.5 border-x border-slate-100 active:bg-slate-50 transition-colors"
        >
          <Heart size={16} className={savedSlugs.length > 0 ? "text-azure-600 fill-azure-500" : "text-azure-600"} />
          <span className="text-[10.5px] font-semibold">
            Saved{savedSlugs.length > 0 ? ` (${savedSlugs.length})` : ""}
          </span>
        </button>
        <Link
          to="/booking"
          className="flex flex-col items-center justify-center gap-1 py-2.5 bg-gradient-to-r from-azure-700 to-azure-500 text-white active:opacity-90 transition-opacity"
        >
          <CalendarCheck size={16} />
          <span className="text-[10.5px] font-semibold">Book</span>
        </Link>
      </div>

      {/* Desktop floating utility stack — appears after scrolling past top hero and tucks in right gutter */}
      {scrolledPastHero && (
        <div className={`hidden lg:flex fixed ${desktopBottomClass} right-3.5 z-40 flex-col items-end gap-2.5 transition-all duration-300 animate-fadeIn`}>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            aria-label="Scroll back to top"
            className="w-11 h-11 rounded-full bg-white/95 backdrop-blur-md border border-slate-200 text-ink flex items-center justify-center shadow-soft hover:bg-ink hover:text-white hover:border-ink transition-all"
          >
            <ArrowUp size={16} />
          </button>

          <a
            href={wa}
            target="_blank"
            rel="noreferrer"
            aria-label="Chat on WhatsApp"
            className="group flex items-center gap-0 hover:gap-2 rounded-full bg-azure-700 hover:bg-azure-800 text-white h-11 px-2.5 shadow-lift transition-all duration-300"
          >
            <MessageCircle size={22} fill="white" strokeWidth={0} className="shrink-0" />
            <span className="max-w-0 overflow-hidden whitespace-nowrap text-[12.5px] font-semibold group-hover:max-w-[140px] group-hover:pr-1.5 transition-all duration-300">
              Chat with a planner
            </span>
          </a>
        </div>
      )}
    </>
  );
}
