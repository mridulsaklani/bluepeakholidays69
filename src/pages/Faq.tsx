import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ChevronDown, ArrowRight, Search, X } from "lucide-react";
import PageHero from "../components/PageHero";
import { faqs } from "../data/content";
import { travelAssets } from "../lib/img";

export default function Faq() {
  const [open, setOpen] = useState<string | null>("0-0");
  const [query, setQuery] = useState("");
  const [expandAll, setExpandAll] = useState(false);

  const q = query.trim().toLowerCase();

  const filteredGroups = useMemo(() => {
    if (!q) return faqs;
    return faqs
      .map((g) => ({
        ...g,
        items: g.items.filter(
          (item) =>
            item.q.toLowerCase().includes(q) ||
            item.a.toLowerCase().includes(q) ||
            g.group.toLowerCase().includes(q)
        ),
      }))
      .filter((g) => g.items.length > 0);
  }, [q]);

  return (
    <>
      <PageHero
        image={travelAssets.himachalThree}
        eyebrow="Good to know"
        title="Frequently asked questions"
        description="Booking, cancellations, altitude and the practical questions we field most often."
        crumbs={[{ label: "FAQ" }]}
      />

      <section className="py-14 sm:py-20 bg-white">
        <div className="container-page grid lg:grid-cols-[240px_1fr] gap-12 lg:gap-16 items-start">
          <nav className="hidden lg:block sticky top-28 bg-mist-100 border border-slate-200/80 rounded-2xl p-5">
            <p className="text-[11.5px] font-bold uppercase tracking-[0.08em] text-azure-600 mb-4">Sections</p>
            <ul className="space-y-2.5">
              {faqs.map((g) => (
                <li key={g.group}>
                  <a
                    href={`#${g.group.replace(/\s+/g, "-").toLowerCase()}`}
                    className="text-[14px] font-medium text-ink-muted hover:text-azure-600 transition-colors flex items-center justify-between"
                  >
                    <span>{g.group}</span>
                    <span className="text-[11.5px] text-ink-light">({g.items.length})</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-8 mb-8 border-b border-slate-100">
              <div className="relative flex-1 max-w-md">
                <Search size={15} className="absolute left-4 top-1/2 -translate-y-1/2 text-azure-600" />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search questions (deposit, permits, altitude, solo...)"
                  aria-label="Search frequently asked questions"
                  className="w-full bg-mist-100 border border-slate-200 rounded-full pl-11 pr-9 py-2.5 text-[14px] text-ink placeholder:text-slate-400 focus:border-azure-500 focus:bg-white outline-none"
                />
                {query && (
                  <button
                    type="button"
                    aria-label="Clear question search"
                    onClick={() => setQuery("")}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-ink-light hover:text-ink p-1"
                  >
                    <X size={14} />
                  </button>
                )}
              </div>

              <button
                type="button"
                onClick={() => setExpandAll((e) => !e)}
                className="text-[13px] font-semibold text-azure-600 hover:text-azure-700 bg-azure-50 px-4 py-2 rounded-full self-start sm:self-auto"
              >
                {expandAll ? "Collapse all" : "Expand all answers"}
              </button>
            </div>

            {filteredGroups.length === 0 ? (
              <div className="bg-mist-100 border border-slate-200 rounded-3xl py-14 px-6 text-center">
                <p className="font-display font-bold text-[24px] text-ink">
                  No answers match “{query}”
                </p>
                <p className="mt-2 text-[14.5px] text-ink-muted">
                  Ask our planners directly — no ticket number, no chatbot.
                </p>
                <div className="mt-6 flex flex-wrap justify-center gap-3">
                  <button type="button" onClick={() => setQuery("")} className="btn-outline">
                    Clear search
                  </button>
                  <Link to="/contact" className="btn-primary">
                    Ask a Planner <ArrowRight size={14} />
                  </Link>
                </div>
              </div>
            ) : (
              <div className="space-y-12">
                {filteredGroups.map((group, gi) => (
                  <div
                    key={group.group}
                    id={group.group.replace(/\s+/g, "-").toLowerCase()}
                    className="scroll-mt-28"
                  >
                    <h2 className="font-display font-bold text-[24px] text-ink mb-4">{group.group}</h2>

                    <div className="space-y-3">
                      {group.items.map((item, ii) => {
                        const key = `${gi}-${ii}`;
                        const isOpen = expandAll || Boolean(q) || open === key;
                        return (
                          <div
                            key={item.q}
                            className={`border rounded-2xl transition-colors overflow-hidden ${
                              isOpen ? "border-azure-300 bg-mist-100/70" : "border-slate-200 bg-white"
                            }`}
                          >
                            <button
                              type="button"
                              onClick={() => {
                                if (expandAll) setExpandAll(false);
                                setOpen(open === key ? null : key);
                              }}
                              aria-expanded={isOpen}
                              className="w-full flex items-start justify-between gap-5 px-6 py-4 text-left group"
                            >
                              <span className="text-[15.5px] font-semibold text-ink group-hover:text-azure-600 transition-colors leading-snug">
                                {item.q}
                              </span>
                              <ChevronDown
                                size={18}
                                className={`text-ink-light shrink-0 mt-0.5 transition-transform duration-300 ${
                                  isOpen ? "rotate-180" : ""
                                }`}
                              />
                            </button>

                            <div className="accordion-grid" data-open={isOpen}>
                              <div className="accordion-inner">
                                <p className="px-6 pb-5 text-[15px] leading-[1.8] text-ink-muted">
                                  {item.a}
                                </p>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-mist-100">
        <div className="container-page text-center">
          <h2 className="font-display font-extrabold text-[28px] sm:text-[36px] text-ink max-w-lg mx-auto text-balance">
            Still have a question?
          </h2>
          <p className="mt-3.5 text-[15.5px] text-ink-muted max-w-md mx-auto">
            A planner will answer directly — no ticket number, no chatbot.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link to="/contact" className="btn-primary">
              Contact Us <ArrowRight size={14} />
            </Link>
            <Link to="/booking" className="btn-outline">
              Start a Booking
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
