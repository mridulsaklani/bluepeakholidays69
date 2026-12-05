import { travelAssets } from "../lib/img";

export type Category =
  | "Himalayan Treks"
  | "Beach & Islands"
  | "Heritage & Culture"
  | "International"
  | "Honeymoon Specials"
  | "Family Tours";

export type TourPackage = {
  slug: string;
  name: string;
  location: string;
  category: Category;
  tags: string[];
  duration: string;
  nights: number;
  price: number;
  rating: number;
  reviews: number;
  cover: string;
  gallery: string[];
  summary: string;
  highlights: string[];
  itinerary: { day: string; title: string; detail: string }[];
  inclusions: string[];
  exclusions: string[];
  bestTime: string;
};

export const packages: TourPackage[] = [
  {
    slug: "manali-adventure-trail",
    name: "Manali Adventure Trail",
    location: "Himachal Pradesh, India",
    category: "Himalayan Treks",
    tags: ["Adventure", "Mountains", "Group"],
    duration: "6 Days / 5 Nights",
    nights: 5,
    price: 18500,
    rating: 4.8,
    reviews: 214,
    cover: travelAssets.himachalOne,
    gallery: [
      travelAssets.himachal,
      travelAssets.himachalTwo,
      travelAssets.himachalThree,
    ],
    summary:
      "River rafting on the Beas, paragliding over Solang, and a night around a bonfire under the Kullu sky — built for first-time mountain travellers who want a taste of everything.",
    highlights: [
      "Guided trek to Jogini Falls",
      "Paragliding session at Solang Valley",
      "White-water rafting on the Beas river",
      "Snow-point excursion to Rohtang / Atal Tunnel",
      "Bonfire evening with local Himachali dinner",
    ],
    itinerary: [
      { day: "Day 1", title: "Arrival in Manali", detail: "Check in, leisurely walk along the Mall Road, welcome dinner." },
      { day: "Day 2", title: "Solang Valley", detail: "Paragliding, ropeway ride, and snow activities (seasonal)." },
      { day: "Day 3", title: "Atal Tunnel & Sissu", detail: "Drive across the Atal Tunnel into Lahaul for mountain-desert views." },
      { day: "Day 4", title: "Old Manali & Rafting", detail: "Morning rafting on the Beas, afternoon at cafes in Old Manali." },
      { day: "Day 5", title: "Jogini Falls Trek", detail: "Half-day trek to the falls via Vashisht village and hot springs." },
      { day: "Day 6", title: "Departure", detail: "Breakfast and drop to Manali bus stand / airport (Bhuntar)." },
    ],
    inclusions: ["5 nights hotel stay", "Daily breakfast & dinner", "Private cab for sightseeing", "Rafting & paragliding fees", "All applicable taxes"],
    exclusions: ["Airfare / train fare", "Lunches", "Personal expenses", "Anything not mentioned in inclusions"],
    bestTime: "March – June, December – February (for snow)",
  },
  {
    slug: "kashmir-paradise",
    name: "Kashmir Paradise",
    location: "Srinagar · Gulmarg · Pahalgam",
    category: "Honeymoon Specials",
    tags: ["Honeymoon", "Scenic", "Houseboat"],
    duration: "7 Days / 6 Nights",
    nights: 6,
    price: 32900,
    rating: 4.9,
    reviews: 176,
    cover: travelAssets.kashmir,
    gallery: [
      travelAssets.himachalThree,
      travelAssets.himachal,
      travelAssets.himachalOne,
    ],
    summary:
      "A slow, romantic loop through the valley — a night aboard a houseboat on Dal Lake, the cable car at Gulmarg, and pony rides through the meadows of Pahalgam.",
    highlights: [
      "One night stay aboard a traditional houseboat",
      "Gondola (cable car) ride at Gulmarg",
      "Shikara ride at sunset on Dal Lake",
      "Betaab Valley & Aru Valley excursion",
      "Private candlelight dinner arrangement",
    ],
    itinerary: [
      { day: "Day 1", title: "Arrive Srinagar", detail: "Transfer to houseboat, evening Shikara ride on Dal Lake." },
      { day: "Day 2", title: "Srinagar Local", detail: "Mughal Gardens — Nishat, Shalimar and Chashme Shahi." },
      { day: "Day 3", title: "Gulmarg Excursion", detail: "Day trip to Gulmarg, gondola ride to Apharwat Peak." },
      { day: "Day 4", title: "Drive to Pahalgam", detail: "Check-in by the Lidder river, evening at leisure." },
      { day: "Day 5", title: "Pahalgam Valleys", detail: "Betaab Valley, Aru Valley and Chandanwari (pony rides optional)." },
      { day: "Day 6", title: "Back to Srinagar", detail: "Shopping at Lal Chowk for pashmina & papier-mâché souvenirs." },
      { day: "Day 7", title: "Departure", detail: "Transfer to Srinagar airport." },
    ],
    inclusions: ["1 night houseboat + 5 nights hotel", "Daily breakfast & dinner", "All transfers in private vehicle", "Gondola phase 1 tickets", "Houseboat Shikara ride"],
    exclusions: ["Airfare", "Gondola phase 2", "Pony / sledge rides", "Lunches & personal expenses"],
    bestTime: "April – October, December – February (for snow)",
  },
  {
    slug: "ladakh-expedition",
    name: "Ladakh High-Altitude Expedition",
    location: "Leh · Nubra · Pangong",
    category: "Himalayan Treks",
    tags: ["Adventure", "Road Trip", "Bucket List"],
    duration: "8 Days / 7 Nights",
    nights: 7,
    price: 42500,
    rating: 4.9,
    reviews: 132,
    cover: travelAssets.ladakh,
    gallery: [
      travelAssets.spiti,
      travelAssets.himachalTwo,
      travelAssets.himachalOne,
    ],
    summary:
      "Crater-like moonscapes, the world's highest motorable passes, and turquoise water that shouldn't exist at this altitude. Paced for acclimatisation, not rushed for photos.",
    highlights: [
      "Drive over Khardung La (one of the highest motorable passes)",
      "Double-hump camel safari in the Nubra sand dunes",
      "Overnight camping by Pangong Tso",
      "Monastery circuit — Thiksey, Hemis & Shey",
      "2 buffer days built in for altitude acclimatisation",
    ],
    itinerary: [
      { day: "Day 1", title: "Arrive Leh", detail: "Rest day for acclimatisation, short stroll to Leh market." },
      { day: "Day 2", title: "Leh Monasteries", detail: "Shanti Stupa, Leh Palace, Hall of Fame museum." },
      { day: "Day 3", title: "Nubra Valley", detail: "Cross Khardung La, camel safari at Hunder sand dunes." },
      { day: "Day 4", title: "Nubra to Pangong", detail: "Via Shyok route, evening by the lake, overnight camping." },
      { day: "Day 5", title: "Pangong to Leh", detail: "Sunrise at the lake, return via Chang La pass." },
      { day: "Day 6", title: "Magnetic Hill & Sangam", detail: "Magnetic Hill, Gurudwara Pathar Sahib, Sangam point." },
      { day: "Day 7", title: "Monastery Trail", detail: "Thiksey, Hemis and Shey monasteries." },
      { day: "Day 8", title: "Departure", detail: "Transfer to Leh airport." },
    ],
    inclusions: ["7 nights (hotel + camp)", "All meals included", "Inner-line permits", "Oxygen cylinder on call", "SUV for entire trip"],
    exclusions: ["Airfare to Leh", "Camera / drone fees at monuments", "Travel insurance", "Personal expenses"],
    bestTime: "May – September only (roads closed otherwise)",
  },
  {
    slug: "kerala-backwaters",
    name: "Kerala Backwaters & Hills",
    location: "Kochi · Munnar · Alleppey",
    category: "Family Tours",
    tags: ["Nature", "Relaxed", "Houseboat"],
    duration: "6 Days / 5 Nights",
    nights: 5,
    price: 27900,
    rating: 4.7,
    reviews: 198,
    cover: travelAssets.kerala,
    gallery: [
      travelAssets.bali,
      travelAssets.andaman,
      travelAssets.goa,
    ],
    summary:
      "Misty tea estates in Munnar, a night drifting through Alleppey's canals on a private houseboat, and the old-world charm of Fort Kochi — an easy, family-friendly pace.",
    highlights: [
      "Overnight private houseboat on the Alleppey backwaters",
      "Tea plantation walk & factory visit in Munnar",
      "Fort Kochi heritage walk and Chinese fishing nets",
      "Optional Kathakali dance performance",
      "Spice plantation visit en route",
    ],
    itinerary: [
      { day: "Day 1", title: "Arrive Kochi", detail: "Fort Kochi heritage walk, evening at leisure." },
      { day: "Day 2", title: "Drive to Munnar", detail: "En route spice garden stop, check-in among the tea estates." },
      { day: "Day 3", title: "Munnar Sightseeing", detail: "Tea museum, Mattupetty dam, Echo Point." },
      { day: "Day 4", title: "Drive to Alleppey", detail: "Board a private houseboat, cruise the backwaters overnight." },
      { day: "Day 5", title: "Alleppey to Kochi", detail: "Disembark after breakfast, optional Kathakali show in the evening." },
      { day: "Day 6", title: "Departure", detail: "Transfer to Kochi airport." },
    ],
    inclusions: ["5 nights (hotel + houseboat)", "Breakfast daily + all meals on houseboat", "Private vehicle throughout", "Spice garden entry"],
    exclusions: ["Airfare", "Kathakali show tickets", "Lunches (except on houseboat)", "Personal expenses"],
    bestTime: "September – March",
  },
  {
    slug: "rajasthan-royal-heritage",
    name: "Rajasthan Royal Heritage",
    location: "Jaipur · Jodhpur · Udaipur",
    category: "Heritage & Culture",
    tags: ["Culture", "Palaces", "Photography"],
    duration: "8 Days / 7 Nights",
    nights: 7,
    price: 39900,
    rating: 4.8,
    reviews: 241,
    cover: travelAssets.rajasthan,
    gallery: [
      travelAssets.dubai,
      travelAssets.himachalThree,
      travelAssets.kashmir,
    ],
    summary:
      "Forts at sunrise, the blue lanes of Jodhpur, and a lake-facing dinner in Udaipur — the classic royal circuit, with a local historian joining for two of the fort visits.",
    highlights: [
      "Amber Fort with elephant/jeep ride option",
      "Guided walk through the Blue City of Jodhpur",
      "Sunset boat ride on Lake Pichola, Udaipur",
      "Mehrangarh Fort with an included local historian",
      "Traditional Rajasthani thali dinner with folk performance",
    ],
    itinerary: [
      { day: "Day 1", title: "Arrive Jaipur", detail: "City Palace and Jantar Mantar, evening at Bapu Bazaar." },
      { day: "Day 2", title: "Amber Fort", detail: "Morning at Amber Fort, afternoon at Hawa Mahal & Albert Hall." },
      { day: "Day 3", title: "Drive to Jodhpur", detail: "Check-in, evening walk through the old Blue City lanes." },
      { day: "Day 4", title: "Jodhpur Forts", detail: "Mehrangarh Fort with historian, Jaswant Thada." },
      { day: "Day 5", title: "Drive to Udaipur", detail: "Via Ranakpur Jain temples, check-in by Lake Pichola." },
      { day: "Day 6", title: "Udaipur City", detail: "City Palace, sunset boat ride, Rajasthani thali dinner." },
      { day: "Day 7", title: "Leisure / Optional Kumbhalgarh", detail: "Optional day trip to Kumbhalgarh Fort." },
      { day: "Day 8", title: "Departure", detail: "Transfer to Udaipur airport." },
    ],
    inclusions: ["7 nights heritage-style hotels", "Daily breakfast", "Private AC vehicle", "Boat ride on Lake Pichola", "Local historian at Mehrangarh"],
    exclusions: ["Airfare", "Elephant ride at Amber Fort", "Lunches & dinners (except Day 6)", "Monument camera fees"],
    bestTime: "October – March",
  },
  {
    slug: "goa-beach-escape",
    name: "Goa Beach Escape",
    location: "North & South Goa",
    category: "Beach & Islands",
    tags: ["Beach", "Nightlife", "Relaxed"],
    duration: "5 Days / 4 Nights",
    nights: 4,
    price: 21500,
    rating: 4.6,
    reviews: 305,
    cover: travelAssets.goa,
    gallery: [
      travelAssets.andaman,
      travelAssets.thailand,
      travelAssets.kerala,
    ],
    summary:
      "Two easy bases — buzzy North Goa and the quieter South — with a sunset cruise, one water-sports morning, and enough free time to just find a beach chair.",
    highlights: [
      "Sunset dolphin & cruise trip on the Mandovi river",
      "Water sports session at Baga / Calangute",
      "Old Goa heritage churches (UNESCO site)",
      "Fort Aguada & flea market visit",
      "Free evenings to explore beach shacks",
    ],
    itinerary: [
      { day: "Day 1", title: "Arrive North Goa", detail: "Check-in near Calangute, evening free at the beach." },
      { day: "Day 2", title: "North Goa Sightseeing", detail: "Fort Aguada, Chapora Fort, sunset river cruise." },
      { day: "Day 3", title: "Water Sports Day", detail: "Parasailing, jet-ski and banana boat session (optional add-ons)." },
      { day: "Day 4", title: "South Goa & Old Goa", detail: "Basilica of Bom Jesus, quieter beaches of South Goa." },
      { day: "Day 5", title: "Departure", detail: "Last-minute shopping at a flea market, transfer to airport." },
    ],
    inclusions: ["4 nights beachside hotel", "Daily breakfast", "Airport transfers", "River cruise ticket", "Sightseeing by private cab"],
    exclusions: ["Airfare", "Water sports charges", "Alcohol & lunches/dinners", "Entry fees at forts/churches"],
    bestTime: "November – February",
  },
  {
    slug: "spiti-valley-offroad",
    name: "Spiti Valley Off-Road",
    location: "Kaza · Chandratal · Kibber",
    category: "Himalayan Treks",
    tags: ["Offbeat", "Camping", "Adventure"],
    duration: "9 Days / 8 Nights",
    nights: 8,
    price: 46900,
    rating: 4.9,
    reviews: 87,
    cover: travelAssets.spiti,
    gallery: [
      travelAssets.ladakh,
      travelAssets.himachalTwo,
      travelAssets.himachal,
    ],
    summary:
      "The cold desert of Spiti, one of the highest villages in the world at Kibber, and a night camping beside Chandratal's still, star-filled water.",
    highlights: [
      "Overnight camping at Chandratal Lake",
      "Visit Key Monastery, one of the oldest in the region",
      "Kibber & Langza — high-altitude villages with fossil hunting",
      "Cross the Kunzum Pass (4,590 m)",
      "Small-group format, max 10 travellers",
    ],
    itinerary: [
      { day: "Day 1", title: "Shimla to Kalpa", detail: "Drive along the Sutlej valley, evening views of Kinnaur Kailash." },
      { day: "Day 2", title: "Kalpa to Nako", detail: "Cross into the cold-desert landscape of Spiti." },
      { day: "Day 3", title: "Nako to Tabo", detail: "Visit the 1,000-year-old Tabo Monastery." },
      { day: "Day 4", title: "Tabo to Kaza", detail: "Via Dhankar village and its cliffside monastery." },
      { day: "Day 5", title: "Kaza — Langza, Hikkim, Komic", detail: "Fossil village, world's highest post office, highest motorable village." },
      { day: "Day 6", title: "Kibber & Chicham", detail: "Snow-leopard territory and Asia's highest bridge at Chicham." },
      { day: "Day 7", title: "Kaza to Chandratal", detail: "Drive over Kunzum Pass, overnight camping by the lake." },
      { day: "Day 8", title: "Chandratal to Manali", detail: "Cross Rohtang, descend into green Manali by evening." },
      { day: "Day 9", title: "Departure", detail: "Transfer from Manali." },
    ],
    inclusions: ["8 nights (hotel + camp)", "All meals from Day 2 onward", "Inner-line permits", "Experienced high-altitude driver-guide", "Oxygen cylinder on call"],
    exclusions: ["Travel to/from Shimla and from Manali", "Personal trekking gear", "Travel insurance", "Any cost due to road closure"],
    bestTime: "June – September only",
  },
  {
    slug: "andaman-islands",
    name: "Andaman Island Hopping",
    location: "Port Blair · Havelock · Neil",
    category: "Beach & Islands",
    tags: ["Beach", "Scuba", "Islands"],
    duration: "6 Days / 5 Nights",
    nights: 5,
    price: 44900,
    rating: 4.8,
    reviews: 121,
    cover: travelAssets.andaman,
    gallery: [
      travelAssets.thailand,
      travelAssets.goa,
      travelAssets.kerala,
    ],
    summary:
      "Radhanagar's ranked-among-the-best beach, an introductory scuba dive over coral reef, and a slower final stop on Neil Island before flying back.",
    highlights: [
      "Ferry hopping between Port Blair, Havelock & Neil",
      "Introductory scuba diving session (certified instructors)",
      "Radhanagar Beach — consistently ranked among Asia's best",
      "Cellular Jail light & sound show",
      "Glass-bottom boat ride at Neil Island",
    ],
    itinerary: [
      { day: "Day 1", title: "Arrive Port Blair", detail: "Cellular Jail visit and evening light & sound show." },
      { day: "Day 2", title: "Ferry to Havelock", detail: "Check-in, evening free at Radhanagar Beach for sunset." },
      { day: "Day 3", title: "Havelock — Scuba Day", detail: "Introductory scuba dive, free afternoon at Elephant Beach." },
      { day: "Day 4", title: "Ferry to Neil Island", detail: "Glass-bottom boat ride, Bharatpur & Laxmanpur beaches." },
      { day: "Day 5", title: "Back to Port Blair", detail: "Return ferry, Corbyn's Cove beach in the evening." },
      { day: "Day 6", title: "Departure", detail: "Transfer to Port Blair airport." },
    ],
    inclusions: ["5 nights hotel stay", "Daily breakfast", "All inter-island ferry tickets", "1 scuba diving session", "Cellular Jail show tickets"],
    exclusions: ["Airfare to/from Port Blair", "Additional water activities", "Lunches & dinners", "Personal expenses"],
    bestTime: "October – May",
  },
  {
    slug: "sikkim-darjeeling",
    name: "Sikkim & Darjeeling Trails",
    location: "Gangtok · Lachung · Darjeeling",
    category: "Himalayan Treks",
    tags: ["Mountains", "Tea Gardens", "Scenic Train"],
    duration: "7 Days / 6 Nights",
    nights: 6,
    price: 34500,
    rating: 4.7,
    reviews: 96,
    cover: travelAssets.himachalTwo,
    gallery: [
      travelAssets.himachal,
      travelAssets.spiti,
      travelAssets.himachalThree,
    ],
    summary:
      "Kanchenjunga views from two directions — Gangtok's Tsomgo Lake and the Darjeeling toy train — bridged by the frontier village of Lachung and its waterfalls.",
    highlights: [
      "Tsomgo Lake & Baba Mandir day trip (permit included)",
      "Overnight stay in the frontier village of Lachung",
      "Yumthang Valley — the 'Valley of Flowers'",
      "UNESCO-listed Darjeeling Himalayan Railway (toy train) joyride",
      "Tea garden walk & tasting in Darjeeling",
    ],
    itinerary: [
      { day: "Day 1", title: "Arrive Gangtok", detail: "Check-in, evening at MG Marg." },
      { day: "Day 2", title: "Tsomgo Lake", detail: "Day trip to Tsomgo Lake and Baba Mandir (permit arranged)." },
      { day: "Day 3", title: "Drive to Lachung", detail: "Scenic drive north, overnight in the village." },
      { day: "Day 4", title: "Yumthang Valley", detail: "Early excursion to Yumthang, return to Gangtok by evening." },
      { day: "Day 5", title: "Drive to Darjeeling", detail: "Check-in, evening at Mall Road / Chowrasta." },
      { day: "Day 6", title: "Darjeeling Sights", detail: "Tiger Hill sunrise, toy train joyride, tea garden visit." },
      { day: "Day 7", title: "Departure", detail: "Transfer to Bagdogra airport (IXB)." },
    ],
    inclusions: ["6 nights hotel stay", "Daily breakfast & dinner", "Permits for Tsomgo Lake & Yumthang", "Toy train joyride ticket", "Private vehicle throughout"],
    exclusions: ["Airfare", "Lunches", "Yak rides at Tsomgo", "Personal expenses"],
    bestTime: "March – June, September – December",
  },
  {
    slug: "bali-island-getaway",
    name: "Bali Island Getaway",
    location: "Ubud · Seminyak · Nusa Penida",
    category: "International",
    tags: ["International", "Honeymoon", "Beach"],
    duration: "6 Days / 5 Nights",
    nights: 5,
    price: 68900,
    rating: 4.8,
    reviews: 143,
    cover: travelAssets.bali,
    gallery: [
      travelAssets.thailand,
      travelAssets.kerala,
      travelAssets.andaman,
    ],
    summary:
      "Rice terraces and temples around Ubud, a day trip to Nusa Penida's cliffs, and beach-club evenings in Seminyak — a well-paced first international trip.",
    highlights: [
      "Tegallalang rice terrace & Ubud monkey forest",
      "Full-day Nusa Penida boat excursion",
      "Tanah Lot sunset temple visit",
      "Seminyak beach club evening (entry included)",
      "Traditional Balinese massage session",
    ],
    itinerary: [
      { day: "Day 1", title: "Arrive Denpasar", detail: "Transfer to Ubud, evening at leisure." },
      { day: "Day 2", title: "Ubud Sightseeing", detail: "Tegallalang rice terraces, Sacred Monkey Forest, art villages." },
      { day: "Day 3", title: "Nusa Penida", detail: "Full-day boat trip to Kelingking Beach & Angel's Billabong." },
      { day: "Day 4", title: "Transfer to Seminyak", detail: "Check-in, Tanah Lot sunset visit en route." },
      { day: "Day 5", title: "Seminyak Beach Day", detail: "Beach club evening included, free day otherwise." },
      { day: "Day 6", title: "Departure", detail: "Transfer to Denpasar airport." },
    ],
    inclusions: ["5 nights (Ubud + Seminyak)", "Daily breakfast", "Nusa Penida boat trip & guide", "Airport transfers", "1 Balinese massage session"],
    exclusions: ["International airfare", "Visa fees (visa-on-arrival available)", "Lunches & dinners", "Water sports at Nusa Penida"],
    bestTime: "April – October",
  },
  {
    slug: "dubai-luxury-break",
    name: "Dubai Luxury Break",
    location: "Dubai, UAE",
    category: "International",
    tags: ["International", "Luxury", "City"],
    duration: "5 Days / 4 Nights",
    nights: 4,
    price: 74900,
    rating: 4.7,
    reviews: 108,
    cover: travelAssets.dubai,
    gallery: [
      travelAssets.rajasthan,
      travelAssets.goa,
      travelAssets.thailand,
    ],
    summary:
      "Burj Khalifa at sunset, a desert safari with dinner under the stars, and enough downtime by the Marina to actually enjoy the trip instead of rushing between sights.",
    highlights: [
      "Burj Khalifa — At the Top (Level 124/125)",
      "Evening desert safari with BBQ dinner",
      "Dubai Marina dhow cruise dinner",
      "Guided city tour — Dubai Frame, Old Souks, Palm Jumeirah",
      "4-star centrally located hotel",
    ],
    itinerary: [
      { day: "Day 1", title: "Arrive Dubai", detail: "Check-in, evening free at the Marina." },
      { day: "Day 2", title: "City Tour", detail: "Dubai Frame, Gold & Spice Souks, Palm Jumeirah drive-by." },
      { day: "Day 3", title: "Burj Khalifa & Fountain", detail: "At the Top visit, Dubai Mall, Dubai Fountain show." },
      { day: "Day 4", title: "Desert Safari", detail: "Dune bashing, camel ride, BBQ dinner with live entertainment." },
      { day: "Day 5", title: "Departure", detail: "Marina dhow cruise the previous night, transfer to airport." },
    ],
    inclusions: ["4 nights 4-star hotel", "Daily breakfast", "Burj Khalifa tickets", "Desert safari with dinner", "Airport transfers"],
    exclusions: ["International airfare", "UAE visa fees", "Marina dhow cruise (optional add-on)", "Lunches & personal expenses"],
    bestTime: "November – March",
  },
  {
    slug: "thailand-island-trail",
    name: "Thailand Island Trail",
    location: "Bangkok · Phuket · Phi Phi",
    category: "International",
    tags: ["International", "Beach", "Islands"],
    duration: "7 Days / 6 Nights",
    nights: 6,
    price: 58900,
    rating: 4.8,
    reviews: 167,
    cover: travelAssets.thailand,
    gallery: [
      travelAssets.andaman,
      travelAssets.bali,
      travelAssets.goa,
    ],
    summary:
      "Bangkok's temples and night markets first, then two island stops — Phuket's beaches and a speedboat day out to the limestone cliffs of Phi Phi.",
    highlights: [
      "Grand Palace & Wat Arun temple tour in Bangkok",
      "Chao Phraya river dinner cruise",
      "Full-day Phi Phi Islands speedboat tour",
      "Free time at Patong & Kata beaches",
      "Local night market food walk",
    ],
    itinerary: [
      { day: "Day 1", title: "Arrive Bangkok", detail: "Check-in, evening at a local night market." },
      { day: "Day 2", title: "Bangkok Temples", detail: "Grand Palace, Wat Arun, Wat Pho, river dinner cruise." },
      { day: "Day 3", title: "Fly to Phuket", detail: "Check-in, evening free at Patong Beach." },
      { day: "Day 4", title: "Phi Phi Islands", detail: "Full-day speedboat tour — Maya Bay, Monkey Beach, snorkelling." },
      { day: "Day 5", title: "Phuket Leisure", detail: "Free day, optional Phuket old town walk." },
      { day: "Day 6", title: "Kata & James Bond Island (optional)", detail: "Beach day or optional Phang Nga Bay add-on." },
      { day: "Day 7", title: "Departure", detail: "Transfer to Phuket airport." },
    ],
    inclusions: ["6 nights (Bangkok + Phuket)", "Daily breakfast", "Domestic flight Bangkok–Phuket", "Phi Phi Islands tour", "River dinner cruise"],
    exclusions: ["International airfare", "Thailand visa (visa-exempt for many nationalities)", "Lunches & dinners (except cruise)", "Water-sport add-ons"],
    bestTime: "November – March",
  },
];

export const categories: Category[] = [
  "Himalayan Treks",
  "Beach & Islands",
  "Heritage & Culture",
  "Honeymoon Specials",
  "Family Tours",
  "International",
];

export const getPackageBySlug = (slug: string) =>
  packages.find((p) => p.slug === slug);

export const relatedPackages = (current: TourPackage, count = 3) =>
  packages
    .filter((p) => p.slug !== current.slug && p.category === current.category)
    .slice(0, count)
    .concat(
      packages.filter((p) => p.slug !== current.slug && p.category !== current.category)
    )
    .slice(0, count);
