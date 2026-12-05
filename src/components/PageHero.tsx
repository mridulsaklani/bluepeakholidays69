import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";

type Crumb = { label: string; to?: string };

type Props = {
  image: string;
  eyebrow?: string;
  title: string;
  description?: string;
  crumbs?: Crumb[];
  size?: "default" | "tall";
};

export default function PageHero({
  image,
  eyebrow,
  title,
  description,
  crumbs = [],
  size = "default",
}: Props) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-azure-50/85 via-white to-gold-50/60 pt-28 pb-12 sm:pt-32 sm:pb-16 border-b border-slate-100">
      <div aria-hidden="true" className="pointer-events-none absolute -top-24 -right-24 w-80 h-80 rounded-full bg-azure-200/30 blur-3xl" />

      <div className="relative container-page grid lg:grid-cols-[1.15fr_0.85fr] gap-8 lg:gap-12 items-center">
        <div>
          {crumbs.length > 0 && (
            <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-[12.5px] text-ink-light mb-5">
              <Link to="/" className="hover:text-azure-700 font-medium transition-colors">
                Home
              </Link>
              {crumbs.map((c) => (
                <span key={c.label} className="flex items-center gap-1.5">
                  <ChevronRight size={13} className="text-slate-400" />
                  {c.to ? (
                    <Link to={c.to} className="hover:text-azure-700 font-medium transition-colors">
                      {c.label}
                    </Link>
                  ) : (
                    <span className="text-ink font-semibold">{c.label}</span>
                  )}
                </span>
              ))}
            </nav>
          )}

          {eyebrow && <p className="eyebrow">{eyebrow}</p>}

          <h1 className="mt-3.5 font-display font-extrabold text-[34px] sm:text-[46px] lg:text-[50px] leading-[1.08] tracking-tight text-ink text-balance">
            {title}
          </h1>

          {description && (
            <p className="mt-4 text-[16px] sm:text-[17px] leading-relaxed text-ink-muted max-w-xl">
              {description}
            </p>
          )}
        </div>

        <div className={`rounded-3xl overflow-hidden shadow-lift bg-slate-100 border border-white ${size === "tall" ? "aspect-[4/3]" : "aspect-[16/10]"}`}>
          <img src={image} alt={title} className="w-full h-full object-cover" />
        </div>
      </div>
    </section>
  );
}
