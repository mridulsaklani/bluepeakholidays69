import { travelAssets } from "../lib/img";

// ---------------------------------------------------------------------------
// SPECIAL OFFERS
// ---------------------------------------------------------------------------
export type Offer = {
  id: string;
  title: string;
  image: string;
  validity: string;
  price: string;
  badge?: string;
  description: string;
  terms: string[];
};

export const offers: Offer[] = [
  {
    id: "early-bird-2027",
    title: "Early Bird — 20% Off Summer 2027",
    image: travelAssets.himachalOne,
    validity: "Book by 31 January 2027 · Travel Apr–Jun 2027",
    price: "20% off all Himalayan departures",
    badge: "Most popular",
    description:
      "Lock in next summer's Himalayan trips at this year's rates. Applies to Manali, Spiti, Ladakh and Sikkim departures, with a refundable deposit until 60 days before travel.",
    terms: [
      "Valid on bookings confirmed before 31 January 2027",
      "Applies to the land package only, not flights",
      "Deposit fully refundable up to 60 days before departure",
      "Cannot be combined with other running offers",
    ],
  },
  {
    id: "honeymoon-kashmir",
    title: "Kashmir Honeymoon — 6 Nights",
    image: travelAssets.kashmir,
    validity: "Travel 6 Jul – 18 Dec 2026",
    price: "₹58,400 per couple, all inclusive",
    description:
      "One night on a Dal Lake houseboat, a private candlelight dinner, the Gulmarg gondola and a full valley circuit through Pahalgam — with all transfers in a private vehicle.",
    terms: [
      "Per-couple price, inclusive of taxes",
      "Excludes airfare to and from Srinagar",
      "Blackout on long weekends and public holidays",
      "Subject to houseboat availability at time of booking",
    ],
  },
  {
    id: "family-kerala",
    title: "Kerala Family Package — Kids Stay Free",
    image: travelAssets.kerala,
    validity: "Travel Sep 2026 – Mar 2027",
    price: "From ₹27,900 per adult",
    description:
      "Two children under 12 stay free when sharing with parents across the full Kochi–Munnar–Alleppey circuit, including the overnight private houseboat.",
    terms: [
      "Maximum two children under 12 per booking",
      "Existing bedding only; extra beds chargeable",
      "Houseboat capacity limits apply",
      "Valid on the 6-day Kerala Backwaters & Hills itinerary",
    ],
  },
  {
    id: "group-of-six",
    title: "Group of Six — One Traveller Free",
    image: travelAssets.himachalTwo,
    validity: "Open-ended · All 2026–27 departures",
    price: "6 travel, 5 pay",
    description:
      "Book any private departure for six people and the sixth traveller's land package is on us. Works on every itinerary on the site, domestic or international.",
    terms: [
      "Applies to private departures only, not fixed group dates",
      "The free place covers the land package, not airfare or visas",
      "All six must book together on a single confirmation",
      "Free place is the lowest-priced occupancy in the group",
    ],
  },
  {
    id: "spiti-small-group",
    title: "Spiti Small-Group — ₹5,000 Off",
    image: travelAssets.spiti,
    validity: "Departures Jun – Sep 2026",
    price: "₹41,900 per person (from ₹46,900)",
    description:
      "A flat discount on our nine-day Spiti circuit for travellers joining the fixed small-group departures, capped at ten people per vehicle.",
    terms: [
      "Fixed departure dates only",
      "Minimum six travellers for the departure to run",
      "Includes all permits, camping and meals from day two",
      "Non-transferable between departure dates",
    ],
  },
  {
    id: "international-shoulder",
    title: "Shoulder Season — Bali & Thailand",
    image: travelAssets.bali,
    validity: "Travel May, Jun & Sep 2027",
    price: "15% off land packages",
    description:
      "Travel just outside peak season and take 15% off our Bali and Thailand itineraries — the same trips, fewer crowds, noticeably better hotel rates.",
    terms: [
      "Applies to the land package only",
      "Excludes international airfare and visa fees",
      "Selected travel months only",
      "Subject to availability at time of booking",
    ],
  },
];

// ---------------------------------------------------------------------------
// BLOG / TRAVEL JOURNAL
// ---------------------------------------------------------------------------
export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  cover: string;
  category: string;
  author: string;
  date: string;
  readTime: string;
  body: { heading?: string; paragraphs: string[] }[];
};

