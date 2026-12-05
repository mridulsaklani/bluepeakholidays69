import { avatar } from "../lib/img";

export type Testimonial = {
  id: number;
  name: string;
  trip: string;
  location: string;
  quote: string;
  avatarUrl: string;
};

export const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Ritika & Arjun Malhotra",
    trip: "Kashmir Paradise",
    location: "Bengaluru",
    quote:
      "Our coordinator adjusted the whole Pahalgam leg around a snowstorm without us even having to ask twice. That's the kind of planning that actually makes a honeymoon relaxing.",
    avatarUrl: avatar(32, "women"),
  },
  {
    id: 2,
    name: "Devansh Rao",
    trip: "Spiti Valley Off-Road",
    location: "Pune",
    quote:
      "Went in expecting a generic road trip and got a driver-guide who'd clearly done this a hundred times — knew exactly when to push on and when to let us just sit at Chandratal.",
    avatarUrl: avatar(45, "men"),
  },
  {
    id: 3,
    name: "The Fernandes Family",
    trip: "Kerala Backwaters & Hills",
    location: "Mumbai",
    quote:
      "Travelling with two kids under ten is never simple, but the pace of this itinerary meant nobody was cranky by day three. The houseboat night was the highlight for all of us.",
    avatarUrl: avatar(21, "men"),
  },
  {
    id: 4,
    name: "Simran Kaur",
    trip: "Ladakh High-Altitude Expedition",
    location: "Chandigarh",
    quote:
      "They built in acclimatisation days I would never have planned myself, and it made all the difference at altitude. Pangong at sunrise was worth every hour of the drive.",
    avatarUrl: avatar(56, "women"),
  },
  {
    id: 5,
    name: "Karan Mehta",
    trip: "Bali Island Getaway",
    location: "Delhi",
    quote:
      "First international trip we didn't have to plan ourselves end-to-end, and it showed us the difference — the Nusa Penida boat crew alone made the day trip worth it.",
    avatarUrl: avatar(12, "men"),
  },
];
