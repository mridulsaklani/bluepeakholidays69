import { photo } from "../lib/img";

export type GalleryCategory = "Mountains" | "Beaches" | "Culture" | "Wildlife" | "Adventure";

export type GalleryImage = {
  id: number;
  src: string;
  w: number;
  h: number;
  category: GalleryCategory;
  caption: string;
};

export const galleryImages: GalleryImage[] = [
  { id: 1, src: photo("himalaya,peak,snow", 900, 1200, 201), w: 900, h: 1200, category: "Mountains", caption: "First light on the Pir Panjal range" },
  { id: 2, src: photo("goa,beach,palm", 1200, 800, 202), w: 1200, h: 800, category: "Beaches", caption: "Palm-lined shore, North Goa" },
  { id: 3, src: photo("rajasthan,festival,color", 900, 1100, 203), w: 900, h: 1100, category: "Culture", caption: "Colours of a Rajasthan street festival" },
  { id: 4, src: photo("bengaltiger,wildlife", 1200, 900, 204), w: 1200, h: 900, category: "Wildlife", caption: "A Bengal tiger on the move, Ranthambore" },
  { id: 5, src: photo("rafting,rapids,river", 900, 1300, 205), w: 900, h: 1300, category: "Adventure", caption: "Running the rapids on the Beas" },
  { id: 6, src: photo("ladakh,monastery,mountain", 1200, 800, 206), w: 1200, h: 800, category: "Mountains", caption: "Thiksey Monastery at dawn" },
  { id: 7, src: photo("andaman,beach,turquoise", 900, 1150, 207), w: 900, h: 1150, category: "Beaches", caption: "Radhanagar Beach, Havelock Island" },
  { id: 8, src: photo("kerala,kathakali,dance", 1200, 850, 208), w: 1200, h: 850, category: "Culture", caption: "A Kathakali performer prepares backstage" },
  { id: 9, src: photo("elephant,wildlife,kerala", 900, 1200, 209), w: 900, h: 1200, category: "Wildlife", caption: "Wild elephants near Periyar" },
  { id: 10, src: photo("paragliding,mountains", 1200, 800, 210), w: 1200, h: 800, category: "Adventure", caption: "Paragliding over Solang Valley" },
  { id: 11, src: photo("spiti,valley,road", 900, 1250, 211), w: 900, h: 1250, category: "Mountains", caption: "The long road through Spiti" },
  { id: 12, src: photo("bali,beach,cliff", 1200, 800, 212), w: 1200, h: 800, category: "Beaches", caption: "Cliffside view, Nusa Penida" },
  { id: 13, src: photo("varanasi,ganges,aarti", 900, 1200, 213), w: 900, h: 1200, category: "Culture", caption: "Evening Ganga Aarti, Varanasi" },
  { id: 14, src: photo("himalayanbird,wildlife", 1200, 800, 214), w: 1200, h: 800, category: "Wildlife", caption: "A Himalayan monal near Kedarnath" },
  { id: 15, src: photo("scubadiving,coral,reef", 900, 1100, 215), w: 900, h: 1100, category: "Adventure", caption: "Coral reef, Havelock Island" },
  { id: 16, src: photo("chandratal,lake,stars", 1200, 850, 216), w: 1200, h: 850, category: "Mountains", caption: "Night sky over Chandratal Lake" },
  { id: 17, src: photo("kovalam,beach,sunset", 900, 1200, 217), w: 900, h: 1200, category: "Beaches", caption: "Sunset at Kovalam Beach" },
  { id: 18, src: photo("jaipur,fort,architecture", 1200, 800, 218), w: 1200, h: 800, category: "Culture", caption: "Amber Fort's mirrored halls" },
  { id: 19, src: photo("camelsafari,desert", 900, 1150, 219), w: 900, h: 1150, category: "Adventure", caption: "Camel safari, Nubra Valley" },
  { id: 20, src: photo("himalayanvillage,terrace", 1200, 800, 220), w: 1200, h: 800, category: "Mountains", caption: "Terraced fields near Kalpa" },
];

export const galleryCategories: GalleryCategory[] = [
  "Mountains",
  "Beaches",
  "Culture",
  "Wildlife",
  "Adventure",
];
