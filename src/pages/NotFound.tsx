import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <section className="min-h-[82vh] flex items-center bg-gradient-to-br from-azure-50 via-white to-gold-50/70 pt-24 pb-16">
      <div className="container-page text-center max-w-xl">
        <span className="eyebrow">404 Error</span>
        <p className="mt-4 font-display font-extrabold text-[84px] sm:text-[110px] leading-none text-azure-600">
          404
        </p>

        <h1 className="mt-4 font-display font-extrabold text-[30px] sm:text-[38px] text-ink">
          This trail doesn't exist
        </h1>

        <p className="mt-4 text-[16px] text-ink-muted leading-relaxed">
          The page you're looking for may have moved or never existed. Let's get you back on route.
        </p>

        <div className="mt-8 flex flex-wrap justify-center gap-3.5">
          <Link to="/" className="btn-primary">
            <ArrowLeft size={14} /> Back to Home
          </Link>
          <Link to="/packages" className="btn-outline">
            Browse Packages
          </Link>
        </div>
      </div>
    </section>
  );
}
