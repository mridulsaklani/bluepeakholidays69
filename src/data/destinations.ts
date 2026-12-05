import { travelAssets } from "../lib/img";

export type Destination = {
  slug: string;
  name: string;
  region: string;
  tagline: string;
  cover: string;
  intro: string;
  body: string[];
  bestTime: string;
  idealFor: string[];
  gettingThere: string;
  highlights: { title: string; detail: string; image: string }[];
  tourCount: number;
};

export const destinations: Destination[] = [
  {
    slug: "himachal-pradesh",
    name: "Himachal Pradesh",
    region: "North India",
    tagline: "Deodar forests, apple orchards and the road to the cold desert",
    cover: travelAssets.himachal,
    intro:
      "The most travelled of India's mountain states, and still the easiest to fall for — Manali and Shimla for the first trip, Spiti and Kinnaur when you want the roads to empty out.",
    body: [
      "Himachal packs an unusual range into a single state. The Kullu valley is green and forested, full of orchards and river cafés. Six hours further north, past the Atal Tunnel, the landscape turns to bare rock and cold desert, and the monasteries start appearing on ridgelines.",
      "We run both ends of it. If it's a first mountain trip, Manali gives you adventure sports, easy day treks and a comfortable base. If you've done that already, Spiti is the one worth taking leave for — nine days, high passes, and villages at altitudes that sound made up.",
    ],
    bestTime: "March to June for the valleys; June to September for Spiti and Lahaul",
    idealFor: ["First-time mountain travellers", "Honeymooners", "Road-trip groups", "Adventure sports"],
    gettingThere:
      "Fly to Bhuntar (KUU) for Manali or Chandigarh (IXC) for road access to most of the state. Overnight Volvo coaches run nightly from Delhi to Manali and Shimla.",
    highlights: [
      { title: "Solang & Atal Tunnel", detail: "Paragliding, ropeways and a 9 km tunnel that drops you into a completely different landscape.", image: travelAssets.himachalOne },
      { title: "Spiti's monastery circuit", detail: "Key, Dhankar and Tabo — some over a thousand years old, still in daily use.", image: travelAssets.spiti },
      { title: "Chandratal Lake", detail: "A crescent of meltwater at 4,300 m, reachable only in summer, best seen overnight.", image: travelAssets.himachalTwo },
    ],
    tourCount: 3,
  },
  {
    slug: "kashmir",
    name: "Kashmir",
    region: "North India",
    tagline: "Houseboats, high meadows and the valley everyone writes about",
    cover: travelAssets.kashmir,
    intro:
      "Srinagar's lake life, the gondola at Gulmarg, and the meadows around Pahalgam — a valley that earns its reputation in every season, including winter.",
    body: [
      "Kashmir rewards a slow itinerary. Most people rush it in four days; we'd rather give you six or seven, with a night on a houseboat and enough time in Pahalgam to actually walk into the side valleys instead of photographing them from the road.",
      "Winter is underrated here. Gulmarg gets serious snow, the gondola runs to just under 4,000 m, and the valley empties of crowds. Spring, from late March, brings the almond and tulip blossom around Srinagar.",
    ],
    bestTime: "April to October; December to February for snow and skiing",
    idealFor: ["Honeymoons", "Photographers", "Families", "Winter sports"],
    gettingThere:
      "Direct flights to Srinagar (SXR) from Delhi, Mumbai and Bengaluru. The road route via Jammu is scenic but long, and weather-dependent in winter.",
    highlights: [
      { title: "Dal Lake houseboats", detail: "Carved cedar interiors, a shikara at your door, and mornings on the water.", image: travelAssets.kashmir },
      { title: "Gulmarg gondola", detail: "One of the highest cable cars in the world, running to Apharwat Peak.", image: travelAssets.himachalThree },
      { title: "Pahalgam's valleys", detail: "Betaab, Aru and Chandanwari — pine, meltwater and horses.", image: travelAssets.himachal },
    ],
    tourCount: 2,
  },
  {
    slug: "ladakh",
    name: "Ladakh",
    region: "North India",
    tagline: "High passes, moonscapes and impossible blue water",
    cover: travelAssets.ladakh,
    intro:
      "A cold desert above 3,000 m where the light is sharper, the distances are longer, and everything takes planning — which is exactly why it's worth handing over.",
    body: [
      "Ladakh is the trip people talk about for years afterwards, and the one most likely to go wrong if it's rushed. Altitude is the whole story: land at Leh and your first day is for doing nothing at all.",
      "We build two buffer days into every Ladakh itinerary and keep oxygen on call. That's not a sales line — it's the difference between enjoying Pangong at sunrise and spending the night with a headache in a camp at 4,200 m.",
    ],
    bestTime: "May to September — most roads and passes close outside this window",
    idealFor: ["Bucket-list travellers", "Road trips", "Photographers", "Motorcyclists"],
    gettingThere:
      "Fly into Leh (IXL) — a spectacular approach in itself. Overland via Manali or Srinagar is possible only in summer and needs two full days.",
    highlights: [
      { title: "Pangong Tso", detail: "Water that changes colour through the day, at an altitude that shouldn't allow it.", image: travelAssets.ladakh },
      { title: "Nubra Valley", detail: "Sand dunes and double-humped camels, reached over Khardung La.", image: travelAssets.dubai },
      { title: "Monastery circuit", detail: "Thiksey at dawn prayers, Hemis, and the Shanti Stupa above Leh.", image: travelAssets.spiti },
    ],
    tourCount: 1,
  },
  {
    slug: "kerala",
    name: "Kerala",
    region: "South India",
    tagline: "Backwaters, tea country and a pace that slows you down",
    cover: travelAssets.kerala,
    intro:
      "Misty tea estates at Munnar, a private houseboat drifting through Alleppey's canals, and the old trading quarters of Fort Kochi — the easiest trip on this site to travel with family.",
    body: [
      "Kerala works because the distances are short and the changes are dramatic. You can be in a colonial port town in the morning, a tea plantation at 1,600 m by evening, and on a houseboat two days later.",
      "It's also the trip we most often recommend for travellers with children or elderly parents. No altitude, good roads, short drives, and food that suits everyone.",
    ],
    bestTime: "September to March; the monsoon (June–August) is green but wet",
    idealFor: ["Families", "Ayurveda and wellness", "Honeymoons", "Slow travel"],
    gettingThere:
      "Fly to Kochi (COK) or Trivandrum (TRV). Both are well connected domestically and internationally, and the whole state is drivable in a day.",
    highlights: [
      { title: "Alleppey backwaters", detail: "A private houseboat with a cook on board, moored overnight in the canals.", image: travelAssets.kerala },
      { title: "Munnar tea estates", detail: "Plantation walks, a working factory visit, and mist that arrives by four.", image: travelAssets.bali },
      { title: "Fort Kochi", detail: "Chinese fishing nets, Portuguese churches and a Kathakali stage.", image: travelAssets.goa },
    ],
    tourCount: 1,
  },
  {
    slug: "rajasthan",
    name: "Rajasthan",
    region: "North India",
    tagline: "Forts at sunrise and cities that kept their colours",
    cover: travelAssets.rajasthan,
    intro:
      "The pink city, the blue city and the lake city — plus the desert beyond them. India's most photogenic circuit, and one that genuinely benefits from a guide who knows the history.",
    body: [
      "Rajasthan is easy to do badly. Three forts in a day, a rushed thali, and it all blurs. Our version slows it down and puts a local historian with you at Mehrangarh and Amber — the two where the stories actually change what you're looking at.",
      "We stay in heritage-style properties where we can, walk the old quarters on foot rather than driving past them, and time the Udaipur leg so you're on Lake Pichola at sunset.",
    ],
    bestTime: "October to March — summers are genuinely extreme",
    idealFor: ["Culture and history", "Photography", "First-time visitors to India", "Luxury travel"],
    gettingThere:
      "Fly to Jaipur (JAI) or Udaipur (UDR). The Delhi–Jaipur road is quick, and the whole circuit is comfortable by private car.",
    highlights: [
      { title: "Mehrangarh Fort", detail: "The finest fort in the state, rising straight out of Jodhpur's blue lanes.", image: travelAssets.rajasthan },
      { title: "Lake Pichola", detail: "A sunset boat ride under the City Palace in Udaipur.", image: travelAssets.kashmir },
      { title: "Amber Fort", detail: "Mirrored halls and ramparts, best reached before the coaches arrive.", image: travelAssets.dubai },
    ],
    tourCount: 1,
  },
  {
    slug: "andaman-islands",
    name: "Andaman Islands",
    region: "Islands",
    tagline: "Reefs, white sand and the slowest ferries you'll enjoy",
    cover: travelAssets.andaman,
    intro:
      "Radhanagar Beach, an introductory dive over living coral, and a final island quiet enough that there's nothing to do but swim.",
    body: [
      "The Andamans need a little more planning than a mainland beach trip — ferries book out, and the good dive slots go early — but the payoff is water clearer than anywhere else in the country.",
      "We keep the itinerary to three islands maximum. Port Blair for the history, Havelock for the beach and the diving, Neil for the wind-down.",
    ],
    bestTime: "October to May; avoid the monsoon when ferries are unreliable",
    idealFor: ["Divers and snorkellers", "Honeymoons", "Beach holidays"],
    gettingThere:
      "Fly to Port Blair (IXZ) via Chennai, Kolkata or Delhi. Inter-island travel is by government and private ferry, which we book in advance.",
    highlights: [
      { title: "Radhanagar Beach", detail: "Consistently ranked among Asia's best, and worth the hype at sunset.", image: travelAssets.andaman },
      { title: "Coral diving", detail: "Introductory dives with certified instructors, no experience required.", image: travelAssets.thailand },
      { title: "Sunset coast", detail: "Quiet evening shores and clear shallow lagoons.", image: travelAssets.goa },
    ],
    tourCount: 1,
  },
];

export const getDestinationBySlug = (slug: string) =>
  destinations.find((d) => d.slug === slug);
