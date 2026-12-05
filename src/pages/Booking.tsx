import { useState, type FormEvent } from "react";
import { useSearchParams, Link } from "react-router-dom";
import {
  Check,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  AlertCircle,
  Phone,
  Mail,
  ShieldCheck,
  Clock3,
  MessageCircle,
  Minus,
  Plus,
} from "lucide-react";
import PageHero from "../components/PageHero";
import { packages } from "../data/packages";
import { destinations } from "../data/destinations";
import { siteConfig, whatsappHref } from "../lib/siteConfig";
import { travelAssets } from "../lib/img";

type Status = "idle" | "sending" | "sent" | "error";

const steps = ["Your trip", "Travellers & dates", "Your details"];

const durationPresets = ["4–5 days", "6–7 days", "8–10 days", "10+ days", "Flexible"];

const budgets = [
  "Under ₹25,000 pp",
  "₹25,000 – ₹50,000 pp",
  "₹50,000 – ₹1,00,000 pp",
  "Over ₹1,00,000 pp",
  "Not sure yet",
];

export default function Booking() {
  const [params] = useSearchParams();
  const [step, setStep] = useState(0);
  const [status, setStatus] = useState<Status>("idle");
  const [flexibleDates, setFlexibleDates] = useState(false);

  const initialTrip =
    params.get("package") || params.get("offer") || params.get("destination") || "";
  const initialType =
    params.get("type") === "Join a group departure"
      ? "Join a group departure"
      : "Private trip";
  const initialAdults = Math.min(12, Math.max(1, Number(params.get("adults")) || 2));
  const initialChildren = Math.min(8, Math.max(0, Number(params.get("children")) || 0));

  const [form, setForm] = useState({
    trip: initialTrip,
    tripType: initialType,
    adults: initialAdults,
    children: initialChildren,
    startDate: "",
    duration: "",
    budget: "",
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const setField = <K extends keyof typeof form>(key: K, value: (typeof form)[K]) =>
    setForm((f) => ({ ...f, [key]: value }));

  const today = new Date().toISOString().split("T")[0];

  const canAdvance =
    step === 0
      ? form.trip.trim().length > 0
      : step === 1
      ? flexibleDates || form.startDate.length > 0
      : true;

  const summaryText = [
    `Trip / destination: ${form.trip}`,
    `Trip type: ${form.tripType}`,
    `Travellers: ${form.adults} adult(s), ${form.children} child(ren)`,
    `Preferred start: ${flexibleDates ? "Flexible dates" : form.startDate || "Not specified"}`,
    form.duration ? `Duration: ${form.duration}` : "",
    form.budget ? `Budget: ${form.budget}` : "",
    form.name ? `Name: ${form.name}` : "",
    form.email ? `Email: ${form.email}` : "",
    form.phone ? `Phone: ${form.phone}` : "",
    form.message ? `\nNotes: ${form.message}` : "",
  ]
    .filter(Boolean)
    .join("\n");

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    if (siteConfig.web3FormsAccessKey) {
      setStatus("sending");
      try {
        const res = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            access_key: siteConfig.web3FormsAccessKey,
            subject: `New booking enquiry — ${form.trip}`,
            from_name: siteConfig.name,
            ...form,
            startDate: flexibleDates ? "Flexible dates" : form.startDate,
          }),
        });
        const result = await res.json();
        if (result.success) setStatus("sent");
        else setStatus("error");
      } catch {
        setStatus("error");
      }
      return;
    }

    window.location.href = `mailto:${siteConfig.contact.email}?subject=${encodeURIComponent(
      `Booking enquiry — ${form.trip}`
    )}&body=${encodeURIComponent(summaryText)}`;
    setStatus("sent");
  };

  if (status === "sent") {
    return (
      <>
        <PageHero
          image={travelAssets.himachalOne}
          eyebrow="Enquiry received"
          title="Thank you — we'll be in touch"
          crumbs={[{ label: "Booking" }]}
        />
        <section className="py-20 bg-white">
          <div className="container-page max-w-xl text-center">
            <CheckCircle2 size={48} className="mx-auto text-azure-600" strokeWidth={1.6} />
            <h2 className="mt-6 font-display font-bold text-[30px] text-ink">
              Your enquiry is on its way
            </h2>
            <p className="mt-4 text-[15.5px] leading-relaxed text-ink-muted">
              A planner will call you back, usually within one business day, to confirm details and
              send a written itinerary. Nothing is charged until you've seen and agreed to it.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Link to="/packages" className="btn-primary">Browse More Packages</Link>
              <Link to="/" className="btn-outline">Back to Home</Link>
            </div>
          </div>
        </section>
      </>
    );
  }

  return (
    <>
      <PageHero
        image={travelAssets.himachal}
        eyebrow="Start planning"
        title="Book your journey"
        description="Three short steps. No payment required — this is an enquiry, and a planner follows up personally."
        crumbs={[{ label: "Booking" }]}
      />

      <section className="py-14 sm:py-20 bg-white">
        <div className="container-page grid lg:grid-cols-[1fr_350px] gap-12 lg:gap-16 items-start">
          <div>
            {/* Progress pill stepper */}
            <ol className="flex items-center gap-2 sm:gap-4 mb-10">
              {steps.map((label, i) => {
                const canJump = i < step;
                return (
                  <li key={label} className="flex items-center gap-2 sm:gap-4 flex-1 last:flex-none">
                    <button
                      type="button"
                      disabled={!canJump}
                      onClick={() => canJump && setStep(i)}
                      className={`flex items-center gap-2.5 text-left ${
                        canJump ? "cursor-pointer group" : "cursor-default"
                      }`}
                    >
                      <span
                        className={`w-9 h-9 rounded-full flex items-center justify-center text-[13px] font-bold shrink-0 transition-colors ${
                          i < step
                            ? "bg-azure-600 text-white group-hover:bg-azure-700"
                            : i === step
                            ? "bg-ink text-white"
                            : "border border-slate-200 bg-slate-50 text-ink-light"
                        }`}
                      >
                        {i < step ? <Check size={15} strokeWidth={2.5} /> : i + 1}
                      </span>
                      <span
                        className={`hidden sm:block text-[13px] font-semibold ${
                          i <= step ? "text-ink" : "text-ink-light"
                        }`}
                      >
                        {label}
                      </span>
                    </button>
                    {i < steps.length - 1 && (
                      <span className={`h-0.5 flex-1 rounded-full ${i < step ? "bg-azure-500" : "bg-slate-200"}`} />
                    )}
                  </li>
                );
              })}
            </ol>

            <form onSubmit={handleSubmit}>
              {/* STEP 1 */}
              {step === 0 && (
                <div className="space-y-7 animate-fadeUp">
                  <div>
                    <label className="field-label" htmlFor="trip">Which trip or destination?</label>
                    <input
                      id="trip"
                      list="trip-options"
                      className="field"
                      placeholder="e.g. Ladakh High-Altitude Expedition, or 'somewhere in the mountains'"
                      value={form.trip}
                      onChange={(e) => setField("trip", e.target.value)}
                    />
                    <datalist id="trip-options">
                      {packages.map((p) => (
                        <option key={p.slug} value={p.name} />
                      ))}
                      {destinations.map((d) => (
                        <option key={d.slug} value={d.name} />
                      ))}
                    </datalist>
                    <p className="mt-2 text-[13px] text-ink-light">
                      Not decided? Pick a suggestion below or describe roughly what you're after.
                    </p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {["Spiti Valley Off-Road", "Kashmir Paradise", "Ladakh High-Altitude Expedition", "Kerala Backwaters & Hills"].map(
                        (quick) => (
                          <button
                            key={quick}
                            type="button"
                            onClick={() => setField("trip", quick)}
                            className={`text-[12.5px] font-medium px-3.5 py-1.5 rounded-full border transition-colors ${
                              form.trip === quick
                                ? "bg-azure-50 border-azure-500 text-azure-700"
                                : "bg-white border-slate-200 text-ink-muted hover:border-azure-400"
                            }`}
                          >
                            {quick}
                          </button>
                        )
                      )}
                    </div>
                  </div>

                  <fieldset>
                    <legend className="field-label">Trip type</legend>
                    <div className="grid sm:grid-cols-2 gap-3.5">
                      {[
                        { title: "Private trip", sub: "Your own dates, your own group" },
                        { title: "Join a group departure", sub: "Fixed dates, capped at 10–12" },
                      ].map((t) => (
                        <label
                          key={t.title}
                          className={`flex items-start gap-3 border rounded-2xl px-5 py-4 cursor-pointer transition-all ${
                            form.tripType === t.title
                              ? "border-azure-500 bg-azure-50/70 shadow-sm"
                              : "border-slate-200 bg-white hover:border-slate-300"
                          }`}
                        >
                          <input
                            type="radio"
                            name="tripType"
                            value={t.title}
                            checked={form.tripType === t.title}
                            onChange={(e) => setField("tripType", e.target.value)}
                            className="accent-azure-600 mt-1"
                          />
                          <span>
                            <span className="block text-[14.5px] text-ink font-semibold">{t.title}</span>
                            <span className="block text-[12.5px] text-ink-light mt-0.5">{t.sub}</span>
                          </span>
                        </label>
                      ))}
                    </div>
                  </fieldset>
                </div>
              )}

              {/* STEP 2 */}
              {step === 1 && (
                <div className="space-y-7 animate-fadeUp">
                  <div className="grid sm:grid-cols-2 gap-5">
                    <TravellerStepper
                      label="Adults"
                      value={form.adults}
                      min={1}
                      max={20}
                      onChange={(n) => setField("adults", n)}
                    />
                    <TravellerStepper
                      label="Children (under 12)"
                      value={form.children}
                      min={0}
                      max={12}
                      onChange={(n) => setField("children", n)}
                    />
                  </div>

                  <div className="grid sm:grid-cols-2 gap-5 items-start">
                    <div>
                      <label className="field-label" htmlFor="startDate">Preferred start date</label>
                      <input
                        id="startDate"
                        type="date"
                        min={today}
                        disabled={flexibleDates}
                        className="field disabled:bg-slate-100 disabled:opacity-60"
                        value={form.startDate}
                        onChange={(e) => setField("startDate", e.target.value)}
                      />
                      <label className="mt-2.5 inline-flex items-center gap-2 text-[13px] text-ink-muted cursor-pointer">
                        <input
                          type="checkbox"
                          checked={flexibleDates}
                          onChange={(e) => setFlexibleDates(e.target.checked)}
                          className="accent-azure-600"
                        />
                        My dates are flexible / not decided yet
                      </label>
                    </div>

                    <div>
                      <label className="field-label" htmlFor="duration">Rough duration</label>
                      <input
                        id="duration"
                        className="field"
                        placeholder="e.g. 6–8 days"
                        value={form.duration}
                        onChange={(e) => setField("duration", e.target.value)}
                      />
                      <div className="mt-2.5 flex flex-wrap gap-1.5">
                        {durationPresets.map((d) => (
                          <button
                            key={d}
                            type="button"
                            onClick={() => setField("duration", d)}
                            className={`text-[12px] font-medium px-3 py-1 rounded-full border transition-colors ${
                              form.duration === d
                                ? "bg-azure-50 border-azure-500 text-azure-700"
                                : "bg-white border-slate-200 text-ink-muted hover:border-azure-400"
                            }`}
                          >
                            {d}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  <fieldset>
                    <legend className="field-label">Budget per person (optional)</legend>
                    <div className="flex flex-wrap gap-2">
                      {budgets.map((b) => (
                        <button
                          key={b}
                          type="button"
                          onClick={() => setField("budget", form.budget === b ? "" : b)}
                          className={`text-[13.5px] font-medium px-4 py-2 border rounded-full transition-colors ${
                            form.budget === b
                              ? "border-azure-500 bg-azure-50 text-azure-700"
                              : "border-slate-200 bg-white text-ink-muted hover:border-slate-300"
                          }`}
                        >
                          {b}
                        </button>
                      ))}
                    </div>
                  </fieldset>
                </div>
              )}

              {/* STEP 3 */}
              {step === 2 && (
                <div className="space-y-5 animate-fadeUp">
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="field-label" htmlFor="name">Full name</label>
                      <input
                        id="name"
                        required
                        className="field"
                        placeholder="Aditi Sharma"
                        value={form.name}
                        onChange={(e) => setField("name", e.target.value)}
                      />
                    </div>
                    <div>
                      <label className="field-label" htmlFor="phone">Phone</label>
                      <input
                        id="phone"
                        required
                        type="tel"
                        className="field"
                        placeholder="+91 98765 43210"
                        value={form.phone}
                        onChange={(e) => setField("phone", e.target.value)}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="field-label" htmlFor="email">Email</label>
                    <input
                      id="email"
                      required
                      type="email"
                      className="field"
                      placeholder="you@email.com"
                      value={form.email}
                      onChange={(e) => setField("email", e.target.value)}
                    />
                  </div>

                  <div>
                    <label className="field-label" htmlFor="message">Anything else we should know?</label>
                    <textarea
                      id="message"
                      rows={4}
                      className="field resize-none"
                      placeholder="Dietary requirements, mobility needs, celebrating something, or what you'd most like out of the trip..."
                      value={form.message}
                      onChange={(e) => setField("message", e.target.value)}
                    />
                  </div>

                  <div className="border border-slate-200 bg-mist-100 rounded-2xl p-6 mt-2">
                    <div className="flex items-center justify-between mb-4">
                      <p className="text-[12px] font-bold uppercase tracking-[0.08em] text-azure-600">Your enquiry summary</p>
                      <button
                        type="button"
                        onClick={() => setStep(0)}
                        className="text-[12.5px] font-semibold text-azure-600 hover:text-azure-700"
                      >
                        Edit details
                      </button>
                    </div>
                    <dl className="space-y-2 text-[14px]">
                      <SummaryRow label="Trip" value={form.trip || "—"} />
                      <SummaryRow label="Type" value={form.tripType} />
                      <SummaryRow
                        label="Travellers"
                        value={`${form.adults} adult(s), ${form.children} child(ren)`}
                      />
                      <SummaryRow
                        label="Start"
                        value={flexibleDates ? "Flexible dates" : form.startDate || "—"}
                      />
                      {form.duration && <SummaryRow label="Duration" value={form.duration} />}
                      {form.budget && <SummaryRow label="Budget" value={form.budget} />}
                    </dl>
                  </div>

                  {status === "error" && (
                    <p className="flex items-center gap-2 text-[14px] text-azure-700">
                      <AlertCircle size={17} /> Something went wrong — please email us directly at{" "}
                      {siteConfig.contact.email}.
                    </p>
                  )}
                </div>
              )}

              {/* Navigation */}
              <div className="flex flex-wrap items-center justify-between gap-4 mt-10 pt-8 border-t border-slate-100">
                {step > 0 ? (
                  <button type="button" onClick={() => setStep(step - 1)} className="link-more">
                    <ArrowLeft size={14} /> Back
                  </button>
                ) : (
                  <span />
                )}

                {step < steps.length - 1 ? (
                  <button
                    type="button"
                    onClick={() => canAdvance && setStep(step + 1)}
                    disabled={!canAdvance}
                    className="btn-primary disabled:opacity-40 disabled:cursor-not-allowed"
                  >
                    Continue <ArrowRight size={14} />
                  </button>
                ) : (
                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      href={whatsappHref(`Hi! I'd like to enquire about this trip:\n\n${summaryText}`)}
                      target="_blank"
                      rel="noreferrer"
                      className="btn-outline"
                    >
                      <MessageCircle size={15} /> Send via WhatsApp
                    </a>
                    <button
                      type="submit"
                      disabled={status === "sending"}
                      className="btn-primary disabled:opacity-60"
                    >
                      {status === "sending" ? "Sending..." : <>Send Enquiry <ArrowRight size={14} /></>}
                    </button>
                  </div>
                )}
              </div>
            </form>
          </div>

          <aside className="border border-slate-200 rounded-3xl bg-mist-100 p-7 sm:p-8 space-y-6 lg:sticky lg:top-28 shadow-card">
            <h2 className="font-display font-bold text-[20px] text-ink">What happens next</h2>

            {[
              { icon: Clock3, title: "We call you back", body: "Usually within one business day, at a time that suits you." },
              { icon: ShieldCheck, title: "Nothing is charged", body: "You'll see a written itinerary and a full price before any payment." },
              { icon: Check, title: "You can change it", body: "The first itinerary is a starting point. Most get adjusted at least once." },
            ].map((s) => (
              <div key={s.title} className="flex gap-3.5">
                <span className="w-9 h-9 rounded-full bg-white border border-slate-200 flex items-center justify-center shrink-0 text-azure-600">
                  <s.icon size={16} strokeWidth={2} />
                </span>
                <div>
                  <p className="text-[14.5px] text-ink font-semibold">{s.title}</p>
                  <p className="text-[13.5px] text-ink-muted mt-0.5 leading-relaxed">{s.body}</p>
                </div>
              </div>
            ))}

            <div className="border-t border-slate-200 pt-6 space-y-3">
              <p className="text-[13px] font-semibold text-ink-light">Prefer to talk?</p>
              <a
                href={`tel:${siteConfig.contact.phoneHref}`}
                className="flex items-center gap-2.5 text-[14.5px] font-medium text-ink hover:text-azure-600 transition-colors"
              >
                <Phone size={15} className="text-gold-600" /> {siteConfig.contact.phoneDisplay}
              </a>
              <a
                href={`mailto:${siteConfig.contact.email}`}
                className="flex items-center gap-2.5 text-[14.5px] font-medium text-ink hover:text-azure-600 transition-colors break-words"
              >
                <Mail size={15} className="text-azure-600 shrink-0" /> {siteConfig.contact.email}
              </a>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}

function TravellerStepper({
  label,
  value,
  min,
  max,
  onChange,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  onChange: (n: number) => void;
}) {
  return (
    <div>
      <span className="field-label">{label}</span>
      <div className="flex items-center justify-between border border-slate-200 bg-white rounded-xl px-4 py-2.5">
        <button
          type="button"
          onClick={() => onChange(Math.max(min, value - 1))}
          disabled={value <= min}
          aria-label={`Decrease ${label}`}
          className="w-8 h-8 rounded-full border border-slate-200 flex items-center justify-center text-ink hover:bg-slate-50 disabled:opacity-35"
        >
          <Minus size={14} />
        </button>
        <span className="font-display font-bold text-[20px] text-ink tabular-nums leading-none">{value}</span>
        <button
          type="button"
          onClick={() => onChange(Math.min(max, value + 1))}
          disabled={value >= max}
          aria-label={`Increase ${label}`}
          className="w-8 h-8 rounded-full border border-slate-200 flex items-center justify-center text-ink hover:bg-slate-50 disabled:opacity-35"
        >
          <Plus size={14} />
        </button>
      </div>
    </div>
  );
}

function SummaryRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex gap-4">
      <dt className="text-ink-light w-24 shrink-0">{label}</dt>
      <dd className="text-ink font-medium">{value}</dd>
    </div>
  );
}
