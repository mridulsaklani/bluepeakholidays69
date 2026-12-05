import PageHero from "../components/PageHero";
import { travelAssets } from "../lib/img";
import { siteConfig } from "../lib/siteConfig";

type Section = { heading: string; paragraphs: string[]; list?: string[] };

function LegalPage({
  title,
  eyebrow,
  intro,
  sections,
  image,
}: {
  title: string;
  eyebrow: string;
  intro: string;
  sections: Section[];
  image: string;
}) {
  return (
    <>
      <PageHero image={image} eyebrow={eyebrow} title={title} crumbs={[{ label: title }]} />

      <section className="py-16 sm:py-20 bg-white">
        <div className="container-page max-w-3xl">
          <p className="text-[13px] font-medium text-ink-light">Last updated: 1 September 2026</p>

          <p className="mt-6 font-display font-semibold text-[21px] sm:text-[24px] leading-[1.5] text-ink">
            {intro}
          </p>

          <div className="mt-10 space-y-10">
            {sections.map((s) => (
              <section key={s.heading}>
                <h2 className="font-display font-bold text-[22px] text-ink mb-3">{s.heading}</h2>
                <div className="space-y-4">
                  {s.paragraphs.map((p) => (
                    <p key={p} className="text-[15.5px] leading-relaxed text-ink-muted">{p}</p>
                  ))}
                </div>
                {s.list && (
                  <ul className="mt-4 space-y-2.5">
                    {s.list.map((item) => (
                      <li key={item} className="flex gap-3 text-[15px] text-ink-muted leading-relaxed">
                        <span className="w-1.5 h-1.5 rounded-full bg-azure-500 shrink-0 mt-2" />
                        {item}
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>

          <div className="mt-14 pt-8 border-t border-slate-100">
            <p className="text-[14.5px] text-ink-muted leading-relaxed">
              Questions about this page? Write to{" "}
              <a href={`mailto:${siteConfig.contact.email}`} className="text-azure-600 font-semibold hover:text-azure-700 transition-colors">
                {siteConfig.contact.email}
              </a>
              .
            </p>
            <p className="mt-5 text-[13px] text-ink-light leading-relaxed">
              This is placeholder text for a demonstration website. It is not legal advice and has
              not been reviewed by a lawyer. Have a qualified professional draft or review your
              actual policies before you publish.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}

export function Privacy() {
  return (
    <LegalPage
      image={travelAssets.himachalThree}
      eyebrow="Legal"
      title="Privacy Policy"
      intro="We collect the minimum we need to plan your trip, we don't sell it to anyone, and you can ask us to delete it."
      sections={[
        {
          heading: "What we collect",
          paragraphs: ["When you make an enquiry or book a trip, we collect the details needed to plan and operate it."],
          list: [
            "Contact details — name, email address and phone number",
            "Trip details — destinations, dates, traveller numbers and preferences",
            "Identity documents where a permit or booking legally requires them",
            "Dietary, accessibility or medical information you choose to share with us",
          ],
        },
        {
          heading: "How we use it",
          paragraphs: [
            "Your information is used to respond to your enquiry, prepare an itinerary, make bookings on your behalf, and stay in contact during your trip.",
            "We share only what's necessary with the hotels, transport operators and permit authorities involved in your specific trip. We do not sell or rent your data to anyone.",
          ],
        },
        {
          heading: "Marketing",
          paragraphs: [
            "If you subscribe to our updates, we'll email you occasionally about new routes and seasonal offers. Every email has a one-click unsubscribe, and enquiring about a trip does not automatically subscribe you.",
          ],
        },
        {
          heading: "How long we keep it",
          paragraphs: [
            "Enquiry details are kept for two years. Booking records are kept for seven years to meet tax and accounting requirements. Identity documents collected for permits are deleted once the permit process is complete.",
          ],
        },
        {
          heading: "Your rights",
          paragraphs: ["You can ask us at any time to:"],
          list: [
            "Send you a copy of the information we hold about you",
            "Correct anything that's wrong or out of date",
            "Delete your information, where we're not legally required to keep it",
            "Stop sending you marketing emails",
          ],
        },
        {
          heading: "Cookies",
          paragraphs: [
            "This website uses only the cookies necessary for it to function. We do not run advertising trackers or third-party profiling cookies.",
          ],
        },
      ]}
    />
  );
}

export function Terms() {
  return (
    <LegalPage
      image={travelAssets.himachalTwo}
      eyebrow="Legal"
      title="Terms & Conditions"
      intro="The basis on which we plan, sell and operate trips — written to be read rather than skipped."
      sections={[
        {
          heading: "Bookings and confirmation",
          paragraphs: [
            "An enquiry is not a booking. Your trip is confirmed only when we've issued a written itinerary and invoice, and you've paid the deposit stated on it.",
            "Prices shown on this website are indicative and quoted per person on twin-sharing occupancy unless stated otherwise. The price on your invoice is the one that applies.",
          ],
        },
        {
          heading: "Payment",
          paragraphs: [
            "A deposit of 25% of the land package typically confirms your dates, with the balance due 21 days before departure. Peak-season and international trips may require a higher deposit, which we'll tell you before you commit.",
          ],
        },
        {
          heading: "Changes and cancellation by you",
          paragraphs: ["Cancellation charges are calculated from the date we receive written notice:"],
          list: [
            "More than 45 days before departure — full refund less any non-recoverable costs already paid to suppliers",
            "45 to 21 days before departure — deposit retained",
            "20 to 8 days before departure — 50% of the total trip cost",
            "Fewer than 8 days before departure, or no-show — 100% of the total trip cost",
          ],
        },
        {
          heading: "Changes and cancellation by us",
          paragraphs: [
            "We may need to alter an itinerary because of weather, road closures, permit changes or other circumstances beyond our control. Where this happens we'll provide the nearest reasonable alternative at no extra cost to you.",
            "If we cancel a fixed departure because it doesn't reach minimum numbers, you'll be offered an alternative date or a full refund of everything paid to us.",
          ],
        },
        {
          heading: "Travel insurance",
          paragraphs: [
            "We strongly recommend comprehensive travel insurance on every trip, and consider it essential for high-altitude and adventure itineraries. Insurance is the only thing that covers medical evacuation, which at altitude can be very expensive.",
          ],
        },
        {
          heading: "Your responsibilities",
          paragraphs: ["By booking with us, you confirm that you will:"],
          list: [
            "Hold a valid passport and any visas required for your trip",
            "Tell us about medical conditions that could affect your participation, particularly on high-altitude trips",
            "Follow reasonable instructions from guides and drivers, especially regarding safety",
            "Accept that mountain and remote-area travel carries inherent risk",
          ],
        },
        {
          heading: "Liability",
          paragraphs: [
            "We take reasonable care selecting the hotels, transport and activity operators we work with, and we remain responsible for the parts of the trip we operate directly. We are not liable for loss or injury caused by circumstances outside our reasonable control, including weather, natural events, road closures and acts of government.",
          ],
        },
        {
          heading: "Complaints",
          paragraphs: [
            "If something goes wrong during your trip, tell your trip coordinator immediately — most issues can be resolved on the spot. If a matter remains unresolved, write to us within 28 days of returning and we'll respond within 14 days.",
          ],
        },
      ]}
    />
  );
}
