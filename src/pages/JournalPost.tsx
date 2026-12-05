import { useEffect, useState } from "react";
import { useParams, Link, Navigate } from "react-router-dom";
import { Clock, User, ArrowLeft, ArrowRight, Share2 } from "lucide-react";
import PageHero from "../components/PageHero";
import { getPostBySlug, posts } from "../data/content";
import { useTrips } from "../context/tripContextCore";

export default function JournalPost() {
  const { slug } = useParams();
  const post = slug ? getPostBySlug(slug) : undefined;
  const [progress, setProgress] = useState(0);
  const { showToast } = useTrips();

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const total = doc.scrollHeight - doc.clientHeight;
      if (total <= 0) return setProgress(0);
      setProgress(Math.min(100, Math.max(0, (window.scrollY / total) * 100)));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [slug]);

  if (!post) return <Navigate to="/journal" replace />;

  const more = posts.filter((p) => p.slug !== post.slug).slice(0, 3);
  const headings = post.body.filter((s) => Boolean(s.heading));

  const shareArticle = async () => {
    const url = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({ title: post.title, text: post.excerpt, url });
        return;
      } catch {
        // Fallback to clipboard
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      showToast("Article link copied");
    } catch {
      // Ignore
    }
  };

  return (
    <>
      <div
        aria-hidden="true"
        className="fixed top-0 left-0 h-[3px] bg-gradient-to-r from-gold-400 to-azure-600 z-[55] transition-[width] duration-150"
        style={{ width: `${progress}%` }}
      />

      <PageHero
        image={post.cover}
        eyebrow={post.category}
        title={post.title}
        crumbs={[{ label: "Journal", to: "/journal" }, { label: post.category }]}
      />

      <article className="py-14 sm:py-20 bg-white">
        <div className="container-page max-w-3xl">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-slate-100 text-[13.5px] text-ink-light">
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
              <span className="flex items-center gap-2 font-medium text-ink"><User size={14} className="text-azure-600" /> {post.author}</span>
              <span className="flex items-center gap-2"><Clock size={14} className="text-gold-600" /> {post.readTime}</span>
              <span>{post.date}</span>
            </div>
            <button
              type="button"
              onClick={shareArticle}
              className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 hover:bg-azure-50 hover:text-azure-600 px-3.5 py-1.5 text-[12.5px] font-semibold text-ink transition-colors"
            >
              <Share2 size={13} /> Share
            </button>
          </div>

          <p className="mt-8 font-display font-semibold text-[21px] sm:text-[24px] leading-[1.5] text-ink">
            {post.excerpt}
          </p>

          {headings.length > 1 && (
            <div className="mt-8 bg-mist-100 border border-slate-200/80 rounded-2xl p-6">
              <p className="text-[12px] font-bold uppercase tracking-[0.08em] text-azure-600 mb-3">In this guide</p>
              <ul className="space-y-2">
                {headings.map((s, idx) => (
                  <li key={idx}>
                    <a
                      href={`#section-${idx}`}
                      className="text-[14.5px] font-medium text-ink hover:text-azure-600 transition-colors inline-flex items-center gap-2.5"
                    >
                      <span className="w-2 h-2 rounded-full bg-gold-500 shrink-0" />
                      {s.heading}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="mt-10 space-y-8">
            {post.body.map((section, i) => {
              const headingIdx = section.heading
                ? headings.findIndex((h) => h.heading === section.heading)
                : -1;
              return (
                <section key={i} id={headingIdx >= 0 ? `section-${headingIdx}` : undefined} className="scroll-mt-28">
                  {section.heading && (
                    <h2 className="font-display font-bold text-[24px] text-ink mb-3.5 mt-4">{section.heading}</h2>
                  )}
                  <div className="space-y-4">
                    {section.paragraphs.map((p) => (
                      <p key={p} className="text-[16px] leading-[1.85] text-ink-muted">
                        {p}
                      </p>
                    ))}
                  </div>
                </section>
              );
            })}
          </div>

          <div className="mt-14 pt-8 border-t border-slate-100 flex flex-wrap items-center justify-between gap-6">
            <Link to="/journal" className="link-more">
              <ArrowLeft size={14} /> All articles
            </Link>
            <div className="flex flex-wrap gap-3">
              <Link to="/packages" className="btn-outline !py-2.5">
                Browse Journeys
              </Link>
              <Link to="/contact" className="btn-primary !py-2.5">
                Talk to a Planner
              </Link>
            </div>
          </div>
        </div>
      </article>

      <section className="py-16 sm:py-20 bg-mist-100">
        <div className="container-page">
          <h2 className="font-display font-bold text-[28px] text-ink text-center">Keep reading</h2>

          <div className="mt-10 grid sm:grid-cols-3 gap-6 sm:gap-7">
            {more.map((p) => (
              <Link key={p.slug} to={`/journal/${p.slug}`} className="card-hover group bg-white border border-slate-200/80 rounded-2xl overflow-hidden p-2.5 shadow-card">
                <div className="overflow-hidden rounded-xl aspect-[4/3]">
                  <img src={p.cover} alt={p.title} loading="lazy" className="card-img" />
                </div>
                <div className="p-3.5">
                  <span className="eyebrow">{p.category}</span>
                  <h3 className="mt-2.5 font-display font-bold text-[18px] leading-snug text-ink group-hover:text-azure-600 transition-colors">
                    {p.title}
                  </h3>
                  <span className="link-more mt-3">
                    Read <ArrowRight size={13} />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
