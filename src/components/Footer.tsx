import { useState, type ReactElement, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { Mail, Phone, MapPin, ArrowRight, CheckCircle2 } from "lucide-react";
import { siteConfig } from "../lib/siteConfig";
import { destinations } from "../data/destinations";
import logoImg from "../assets/logo.jpeg";

const icons: Record<string, ReactElement> = {
  Instagram: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4.2" />
      <circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none" />
    </svg>
  ),
  Facebook: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
      <path d="M15 8.5h2V5h-2.3C12.5 5 11 6.6 11 8.9V11H9v3.5h2V21h3v-6.5h2.4l.6-3.5h-3V9.3c0-.6.3-.8.8-.8Z" />
    </svg>
  ),
  YouTube: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
      <rect x="2.5" y="6" width="19" height="12" rx="3.5" />
      <path d="M10.5 9.7v4.6l4-2.3-4-2.3Z" fill="currentColor" stroke="none" />
    </svg>
  ),
};

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  return (
    <footer className="bg-slate-950 text-slate-300 pb-20 lg:pb-0">
      {/* Newsletter card band */}
      <div className="container-page pt-14">
        <div className="rounded-3xl bg-slate-900 border border-slate-800 p-7 sm:p-10 grid lg:grid-cols-2 gap-8 items-center">
          <div>
            <span className="inline-flex items-center rounded-full bg-azure-900/80 border border-azure-700/60 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.08em] text-gold-300">
              Travel Dispatch
            </span>
            <h3 className="mt-3 font-display font-bold text-[24px] sm:text-[28px] text-white">
              New routes and offers, a few times a year
            </h3>
            <p className="mt-1.5 text-[14.5px] text-slate-400">
              No weekly spam. Just new departures and genuine seasonal offers.
            </p>
          </div>

          {subscribed ? (
            <div className="flex items-center justify-between gap-4 bg-azure-900/60 border border-azure-700 rounded-2xl px-5 py-4">
              <div className="flex items-center gap-3 text-[14px] text-white">
                <CheckCircle2 size={18} className="text-gold-400 shrink-0" />
                <span>
                  Subscribed with <span className="text-azure-300 font-medium">{email}</span> — watch your inbox for seasonal departures.
                </span>
              </div>
              <button
                type="button"
                onClick={() => {
                  setSubscribed(false);
                  setEmail("");
                }}
                className="text-[12px] font-semibold text-slate-400 hover:text-white shrink-0"
              >
                Reset
              </button>
            </div>
          ) : (
            <form
              className="flex flex-col sm:flex-row gap-3"
              onSubmit={(e) => {
                e.preventDefault();
                if (email.trim()) setSubscribed(true);
              }}
            >
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your@email.com"
                aria-label="Email address"
                className="flex-1 bg-slate-950 border border-slate-700 rounded-full px-5 py-3.5 text-[14.5px] text-white placeholder:text-slate-500 focus:border-azure-400 outline-none transition-colors"
              />
              <button type="submit" className="btn-primary shrink-0">
                Subscribe <ArrowRight size={14} />
              </button>
            </form>
          )}
        </div>
      </div>

      {/* Main columns */}
      <div className="container-page py-16 grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-x-8 gap-y-12">
        <div className="col-span-2 lg:col-span-1">
          <Link to="/" className="inline-flex items-center gap-3">
            <span className="w-12 h-12 rounded-full bg-[#F6F5F0] p-0.5 overflow-hidden shrink-0 flex items-center justify-center">
              <img src={logoImg} alt="Blue Peak Holidays logo" className="w-full h-full object-contain scale-105" />
            </span>
            <span className="flex flex-col leading-none">
              <span className="font-display font-bold text-[20px] text-white">
                Blue Peak <span className="font-serif italic font-normal text-[23px] text-gold-400">Holidays</span>
              </span>
              <span className="text-[9px] uppercase tracking-[0.2em] mt-1 text-slate-400 font-semibold">
                Tour &amp; Travel
              </span>
            </span>
          </Link>

          <p className="mt-5 text-[13.5px] leading-relaxed text-slate-400 max-w-xs">
            {siteConfig.description}
          </p>

          <div className="flex gap-2.5 mt-6">
            {siteConfig.socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noreferrer"
                aria-label={s.label}
                className="w-9 h-9 rounded-full border border-slate-800 bg-slate-900 flex items-center justify-center text-slate-300 hover:bg-azure-600 hover:border-azure-600 hover:text-white transition-all"
              >
                {icons[s.label] ?? icons.Instagram}
              </a>
            ))}
          </div>
        </div>

        <FooterCol title="Explore">
          <FooterLink to="/packages">All Packages</FooterLink>
          <FooterLink to="/destinations">Destinations</FooterLink>
          <FooterLink to="/offers">Special Offers</FooterLink>
          <FooterLink to="/gallery">Gallery</FooterLink>
          <FooterLink to="/journal">Travel Journal</FooterLink>
        </FooterCol>

        <FooterCol title="Destinations">
          {destinations.slice(0, 6).map((d) => (
            <FooterLink key={d.slug} to={`/destinations/${d.slug}`}>
              {d.name}
            </FooterLink>
          ))}
        </FooterCol>

        <FooterCol title="Company">
          <FooterLink to="/about">About Us</FooterLink>
          <FooterLink to="/booking">Book a Trip</FooterLink>
          <FooterLink to="/faq">FAQ</FooterLink>
          <FooterLink to="/contact">Contact</FooterLink>
          <FooterLink to="/privacy">Privacy Policy</FooterLink>
          <FooterLink to="/terms">Terms &amp; Conditions</FooterLink>
        </FooterCol>

        <div className="col-span-2 md:col-span-2 lg:col-span-1">
          <h4 className="text-[12px] uppercase tracking-[0.12em] text-white font-semibold mb-4">Reach Us</h4>
          <ul className="space-y-3">
            <li className="flex gap-3 text-[13.5px] text-slate-400 leading-relaxed">
              <MapPin size={15} className="shrink-0 mt-0.5 text-gold-400" />
              <span>{siteConfig.contact.addressLines.join(", ")}</span>
            </li>
            <li className="flex gap-3 text-[13.5px]">
              <Phone size={15} className="shrink-0 mt-0.5 text-gold-400" />
              <a href={`tel:${siteConfig.contact.phoneHref}`} className="text-slate-300 hover:text-white transition-colors">
                {siteConfig.contact.phoneDisplay}
              </a>
            </li>
            <li className="flex gap-3 text-[13.5px]">
              <Mail size={15} className="shrink-0 mt-0.5 text-azure-400" />
              <a href={`mailto:${siteConfig.contact.email}`} className="text-slate-300 hover:text-white transition-colors break-words">
                {siteConfig.contact.email}
              </a>
            </li>
            <li className="pt-2 text-[12.5px] text-slate-500 leading-relaxed">
              {siteConfig.contact.hours.map((h) => (
                <span key={h.label} className="block">
                  {h.label}: {h.value}
                </span>
              ))}
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom legal bar */}
      <div className="border-t border-slate-900">
        <div className="container-page py-6 flex flex-col md:flex-row items-center justify-between gap-3 text-[12.5px] text-slate-400 text-center md:text-left">
          <p>© {new Date().getFullYear()} {siteConfig.name}. All rights reserved.</p>
          <p className="text-slate-500 hidden lg:block">{siteConfig.tagline}</p>
          <p className="text-slate-400">
            Design and developed by{" "}
            <a
              href="https://mridulsinghsaklani.online"
              target="_blank"
              rel="noreferrer"
              className="text-azure-300 hover:text-gold-400 font-medium underline underline-offset-4 transition-colors"
            >
              mridulsinghsaklani.online
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div>
      <h4 className="text-[12px] uppercase tracking-[0.12em] text-white font-semibold mb-4">{title}</h4>
      <ul className="space-y-2.5">{children}</ul>
    </div>
  );
}

function FooterLink({ to, children }: { to: string; children: ReactNode }) {
  return (
    <li>
      <Link
        to={to}
        className="text-[13.5px] text-slate-400 hover:text-white transition-colors inline-block"
      >
        {children}
      </Link>
    </li>
  );
}
