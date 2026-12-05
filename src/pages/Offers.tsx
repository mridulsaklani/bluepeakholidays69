import { useState } from "react";
import { Link } from "react-router-dom";
import { ChevronDown, ArrowRight } from "lucide-react";
import PageHero from "../components/PageHero";
import SectionHeading from "../components/SectionHeading";
import { OfferCard } from "../components/Cards";
import { offers } from "../data/content";
import { travelAssets } from "../lib/img";

export default function Offers() {
  const [openTerms, setOpenTerms] = useState<string | null>(offers[0]?.id ?? null);

  return (
    <>
      <PageHero
        image={travelAssets.kashmir}
        eyebrow="Limited time"
        title="Special offers"
        description="Seasonal rates and genuine discounts. Nothing here runs permanently — when a window closes, the offer comes down."
        crumbs={[{ label: "Offers" }]}
      />

      <section className="py-16 sm:py-20 bg-white">
        <div className="container-page">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
            {offers.map((o) => (
              <OfferCard key={o.id} offer={o} />
            ))}
          </div>
        </div>
      </section>

      {/* TERMS */}
      <section className="py-16 sm:py-20 bg-mist-100">
        <div className="container-page max-w-3xl">
          <SectionHeading
            eyebrow="The small print"
            title="Offer terms"
            description="Conditions for each offer, in plain language. Full terms are restated on the invoice before you pay anything."
          />

          <div className="mt-10 space-y-3">
            {offers.map((o) => {
              const isOpen = openTerms === o.id;
              return (
                <div
                  key={o.id}
                  className={`border rounded-2xl overflow-hidden transition-colors ${
                    isOpen ? "border-azure-300 bg-white shadow-card" : "border-slate-200 bg-white"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenTerms(isOpen ? null : o.id)}
                    aria-expanded={isOpen}
                    className="w-full flex items-center justify-between gap-4 px-6 py-4 text-left group"
                  >
                    <span className="text-[15.5px] font-semibold text-ink group-hover:text-azure-600 transition-colors">
                      {o.title}
                    </span>
                    <ChevronDown
                      size={18}
                      className={`text-ink-light shrink-0 transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}
                    />
                  </button>
                  <div className="accordion-grid" data-open={isOpen}>
                    <div className="accordion-inner">
                      <ul className="px-6 pb-5 space-y-2">
                        {o.terms.map((t) => (
                          <li key={t} className="flex gap-3 text-[14px] text-ink-muted leading-relaxed">
                            <span className="w-1.5 h-1.5 rounded-full bg-azure-500 shrink-0 mt-2" />
                            {t}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <p className="mt-8 text-[13.5px] text-ink-light leading-relaxed text-center">
            All offers are subject to availability at the time of booking and cannot be combined
            unless stated.
          </p>
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-white">
        <div className="container-page text-center">
          <h2 className="font-display font-extrabold text-[28px] sm:text-[36px] text-ink max-w-xl mx-auto text-balance">
            Not sure which offer applies to your trip?
          </h2>
          <p className="mt-3.5 text-[15.5px] text-ink-muted max-w-md mx-auto">
            Send us your dates and we'll tell you which one works out cheapest — including the ones
            that aren't listed publicly.
          </p>
          <Link to="/contact" className="btn-primary mt-8">
            Ask a Planner <ArrowRight size={14} />
          </Link>
        </div>
      </section>
    </>
  );
}
