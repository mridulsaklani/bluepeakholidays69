import { useState, type FormEvent, type ReactNode } from "react";
import { useSearchParams } from "react-router-dom";
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  ArrowRight,
  CheckCircle2,
  AlertCircle,
  MessageCircle,
  Copy,
} from "lucide-react";
import PageHero from "../components/PageHero";
import { siteConfig, whatsappHref } from "../lib/siteConfig";
import { travelAssets } from "../lib/img";
import { useTrips } from "../context/tripContextCore";

type Status = "idle" | "sending" | "sent" | "error";

export default function Contact() {
  const [searchParams] = useSearchParams();
  const prefill = searchParams.get("package") || "";
  const [status, setStatus] = useState<Status>("idle");
  const { showToast } = useTrips();

  const copyValue = async (text: string, label: string) => {
    try {
      await navigator.clipboard.writeText(text);
      showToast(`${label} copied to clipboard`);
    } catch {
      // Ignore if clipboard API blocked
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formEl = e.currentTarget;
    const data = new FormData(formEl);
    const get = (k: string) => String(data.get(k) || "");

    if (siteConfig.web3FormsAccessKey) {
      setStatus("sending");
      try {
        const res = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            access_key: siteConfig.web3FormsAccessKey,
            subject: `New enquiry from ${siteConfig.name} website`,
            from_name: siteConfig.name,
            name: get("name"),
            email: get("email"),
            phone: get("phone"),
            interested_in: get("interest"),
            message: get("message"),
          }),
        });
        const result = await res.json();
        if (result.success) {
          setStatus("sent");
          formEl.reset();
        } else setStatus("error");
      } catch {
        setStatus("error");
      }
      return;
    }

    const body = [
      `Name: ${get("name")}`,
      `Email: ${get("email")}`,
      `Phone: ${get("phone")}`,
      get("interest") ? `Interested in: ${get("interest")}` : "",
      "",
      get("message"),
    ]
      .filter(Boolean)
      .join("\n");

    window.location.href = `mailto:${siteConfig.contact.email}?subject=${encodeURIComponent(
      `New enquiry from ${get("name") || "website visitor"}`
    )}&body=${encodeURIComponent(body)}`;
    setStatus("sent");
    formEl.reset();
  };

  return (
    <>
      <PageHero
        image={travelAssets.rajasthan}
        eyebrow="Let's plan something"
        title="Get in touch"
        description="Tell us roughly where and when, and a planner will follow up — usually within one business day."
        crumbs={[{ label: "Contact" }]}
      />

      {/* QUICK CONTACT STRIP */}
      <section className="border-b border-slate-100 bg-white">
        <div className="container-page py-6 grid sm:grid-cols-3 gap-4">
          <QuickCard
            icon={<Phone size={20} strokeWidth={1.8} />}
            label="Call us"
            value={siteConfig.contact.phoneDisplay}
            href={`tel:${siteConfig.contact.phoneHref}`}
          />
          <QuickCard
            icon={<Mail size={20} strokeWidth={1.8} />}
            label="Email us"
            value={siteConfig.contact.email}
            href={`mailto:${siteConfig.contact.email}`}
          />
          <QuickCard
            icon={<MessageCircle size={20} strokeWidth={1.8} />}
            label="WhatsApp"
            value="Message a planner directly"
            href={whatsappHref("Hi! I'd like to plan a trip.")}
            external
          />
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-white">
        <div className="container-page grid lg:grid-cols-[1.15fr_1fr] gap-12 lg:gap-16 items-start">
          <div>
            <p className="eyebrow">Send a message</p>
            <h2 className="mt-3.5 font-display font-extrabold text-[30px] sm:text-[36px] text-ink">
              Tell us about your trip
            </h2>

            <form onSubmit={handleSubmit} className="mt-8 space-y-5">
              <div className="grid sm:grid-cols-2 gap-5">
                <Field label="Full name" name="name" required placeholder="Aditi Sharma" />
                <Field label="Phone" name="phone" required placeholder="+91 98765 43210" type="tel" />
              </div>
              <Field label="Email" name="email" required placeholder="you@email.com" type="email" />
              <Field
                label="Interested in"
                name="interest"
                placeholder="e.g. Ladakh Expedition, or 'not sure yet'"
                defaultValue={prefill}
              />
              <div>
                <label className="field-label" htmlFor="message">Message</label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  required
                  placeholder="Rough dates, number of travellers, anything you already know you want..."
                  defaultValue={prefill ? `Hi, I'd like more information about the ${prefill} package.` : ""}
                  className="field resize-none"
                />
              </div>

              <button type="submit" disabled={status === "sending"} className="btn-primary disabled:opacity-60">
                {status === "sending" ? "Sending..." : <>Send Enquiry <ArrowRight size={14} /></>}
              </button>

              {status === "sent" && (
                <div className="flex items-start gap-3 p-4 bg-azure-50 border border-azure-200 rounded-2xl text-[14px] text-azure-800">
                  <CheckCircle2 size={18} className="text-azure-600 shrink-0 mt-0.5" />
                  <span>Thanks — your message is ready. A planner will follow up within one business day.</span>
                </div>
              )}
              {status === "error" && (
                <div className="flex items-start gap-3 p-4 bg-azure-50 border border-azure-200 rounded-2xl text-[14px] text-azure-700">
                  <AlertCircle size={18} className="shrink-0 mt-0.5" />
                  <span>Something went wrong — please email us directly at {siteConfig.contact.email}.</span>
                </div>
              )}
            </form>
          </div>

          <div>
            <div className="border border-slate-200 rounded-3xl bg-mist-100 p-7 sm:p-8 space-y-6 shadow-card">
              <InfoRow icon={<MapPin size={17} />} label={siteConfig.contact.officeName}>
                {siteConfig.contact.addressLines.map((l) => (
                  <span key={l} className="block">{l}</span>
                ))}
              </InfoRow>

              <InfoRow icon={<Clock size={17} />} label="Office hours">
                {siteConfig.contact.hours.map((h) => (
                  <span key={h.label} className="block">{h.label}: {h.value}</span>
                ))}
              </InfoRow>

              <InfoRow icon={<Phone size={17} />} label="Phone">
                <div className="flex items-center justify-between gap-3">
                  <a href={`tel:${siteConfig.contact.phoneHref}`} className="hover:text-azure-600 transition-colors">
                    {siteConfig.contact.phoneDisplay}
                  </a>
                  <button
                    type="button"
                    onClick={() => copyValue(siteConfig.contact.phoneDisplay, "Phone number")}
                    aria-label="Copy phone number"
                    className="text-ink-light hover:text-ink p-1"
                  >
                    <Copy size={14} />
                  </button>
                </div>
              </InfoRow>

              <InfoRow icon={<Mail size={17} />} label="Email">
                <div className="flex items-center justify-between gap-3">
                  <a href={`mailto:${siteConfig.contact.email}`} className="hover:text-azure-600 transition-colors break-words">
                    {siteConfig.contact.email}
                  </a>
                  <button
                    type="button"
                    onClick={() => copyValue(siteConfig.contact.email, "Email address")}
                    aria-label="Copy email address"
                    className="text-ink-light hover:text-ink p-1 shrink-0"
                  >
                    <Copy size={14} />
                  </button>
                </div>
              </InfoRow>
            </div>

            <div className="mt-6 overflow-hidden rounded-3xl border border-slate-200 aspect-[4/3] bg-slate-100 shadow-card">
              <iframe
                title="Office location map"
                src={siteConfig.contact.mapEmbedSrc}
                className="w-full h-full"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

function QuickCard({
  icon,
  label,
  value,
  href,
  external,
}: {
  icon: ReactNode;
  label: string;
  value: string;
  href: string;
  external?: boolean;
}) {
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
      className="group flex items-center gap-4 p-5 rounded-2xl bg-mist-100 border border-slate-200/70 hover:bg-white hover:border-azure-300 hover:shadow-card transition-all"
    >
      <span className="w-12 h-12 rounded-2xl bg-white border border-slate-200 text-azure-600 flex items-center justify-center shrink-0 group-hover:bg-azure-600 group-hover:text-white group-hover:border-azure-600 transition-colors">
        {icon}
      </span>
      <span className="min-w-0">
        <span className="block text-[11.5px] font-semibold text-ink-light">{label}</span>
        <span className="block text-[15px] font-semibold text-ink mt-0.5 truncate">{value}</span>
      </span>
    </a>
  );
}

function Field({
  label,
  name,
  required,
  placeholder,
  type = "text",
  defaultValue,
}: {
  label: string;
  name: string;
  required?: boolean;
  placeholder?: string;
  type?: string;
  defaultValue?: string;
}) {
  return (
    <div>
      <label className="field-label" htmlFor={name}>{label}</label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        placeholder={placeholder}
        defaultValue={defaultValue}
        className="field"
      />
    </div>
  );
}

function InfoRow({ icon, label, children }: { icon: ReactNode; label: string; children: ReactNode }) {
  return (
    <div className="flex gap-3.5">
      <span className="text-azure-600 shrink-0 mt-0.5">{icon}</span>
      <div className="flex-1 min-w-0">
        <p className="text-[11.5px] font-bold uppercase tracking-[0.08em] text-ink-light">{label}</p>
        <div className="text-[15px] text-ink mt-1 leading-relaxed">{children}</div>
      </div>
    </div>
  );
}
