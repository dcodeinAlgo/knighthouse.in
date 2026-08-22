export const site = {
  name: "KnightHouse",
  legalName: "Knighthouse",
  tagline: "Brewery · Cocktails · Cuisine",
  statement: "The House of Knights",
  description:
    "Step into Knighthouse: craft brews, artisanal cocktails, global flavours. A knightly lounge in C Scheme, Jaipur.",
  bio: "Step into Knighthouse: Craft Brews, Artisanal Cocktails, Global Flavors. Experience the luxe of a knightly affair.",
  url: "https://knighthouse.in",
  city: "Jaipur",
  address: {
    line: "Bhagwan Das Rd, Panch Batti, C Scheme, Ashok Nagar",
    city: "Jaipur",
    region: "Rajasthan",
    postalCode: "302001",
    country: "India",
    countryCode: "IN",
    formatted:
      "Bhagwan Das Rd, Panch Batti, C Scheme, Ashok Nagar, Jaipur, Rajasthan 302001",
  },
  phoneDisplay: "079999 97747",
  phoneTel: "+917999997747",
  instagram: "https://www.instagram.com/knighthouse_jaipur/",
  instagramHandle: "@knighthouse_jaipur",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Knighthouse%2C+Bhagwan+Das+Rd%2C+Panch+Batti%2C+C+Scheme%2C+Jaipur",
  mapsEmbed:
    "https://maps.google.com/maps?q=Knighthouse%2C%20Bhagwan%20Das%20Rd%2C%20Panch%20Batti%2C%20C%20Scheme%2C%20Jaipur&z=16&output=embed",
  whatsappUrl:
    "https://wa.me/917999997747?text=Hello%20KnightHouse%2C%20I%27d%20like%20to%20know%20more%20about%20visiting%20the%20caf%C3%A9.",
  hoursNote: "Open through the evening. Closes midnight.",
  landmark: "Look for the KnightHouse sign at Polo Inn & Suites.",
  amenities: ["Rooftop seating", "Outdoor seating", "Live music"] as const,
  rating: {
    value: 4.5,
    googleCount: 1170,
    sources: [
      { name: "Google", value: 4.5, count: 1170 },
      { name: "Zomato", value: 4.5, count: 4333 },
      { name: "EazyDiner", value: 4.5, count: 1011 },
      { name: "Justdial", value: 4.5, count: 4276 },
    ],
  },
  welcome:
    "Where the art of brewing meets the mastery of mixology, culminating in a feast fit for kings and queens. Raise your glass to the noble pursuit of flavour and the camaraderie of the table.",
  overlay: "Where elegance meets exhilaration.",
  serviceCharge: "We levy 5% service charge extra. Government taxes extra as applicable.",
  dietaryNote:
    "Should you have any dietary restrictions or requirements, please inform a member before placing the order.",
} as const;

export const navLinks = [
  { href: "/#the-house", label: "The House" },
  { href: "/menu", label: "Menu" },
  { href: "/#experience", label: "Experience" },
  { href: "/#gallery", label: "Gallery" },
  { href: "/#visit", label: "Visit" },
] as const;
