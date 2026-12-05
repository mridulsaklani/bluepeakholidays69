import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import PageHero from "../components/PageHero";
import SectionHeading from "../components/SectionHeading";
import { travelAssets, avatar } from "../lib/img";
import logoImg from "../assets/logo.jpeg";

const milestones = [
  { year: "2013", title: "Two people and a spreadsheet", text: "Started booking Himachal road trips for friends of friends, out of a flat in Gurugram." },
  { year: "2016", title: "First fixed departures", text: "Opened a proper office and put together our first small-group departure calendar." },
  { year: "2019", title: "5,000 travellers", text: "Crossed five thousand travellers hosted, and added Ladakh, Spiti and the Andamans to the regular circuit." },
  { year: "2022", title: "Private, on your dates", text: "Introduced date-flexible private versions of every group itinerary on the site." },
  { year: "2026", title: "Sixty-plus routes", text: "Now running over sixty routes across India, with a growing international list." },
];

const team = [
  { name: "Aditi Rao", role: "Founder & Head of Itineraries", img: avatar(68, "women"), note: "Has driven the Spiti circuit eleven times and still argues it's best in September." },
  { name: "Rohan Bhatia", role: "Mountain & Adventure Lead", img: avatar(71, "men"), note: "Certified high-altitude guide; handles every Ladakh and Spiti departure personally." },
  { name: "Meera Iyer", role: "South & Southeast Asia Lead", img: avatar(29, "women"), note: "Grew up in Kochi. Plans the Kerala routes and most of our family itineraries." },
  { name: "Faisal Ahmed", role: "Operations & Logistics", img: avatar(84, "men"), note: "Permits, vehicles, ferries and the phone call you make when a road closes." },
];

const values = [
  { title: "Paced, not packed", body: "Fewer stops per day than most itineraries you'll find online. We'd rather you remember three places properly than photograph nine." },
  { title: "Priced honestly", body: "The number on a package page is what most travellers actually pay. Add-ons are optional, never hidden defaults nudged in at checkout." },
  { title: "Reachable mid-trip", body: "A direct line to the person who planned your trip, for the full duration — not a general helpline and a booking confirmation." },
  { title: "Local where it counts", body: "Drivers, guides and homestay hosts we've worked with for years, from the regions they're guiding you through." },
];

export default function About() {
  return (
    <>
      <PageHero
        image={travelAssets.himachal}
        eyebrow="Our story"
        title="We started this because our own trips kept turning out better than the ones we booked"
        crumbs={[{ label: "About" }]}
      />

      {/* STORY */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="container-page grid lg:grid-cols-[1.05fr_1fr] gap-12 lg:gap-16 items-center">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <img src={logoImg} alt="Blue Peak Holidays" className="w-12 h-12 rounded-full border border-slate-200 bg-[#F6F5F0] object-contain shadow-sm" />
              <span className="eyebrow">Since 2013</span>
            </div>
            <h2 className="mt-2 font-display font-extrabold text-[32px] sm:text-[40px] leading-[1.1] text-ink text-balance">
              Thirteen years of the same stubborn rule
            </h2>

            <div className="mt-6 space-y-5 text-[15.5px] leading-relaxed text-ink-muted">
              <p>
                It started as a favour. A friend wanted to do Manali properly rather than the
                three-day version the packages offered, and we put something together. Then their
                colleague asked. Then someone we'd never met called.
              </p>
              <p>
                The rule from that first trip still holds: nothing goes on sale until someone here
                has travelled it. It's slower than licensing itineraries from a wholesaler, and it's
                the reason we can tell you which viewpoint is worth the detour and which is a car
                park with a railing.
              </p>
              <p>
                We're a small team by design. Big enough to run sixty routes and handle permits,
                ferries and a closed road at short notice. Small enough that the person who planned
                your trip is the person who picks up when you call from it.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="overflow-hidden rounded-3xl aspect-[3/4] mt-10 shadow-card">
              <img src={travelAssets.spiti} alt="Spiti monastery" className="w-full h-full object-cover" />
            </div>
            <div className="overflow-hidden rounded-3xl aspect-[3/4] shadow-card">
              <img src={travelAssets.himachalTwo} alt="Mountain trail" className="w-full h-full object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* TIMELINE */}
      <section className="py-16 sm:py-24 bg-mist-100">
        <div className="container-page">
          <SectionHeading eyebrow="How we got here" title="A short timeline" />

          <ol className="mt-14 max-w-3xl mx-auto space-y-4">
            {milestones.map((m) => (
              <li key={m.year} className="bg-white border border-slate-200/80 rounded-2xl p-6 flex flex-col sm:flex-row sm:items-start gap-4 sm:gap-7 shadow-card">
                <span className="inline-flex items-center justify-center rounded-full bg-azure-50 border border-azure-200 text-azure-700 font-display font-bold text-[16px] px-4 py-1.5 shrink-0 self-start">
                  {m.year}
                </span>
                <div>
                  <h3 className="font-display font-bold text-[19px] text-ink">{m.title}</h3>
                  <p className="mt-1.5 text-[14.5px] leading-relaxed text-ink-muted">{m.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* VALUES */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="container-page">
          <SectionHeading
            eyebrow="What stays constant"
            title="Four things we don't compromise on"
          />

          <div className="mt-12 grid sm:grid-cols-2 gap-6 max-w-5xl mx-auto">
            {values.map((v, i) => (
              <div key={v.title} className="flex gap-5 bg-mist-100 border border-slate-200/80 rounded-2xl p-6">
                <span className="w-11 h-11 rounded-2xl bg-gradient-to-br from-azure-700 to-azure-500 text-white font-display font-bold text-[18px] flex items-center justify-center shrink-0">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="font-display font-bold text-[19px] text-ink">{v.title}</h3>
                  <p className="mt-2 text-[14.5px] leading-relaxed text-ink-muted">{v.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TEAM */}
      <section className="py-16 sm:py-24 bg-mist-100">
        <div className="container-page">
          <SectionHeading
            eyebrow="Behind the itineraries"
            title="A small team, mostly out of office"
          />

          <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((m) => (
              <div key={m.name} className="card-hover group bg-white border border-slate-200/80 rounded-2xl p-3.5 text-center shadow-card">
                <div className="overflow-hidden rounded-xl aspect-[4/4.6]">
                  <img src={m.img} alt={m.name} className="card-img" />
                </div>
                <div className="pt-4 pb-2 px-2">
                  <h3 className="font-display font-bold text-[19px] text-ink">{m.name}</h3>
                  <p className="text-[12px] font-semibold text-azure-600 mt-0.5">{m.role}</p>
                  <p className="mt-2.5 text-[13.5px] leading-relaxed text-ink-muted">{m.note}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="container-page">
          <div className="rounded-3xl bg-gradient-to-br from-azure-800 via-azure-700 to-azure-900 text-white p-10 sm:p-14 text-center shadow-lift">
            <h2 className="font-display font-extrabold text-[30px] sm:text-[38px] text-white max-w-2xl mx-auto text-balance">
              Have a route in mind we haven't listed yet?
            </h2>
            <p className="mt-4 text-[15.5px] text-slate-100/90 max-w-lg mx-auto">
              Most of what we run started as someone's specific request. Tell us yours.
            </p>
            <Link to="/contact" className="inline-flex items-center justify-center gap-2 rounded-full bg-white text-ink px-7 py-3.5 text-[14px] font-semibold mt-8 hover:bg-azure-50 transition-colors">
              Get in Touch <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
