import himachal from "../assets/hero/himachal.jpg";
import himachalOne from "../assets/hero/himachal_one.jpg";
import himachalTwo from "../assets/hero/himachal_two.jpg";
import himachalThree from "../assets/hero/himachal_three.jpg";

import spiti from "../assets/travel/spiti.jpg";
import kashmir from "../assets/travel/kashmir.jpg";
import ladakh from "../assets/travel/ladakh.jpg";
import kerala from "../assets/travel/kerala.jpg";
import rajasthan from "../assets/travel/rajasthan.jpg";
import andaman from "../assets/travel/andaman.jpg";
import goa from "../assets/travel/goa.jpg";
import bali from "../assets/travel/bali.jpg";
import dubai from "../assets/travel/dubai.jpg";
import thailand from "../assets/travel/thailand.jpg";

export const travelAssets = {
  himachal,
  himachalOne,
  himachalTwo,
  himachalThree,
  spiti,
  kashmir,
  ladakh,
  kerala,
  rajasthan,
  andaman,
  goa,
  bali,
  dubai,
  thailand,
};

const mountainPool = [himachal, spiti, himachalTwo, himachalOne, himachalThree, ladakh];

function pick(pool: string[], lock?: number): string {
  if (lock === undefined) return pool[0];
  return pool[Math.abs(lock) % pool.length];
}

export function photo(
  tags: string,
  _width = 1200,
  _height = 800,
  lock?: number
) {
  const t = tags.toLowerCase();

  if (/(spiti|chandratal|kaza|monastery|tabo)/.test(t)) {
    return pick([spiti, himachalTwo, ladakh, himachal], lock);
  }
  if (/(kashmir|dallake|shikara|srinagar|gulmarg|pahalgam)/.test(t)) {
    return pick([kashmir, himachalOne, himachalThree, himachal], lock);
  }
  if (/(ladakh|pangong|nubra|leh|khardungla|thiksey|altitude)/.test(t)) {
    return pick([ladakh, spiti, himachalTwo, himachalOne], lock);
  }
  if (/(kerala|backwater|alleppey|munnar|kochi|kathakali|elephant)/.test(t)) {
    return pick([kerala, bali, andaman], lock);
  }
  if (/(rajasthan|udaipur|jaipur|jodhpur|mehrangarh|amber|palace|varanasi|festival)/.test(t)) {
    return pick([rajasthan, dubai, spiti], lock);
  }
  if (/(andaman|havelock|radhanagar|neil|scuba|coral|cellular)/.test(t)) {
    return pick([andaman, thailand, goa], lock);
  }
  if (/(goa|kovalam|palm)/.test(t)) {
    return pick([goa, andaman, thailand], lock);
  }
  if (/(bali|ubud|nusapenida|seminyak)/.test(t)) {
    return pick([bali, kerala, thailand], lock);
  }
  if (/(dubai|burjkhalifa|desertsafari|desert|skyline)/.test(t)) {
    return pick([dubai, rajasthan, ladakh], lock);
  }
  if (/(thailand|phiphi|bangkok|phuket)/.test(t)) {
    return pick([thailand, andaman, goa], lock);
  }
  if (/(beach|island|watersports)/.test(t)) {
    return pick([andaman, goa, thailand], lock);
  }
  if (/(sikkim|darjeeling|toytrain|gangtok)/.test(t)) {
    return pick([himachalTwo, spiti, himachal, himachalThree], lock);
  }
  if (/(manali|solang|himachal|snow|paragliding|rafting)/.test(t)) {
    return pick([himachal, himachalOne, himachalTwo, himachalThree], lock);
  }

  return pick(mountainPool, lock);
}

export function avatar(seed: number, gender: "men" | "women" = "men") {
  return `https://randomuser.me/api/portraits/${gender}/${seed}.jpg`;
}
