// ---------------------------------------------------------------------------
// SITE CONFIG — edit this file to update brand, contact & social details
// site-wide. Everything here is dummy/placeholder content for launch.
// ---------------------------------------------------------------------------

export const siteConfig = {
  name: "Blue Peak Holidays",
  shortName: "Blue Peak",
  tagline: "Explore · Discover · Create Memories",
  description:
    "Blue Peak Holidays designs small-group and private tours across the Himalayas, coastal India and a handful of international destinations — planned by people who have actually been there.",
  foundedYear: 2013,

  contact: {
    // All values below are placeholders — replace with your real details.
    email: "xoniermridul@gmail.com",
    phoneDisplay: "+91 98765 43210",
    phoneHref: "+919876543210",
    whatsappNumber: "919876543210", // no + or spaces, used for wa.me links
    officeName: "Blue Peak Holidays — Head Office",
    addressLines: [
      "4th Floor, Aravali Heights, Sector 18",
      "Gurugram, Haryana 122015, India",
    ],
    hours: [
      { label: "Mon – Sat", value: "9:30 AM – 7:00 PM" },
      { label: "Sunday", value: "10:00 AM – 3:00 PM" },
    ],
    mapEmbedSrc:
      "https://maps.google.com/maps?q=Gurugram,Haryana,India&t=&z=12&ie=UTF8&iwloc=&output=embed",
  },

  socials: [
    { label: "Instagram", href: "https://instagram.com" },
    { label: "Facebook", href: "https://facebook.com" },
    { label: "YouTube", href: "https://youtube.com" },
  ],

  // Optional: sign up free at https://web3forms.com with the email above,
  // paste the access key here, and the contact form will send real emails
  // without any backend. Leave blank to fall back to a pre-filled mailto link.
  // See README.md → "Wiring up the contact form" for the 2-minute setup.
  web3FormsAccessKey: "",
};

export const whatsappHref = (message: string) =>
  `https://wa.me/${siteConfig.contact.whatsappNumber}?text=${encodeURIComponent(message)}`;