export const posts: Post[] = [
  {
    slug: "when-to-visit-spiti",
    title: "When to Visit Spiti — and When Not To",
    excerpt:
      "The window is narrower than most people expect, and the difference between June and September is bigger than the calendar suggests.",
    cover: travelAssets.spiti,
    category: "Planning",
    author: "Rohan Bhatia",
    date: "12 August 2026",
    readTime: "6 min read",
    body: [
      {
        paragraphs: [
          "Spiti has one of the shortest travel seasons in India. The Kunzum Pass, which links it to Manali, is typically open from early June to mid-October, and the road can shut on either side of that with little notice. Plan around the pass, not around your leave calendar.",
        ],
      },
      {
        heading: "June: green, busy, and the passes just opened",
        paragraphs: [
          "The first month of the season is when the valley is at its most photographed. Snowmelt is still running, the Chandratal road has usually just cleared, and the light is sharp.",
          "It's also the busiest. If you want Chandratal to yourself, this isn't the month for it.",
        ],
      },
      {
        heading: "July and August: the monsoon question",
        paragraphs: [
          "Spiti sits in a rain shadow, so it stays largely dry while the rest of Himachal is under monsoon. The catch is the approach road through Kinnaur, which is not in the rain shadow and is prone to landslides.",
          "We build a buffer day into every monsoon-season departure for exactly this reason. It's rarely needed, and hugely valuable when it is.",
        ],
      },
      {
        heading: "September: the one we'd pick",
        paragraphs: [
          "Clear skies, thinning crowds, and the barley harvest turning the terraced fields gold. Nights get cold — well below freezing at Chandratal — but the daytime light through September is the best of the year.",
        ],
      },
    ],
  },
  {
    slug: "altitude-sickness-guide",
    title: "A Practical Guide to Altitude, Without the Panic",
    excerpt:
      "Most altitude problems on a Ladakh or Spiti trip come down to itinerary design, not fitness. Here's what actually matters.",
    cover: travelAssets.ladakh,
    category: "Health & Safety",
    author: "Aditi Rao",
    date: "28 July 2026",
    readTime: "8 min read",
    body: [
      {
        paragraphs: [
          "Altitude affects fit and unfit travellers about equally, which surprises people. What reliably makes a difference is how fast you gain height and how much time your body gets to adjust.",
        ],
      },
      {
        heading: "The first 24 hours decide the trip",
        paragraphs: [
          "Leh sits at roughly 3,500 m. Flying in means going from sea level to that in under two hours, which is a bigger jump than any trek would give you. The single most useful thing you can do is nothing at all on day one.",
          "Every Ladakh itinerary we run treats the arrival day as a rest day. It looks like a wasted day on paper. It isn't.",
        ],
      },
      {
        heading: "Signs worth taking seriously",
        paragraphs: [
          "Mild headache, disturbed sleep and loss of appetite are common and usually settle. Persistent vomiting, confusion, breathlessness at rest, or a headache that doesn't respond to rest and fluids are different — those mean descending, promptly.",
          "This is general information for planning, not medical advice. If you have a heart or lung condition, or you're pregnant, talk to your doctor before booking a high-altitude trip.",
        ],
      },
      {
        heading: "What we carry",
        paragraphs: [
          "Oxygen on call in the vehicle, a driver-guide who has worked at altitude for years and knows what deterioration looks like, and itineraries with descent options built in. Not a substitute for acclimatisation, but a reasonable safety net.",
        ],
      },
    ],
  },
  {
    slug: "packing-for-the-himalayas",
    title: "What to Actually Pack for a Himalayan Trip",
    excerpt:
      "Layering beats bulk every time. A short, opinionated list based on what travellers most often wish they'd brought.",
    cover: travelAssets.himachalTwo,
    category: "Planning",
    author: "Meera Iyer",
    date: "3 July 2026",
    readTime: "5 min read",
    body: [
      {
        paragraphs: [
          "Mountain weather moves fast. The temperature swing between midday sun and 9 pm at 4,000 m can be twenty-five degrees, and no single garment handles that. Three thin layers beat one thick one.",
        ],
      },
      {
        heading: "The three layers",
        paragraphs: [
          "A thermal base layer, a fleece or down mid-layer, and a windproof outer shell. Between them these cover almost every condition you'll meet on a road-based Himalayan trip.",
          "Cotton is the one to avoid as a base layer — once it's damp it stays damp, and that's when cold becomes a problem.",
        ],
      },
      {
        heading: "Most commonly forgotten",
        paragraphs: [
          "Sunglasses with real UV protection — at altitude the glare off snow is punishing. High-factor sunscreen and lip balm, for the same reason. A power bank, because cold flattens phone batteries quickly. And more warm socks than you think.",
        ],
      },
    ],
  },
  {
    slug: "kerala-with-kids",
    title: "Kerala With Young Children: A Route That Works",
    excerpt:
      "Short drives, no altitude, and enough variety to keep everyone interested — why this is our most-recommended family trip.",
    cover: travelAssets.kerala,
    category: "Family Travel",
    author: "Meera Iyer",
    date: "19 June 2026",
    readTime: "5 min read",
    body: [
      {
        paragraphs: [
          "The question we get most from parents is how much driving is involved. In Kerala the answer is refreshingly little — the longest transfer on our standard circuit is under four hours, and most are closer to two.",
        ],
      },
      {
        heading: "Why the houseboat works so well",
        paragraphs: [
          "It solves the problem of children being bored in transit, because the transit is the activity. There's a deck, there's water on all sides, there's a cook making lunch, and there's nowhere anyone needs to be.",
          "It's also the part of the trip parents most often tell us they'd repeat.",
        ],
      },
      {
        heading: "What to adjust",
        paragraphs: [
          "We'd usually drop the Kathakali performance for under-sevens — it's long and the pace is slow — and add an extra night in Munnar instead, where there's space to run around.",
        ],
      },
    ],
  },
  {
    slug: "first-international-trip",
    title: "Planning a First International Trip From India",
    excerpt:
      "Visas, currency, connectivity and the small logistics that cause most of the stress — sorted before you fly.",
    cover: travelAssets.dubai,
    category: "Planning",
    author: "Aditi Rao",
    date: "5 June 2026",
    readTime: "7 min read",
    body: [
      {
        paragraphs: [
          "A first trip abroad is rarely difficult in the air — it's the fortnight before departure where things go wrong. Most of it comes down to documents and sequencing.",
        ],
      },
      {
        heading: "Start with the passport, not the flights",
        paragraphs: [
          "Most countries want at least six months of validity remaining from your date of entry. Check this before you book anything, because renewals take time and no airline will make an exception.",
        ],
      },
      {
        heading: "Visa types worth knowing",
        paragraphs: [
          "Thailand and Bali are straightforward for Indian passport holders, with visa-on-arrival or visa-exempt entry depending on current rules. The UAE needs a visa arranged in advance, which is usually handled alongside the booking.",
          "Rules change, so we confirm the current position for your nationality at the time of booking rather than relying on what was true last season.",
        ],
      },
      {
        heading: "Money and connectivity",
        paragraphs: [
          "Carry two cards from different networks and tell your bank you're travelling. A local eSIM is now cheaper and faster to set up than airport roaming in most destinations.",
        ],
      },
    ],
  },
  {
    slug: "responsible-mountain-travel",
    title: "Travelling Well in the Mountains",
    excerpt:
      "Small-group limits, waste, water and the case for staying somewhere family-run. What we ask of our travellers.",
    cover: travelAssets.himachalThree,
    category: "Responsible Travel",
    author: "Rohan Bhatia",
    date: "21 May 2026",
    readTime: "6 min read",
    body: [
      {
        paragraphs: [
          "High-altitude villages have limited infrastructure for waste and water, and tourism in the short season puts real pressure on both. A few habits make a disproportionate difference.",
        ],
      },
      {
        heading: "Water and waste",
        paragraphs: [
          "Carry a filter bottle rather than buying single-use plastic. In most of Spiti and Ladakh there is no viable disposal system, so plastic bought there either burns or sits.",
          "We ask travellers to carry non-biodegradable waste back out to Manali or Leh. Our vehicles have space set aside for it.",
        ],
      },
      {
        heading: "Where the money lands",
        paragraphs: [
          "We use family-run homestays over larger hotels wherever the comfort level allows, and the drivers and guides on our high-altitude trips are from the region. It costs slightly more and the beds are simpler. It's the part of the operation we're least willing to change.",
        ],
      },
    ],
  },
];

