import { useEffect, useState } from "react";
import { NavLink, Link, useLocation } from "react-router-dom";
import { Menu, X, Phone, ChevronDown, Search, Heart, ArrowRight } from "lucide-react";
import { siteConfig } from "../lib/siteConfig";
import { destinations } from "../data/destinations";
import { useTrips } from "../context/tripContextCore";
import logoImg from "../assets/logo.jpeg";

const links = [
  { to: "/", label: "Home" },
  { to: "/packages", label: "Packages" },
  { to: "/destinations", label: "Destinations", mega: true },
  { to: "/offers", label: "Offers" },
  { to: "/gallery", label: "Gallery" },
  { to: "/journal", label: "Journal" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [drawerPath, setDrawerPath] = useState<string | null>(null);
  const [megaPath, setMegaPath] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const { savedSlugs, setSearchOpen, setSavedOpen } = useTrips();

  const open = drawerPath === location.pathname;
  const megaOpen = megaPath === location.pathname;
  const setOpen = (next: boolean) => setDrawerPath(next ? location.pathname : null);
  const setMegaOpen = (next: boolean) => setMegaPath(next ? location.pathname : null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    if (!megaOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMegaPath(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [megaOpen]);

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-white/95 backdrop-blur-xl border-b border-slate-200/80 shadow-[0_8px_30px_-18px_rgba(15,23,42,0.18)]"
            : "bg-white/85 backdrop-blur-lg border-b border-slate-200/50"
        }`}
      >
        <div className="container-page flex items-center justify-between gap-2.5 xl:gap-4 h-[72px] lg:h-[78px]">
          <Link to="/" className="flex items-center gap-2.5 min-w-0 shrink-0 group">
            <span className="w-9 h-9 sm:w-10 sm:h-10 lg:w-11 lg:h-11 rounded-full bg-[#F6F5F0] p-0.5 shadow-card ring-1 ring-slate-200 overflow-hidden shrink-0 flex items-center justify-center">
              <img
                src={logoImg}
                alt="Blue Peak Holidays logo"
                className="w-full h-full object-contain scale-105"
              />
            </span>
            <span className="flex flex-col leading-none min-w-0">
              <span className="font-display font-bold text-[17px] sm:text-[20px] tracking-tight text-azure-700 whitespace-nowrap">
                Blue Peak{" "}
                <span className="font-serif italic font-normal text-[19px] sm:text-[23px] text-gold-600">
                  Holidays
                </span>
              </span>
              <span className="text-[8.5px] sm:text-[9px] uppercase tracking-[0.16em] text-ink-light font-semibold mt-0.5 whitespace-nowrap">
                Tour &amp; Travel
              </span>
            </span>
          </Link>

          {/* Desktop pill navigation */}
          <nav
            aria-label="Main navigation"
            className="hidden lg:flex items-center gap-0.5 bg-slate-100/85 border border-slate-200/70 p-1 rounded-full shrink-0"
          >
            {links.map((l) =>
              l.mega ? (
                <div
                  key={l.to}
                  className="relative"
                  onMouseEnter={() => setMegaOpen(true)}
                  onMouseLeave={() => setMegaOpen(false)}
                >
                  <div className="flex items-center">
                    <NavLink
                      to={l.to}
                      className={({ isActive }) =>
                        `flex items-center gap-1 px-2.5 xl:px-3.5 py-1.5 rounded-full text-[12.5px] xl:text-[13px] font-medium transition-all whitespace-nowrap ${
                          isActive
                            ? "bg-white text-azure-700 shadow-sm"
                            : "text-ink-muted hover:text-ink"
                        }`
                      }
                    >
                      {l.label}
                      <ChevronDown
                        size={13}
                        onClick={(e) => {
                          e.preventDefault();
                          setMegaOpen(!megaOpen);
                        }}
                        className={`transition-transform duration-200 ${megaOpen ? "rotate-180" : ""}`}
                      />
                    </NavLink>
                  </div>

                  {megaOpen && (
                    <div className="absolute left-1/2 -translate-x-1/2 top-full pt-4">
                      <div className="bg-white border border-slate-200 shadow-lift rounded-2xl p-3 w-[560px] animate-fadeIn">
                        <div className="grid grid-cols-2 gap-1.5">
                          {destinations.map((d) => (
                            <Link
                              key={d.slug}
                              to={`/destinations/${d.slug}`}
                              onClick={() => setMegaOpen(false)}
                              className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-mist-100 transition-colors group"
                            >
                              <img
                                src={d.cover}
                                alt=""
                                className="w-14 h-14 object-cover rounded-xl bg-slate-100 shrink-0"
                              />
                              <span className="min-w-0">
                                <span className="block text-[14px] text-ink font-semibold group-hover:text-azure-600 transition-colors truncate">
                                  {d.name}
                                </span>
                                <span className="block text-[12px] text-ink-light">
                                  {d.region} · {d.tourCount} {d.tourCount === 1 ? "route" : "routes"}
                                </span>
                              </span>
                            </Link>
                          ))}
                        </div>
                        <div className="mt-2 pt-2.5 px-3 border-t border-slate-100 flex items-center justify-between text-[12.5px]">
                          <Link
                            to="/destinations"
                            onClick={() => setMegaOpen(false)}
                            className="text-azure-600 font-semibold hover:text-azure-700 flex items-center gap-1"
                          >
                            Explore all 6 regions <ArrowRight size={13} />
                          </Link>
                          <Link
                            to="/contact"
                            onClick={() => setMegaOpen(false)}
                            className="text-ink-muted hover:text-ink transition-colors"
                          >
                            Plan a custom trip →
                          </Link>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <NavLink
                  key={l.to}
                  to={l.to}
                  end={l.to === "/"}
                  className={({ isActive }) =>
                    `px-2.5 xl:px-3.5 py-1.5 rounded-full text-[12.5px] xl:text-[13px] font-medium transition-all whitespace-nowrap ${
                      isActive
                        ? "bg-white text-azure-700 shadow-sm"
                        : "text-ink-muted hover:text-ink"
                    }`
                  }
                >
                  {l.label}
                </NavLink>
              )
            )}
          </nav>

          {/* Desktop actions */}
          <div className="hidden lg:flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search packages and destinations (Cmd+K)"
              title="Search (⌘K)"
              className="inline-flex items-center gap-2 h-9 xl:h-10 px-3 xl:px-3.5 rounded-full border border-slate-200 bg-slate-50/80 text-ink-muted hover:border-azure-400 hover:text-ink transition-colors text-[13px]"
            >
              <Search size={14} className="text-azure-600" />
              <span className="hidden xl:inline text-[12px] text-ink-light">Search</span>
              <kbd className="hidden 2xl:inline text-[10px] font-sans bg-white border border-slate-200 px-1.5 py-0.5 rounded text-slate-400">
                ⌘K
              </kbd>
            </button>

            <button
              type="button"
              onClick={() => setSavedOpen(true)}
              aria-label={`Saved journeys (${savedSlugs.length})`}
              title="Saved journeys"
              className="relative w-9 h-9 xl:w-10 xl:h-10 rounded-full border border-slate-200 bg-white flex items-center justify-center text-ink-muted hover:border-azure-400 hover:text-azure-600 transition-colors"
            >
              <Heart size={16} className={savedSlugs.length > 0 ? "fill-azure-500 text-azure-500" : ""} />
              {savedSlugs.length > 0 && (
                <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-azure-600 text-white text-[10px] font-semibold flex items-center justify-center">
                  {savedSlugs.length}
                </span>
              )}
            </button>

            <Link to="/booking" className="btn-primary !px-4 xl:!px-5 !py-2.5 !text-[13px] whitespace-nowrap">
              Plan a Trip
            </Link>
          </div>

          {/* Mobile actions */}
          <div className="flex lg:hidden items-center gap-1.5 shrink-0">
            <button
              type="button"
              aria-label="Search"
              onClick={() => setSearchOpen(true)}
              className="w-9 h-9 rounded-full border border-slate-200 flex items-center justify-center text-ink"
            >
              <Search size={17} />
            </button>
            <button
              type="button"
              aria-label={`Saved journeys (${savedSlugs.length})`}
              onClick={() => setSavedOpen(true)}
              className="relative w-9 h-9 rounded-full border border-slate-200 flex items-center justify-center text-ink"
            >
              <Heart size={17} className={savedSlugs.length > 0 ? "fill-azure-500 text-azure-500" : ""} />
              {savedSlugs.length > 0 && (
                <span className="absolute -top-1 -right-1 min-w-[16px] h-[16px] px-1 rounded-full bg-azure-600 text-white text-[9px] font-semibold flex items-center justify-center">
                  {savedSlugs.length}
                </span>
              )}
            </button>
            <button
              type="button"
              aria-label="Open menu"
              className="w-9 h-9 rounded-full bg-slate-100 flex items-center justify-center text-ink"
              onClick={() => setOpen(true)}
            >
              <Menu size={20} strokeWidth={1.8} />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile slide-in drawer */}
      <div
        className={`fixed inset-0 z-[60] lg:hidden transition-opacity duration-300 ${
          open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      >
        <div className="absolute inset-0 bg-slate-900/50 backdrop-blur-xs" onClick={() => setOpen(false)} />
        <div
          className={`absolute right-0 top-0 h-full w-[85%] max-w-sm bg-white flex flex-col transition-transform duration-500 ease-out shadow-lift ${
            open ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="flex items-center justify-between px-5 h-[72px] border-b border-slate-100">
            <div className="flex items-center gap-2.5">
              <img
                src={logoImg}
                alt="Blue Peak Holidays"
                className="w-9 h-9 rounded-full object-contain border border-slate-200 bg-[#F6F5F0]"
              />
              <span className="font-display font-bold text-[18px] text-azure-700">
                Blue Peak <span className="font-serif italic font-normal text-[21px] text-gold-600">Holidays</span>
              </span>
            </div>
            <button type="button" aria-label="Close menu" onClick={() => setOpen(false)} className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-ink">
              <X size={18} />
            </button>
          </div>

          <nav aria-label="Mobile navigation" className="flex-1 overflow-y-auto px-4 py-4 space-y-1">
            {links.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                end={l.to === "/"}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `block px-4 py-3 rounded-xl text-[15px] font-medium transition-colors ${
                    isActive ? "bg-azure-50 text-azure-700" : "text-ink hover:bg-slate-50"
                  }`
                }
              >
                {l.label}
              </NavLink>
            ))}
            <NavLink
              to="/faq"
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                `block px-4 py-3 rounded-xl text-[15px] font-medium transition-colors ${
                  isActive ? "bg-azure-50 text-azure-700" : "text-ink hover:bg-slate-50"
                }`
              }
            >
              FAQ
            </NavLink>
          </nav>

          <div className="p-5 border-t border-slate-100 space-y-3 bg-slate-50">
            <a
              href={`tel:${siteConfig.contact.phoneHref}`}
              className="flex items-center gap-2.5 text-[14px] text-ink-muted font-medium"
            >
              <Phone size={15} className="text-azure-600" />
              {siteConfig.contact.phoneDisplay}
            </a>
            <Link to="/booking" onClick={() => setOpen(false)} className="btn-primary w-full">
              Plan a Trip
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