export const getPostBySlug = (slug: string) => posts.find((p) => p.slug === slug);

// ---------------------------------------------------------------------------
// FAQ
// ---------------------------------------------------------------------------
export type FaqGroup = {
  group: string;
  items: { q: string; a: string }[];
};

export const faqs: FaqGroup[] = [
  {
    group: "Booking & Payment",
    items: [
      {
        q: "How do I book a trip?",
        a: "Send an enquiry through any package page or the booking form. A planner calls you back, usually within one business day, to confirm dates and details. Nothing is charged until you've seen a written itinerary and agreed to it.",
      },
      {
        q: "How much deposit is needed to confirm?",
        a: "Typically 25% of the land package to hold your dates, with the balance due 21 days before departure. For peak-season and international trips the deposit may be higher, and we'll tell you before you commit to anything.",
      },
      {
        q: "What payment methods do you accept?",
        a: "Bank transfer, UPI, and all major credit and debit cards. International travellers can pay by wire transfer. We'll send a formal invoice before any payment is made.",
      },
      {
        q: "Are prices per person or per couple?",
        a: "Package prices on this site are per person on twin-sharing, unless the page says otherwise. Single-occupancy supplements and child rates are quoted with your itinerary.",
      },
    ],
  },
  {
    group: "Changes & Cancellations",
    items: [
      {
        q: "Can I change my travel dates after booking?",
        a: "Usually yes, subject to availability. Changes made more than 30 days out are generally free of any charge from us, though hotel and airline penalties may apply depending on what's already confirmed.",
      },
      {
        q: "What is your cancellation policy?",
        a: "Cancellations more than 45 days before departure are refunded in full minus any non-recoverable costs already paid to hotels or airlines. Between 45 and 21 days, the deposit is retained. Inside 21 days, charges increase on a sliding scale. The exact terms are set out in the invoice for your trip.",
      },
      {
        q: "What happens if a road closes or weather cancels part of the trip?",
        a: "In the mountains this is a real possibility, which is why our high-altitude itineraries carry buffer days. If a section becomes impassable, we reroute and cover reasonable additional costs. We can't refund experiences missed due to weather, which is what travel insurance is for.",
      },
    ],
  },
  {
    group: "On the Trip",
    items: [
      {
        q: "Are your group departures actually small?",
        a: "Yes. Fixed departures cap at 10–12 travellers depending on the route, and Spiti caps at 10 because that's what fits comfortably in two vehicles. Every itinerary can also be booked privately.",
      },
      {
        q: "Will someone be reachable while I'm travelling?",
        a: "You'll have a direct number for your trip coordinator for the full duration, not a general helpline. On high-altitude trips the driver-guide also carries a satellite phone where mobile coverage is unreliable.",
      },
      {
        q: "What kind of accommodation should I expect?",
        a: "Comfortable 3–4 star properties or well-run heritage and boutique stays on most trips. On high-altitude sections it may be a homestay or a fixed camp — simpler, and in most cases the only option at that altitude.",
      },
      {
        q: "Do you cater to dietary requirements?",
        a: "Vegetarian, vegan, Jain and halal requirements are all manageable with advance notice. Tell us at the time of booking so we can brief the properties and cooks along the route.",
      },
    ],
  },
  {
    group: "Practical Matters",
    items: [
      {
        q: "Do I need travel insurance?",
        a: "We strongly recommend it on every trip and consider it essential on high-altitude and adventure itineraries. It's the only thing that covers medical evacuation, which at altitude can be expensive.",
      },
      {
        q: "Are permits included?",
        a: "Yes. Inner-line permits for Ladakh, Spiti, Sikkim and the restricted areas are arranged by us and included in the package price. We'll need passport or ID copies in advance to process them.",
      },
      {
        q: "Is it safe for solo female travellers?",
        a: "Our fixed departures are a common choice for solo travellers, and roughly a third of our group travellers book alone. Rooms are twin-share with another solo traveller of the same gender by default, or single occupancy for a supplement.",
      },
      {
        q: "What's the minimum age for a trek or high-altitude trip?",
        a: "We'd suggest twelve and above for Ladakh and Spiti, mainly because of the altitude rather than the walking. There's no minimum for Kerala, Goa, Rajasthan or the Andamans.",
      },
    ],
  },
];
