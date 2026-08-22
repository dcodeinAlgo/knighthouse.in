const insta = (file: string) => `/insta-images/${file}`;

export const cafe = {
  belongGraphic: insta("Screenshot 2026-08-22 131840.png"),
  brandedCocktail: insta("Screenshot 2026-08-22 131911.png"),
  pressFeature: insta("Screenshot 2026-08-22 131930.png"),
  chefFire: insta("Screenshot 2026-08-22 131951.png"),
  pizza: insta("Screenshot 2026-08-22 132011.png"),
  loungeLanterns: insta("Screenshot 2026-08-22 132028.png"),
  letterSunset: insta("Screenshot 2026-08-22 132047.png"),
  cocktailTray: insta("Screenshot 2026-08-22 132105.png"),
  platedService: insta("Screenshot 2026-08-22 132121.png"),
  guestTankard: insta("Screenshot 2026-08-22 132140.png"),
  pastries: insta("Screenshot 2026-08-22 132201.png"),
  greatHall: insta("Screenshot 2026-08-22 132234.png"),
  knightStatue: insta("Screenshot 2026-08-22 132257.png"),
  giraffeNight: insta("Screenshot 2026-08-22 132317.png"),
  roseTable: insta("Screenshot 2026-08-22 132334.png"),
  rooftopDusk: insta("Screenshot 2026-08-22 132356.png"),
  djNight: insta("Screenshot 2026-08-22 132419.png"),
  aerialNight: insta("Screenshot 2026-08-22 132512.png"),
  mezze: insta("Screenshot 2026-08-22 132535.png"),
  maskCocktail: insta("Screenshot 2026-08-22 132609.png"),
} as const;

export type GalleryItem = {
  src: string;
  alt: string;
  caption: string;
  span: "wide" | "tall" | "square";
};

export const gallery: GalleryItem[] = [
  {
    src: cafe.knightStatue,
    alt: "Life-sized knight on horseback beneath a chandelier, flanked by glowing KnightHouse crests",
    caption: "The House welcomes you",
    span: "wide",
  },
  {
    src: cafe.greatHall,
    alt: "Long lounge with leather sofas, glowing tables and a moss-lined ceiling of lanterns",
    caption: "The great hall",
    span: "tall",
  },
  {
    src: cafe.brandedCocktail,
    alt: "Amber cocktail in a crystal glass, lifted above a KnightHouse coaster and leather chair",
    caption: "A glass from the House",
    span: "square",
  },
  {
    src: cafe.loungeLanterns,
    alt: "Leather lounge with gothic lanterns and framed knight artwork on the walls",
    caption: "Lanterns and leather",
    span: "tall",
  },
  {
    src: cafe.pizza,
    alt: "Vegetable pizza on a rustic wooden board with broccoli, peppers and melted cheese",
    caption: "From the kitchen",
    span: "square",
  },
  {
    src: cafe.cocktailTray,
    alt: "A KnightHouse server presenting four cocktails on a black tray against a glowing bar",
    caption: "Four for the table",
    span: "wide",
  },
  {
    src: cafe.rooftopDusk,
    alt: "Rooftop terrace at dusk with woven chairs, a giraffe chandelier and the Jaipur skyline",
    caption: "Open to the city",
    span: "wide",
  },
  {
    src: cafe.chefFire,
    alt: "Chef working a wok as a burst of flame rises in the KnightHouse kitchen",
    caption: "The hearth",
    span: "tall",
  },
  {
    src: cafe.platedService,
    alt: "Server in a KnightHouse shirt presenting a plated dish over a marble table",
    caption: "To the table",
    span: "square",
  },
  {
    src: cafe.guestTankard,
    alt: "Guest laughing at a table with a wooden tankard and the KnightHouse crest on a chair",
    caption: "The fellowship",
    span: "square",
  },
  {
    src: cafe.pastries,
    alt: "Crescent pastries on a long ceramic plate with herb oil and creamy garlic dip",
    caption: "Crisp folds",
    span: "square",
  },
  {
    src: cafe.giraffeNight,
    alt: "Black giraffe statue holding a crystal chandelier against the night sky",
    caption: "On the terrace",
    span: "tall",
  },
  {
    src: cafe.mezze,
    alt: "Mediterranean mezze platter with hummus, tabbouleh, cigar rolls and pickles",
    caption: "The mezze",
    span: "square",
  },
  {
    src: cafe.letterSunset,
    alt: "Hands holding a KnightHouse letter card on the rooftop at sunset",
    caption: "A letter from the House",
    span: "square",
  },
  {
    src: cafe.aerialNight,
    alt: "Night view of the KnightHouse rooftop, neon sign and circular crest over Jaipur",
    caption: "The House at night",
    span: "wide",
  },
  {
    src: cafe.djNight,
    alt: "DJ performing at KnightHouse with a Pioneer mixer and a crowd behind",
    caption: "The night opens",
    span: "tall",
  },
  {
    src: cafe.roseTable,
    alt: "Couple dining by candlelight at a table covered in rose petals",
    caption: "An evening at the table",
    span: "square",
  },
  {
    src: cafe.maskCocktail,
    alt: "Gold-masked figure offering a garnished orange cocktail at the bar",
    caption: "Theatre at the bar",
    span: "square",
  },
  {
    src: cafe.belongGraphic,
    alt: "KnightHouse graphic reading You Belong at KnightHouse with the house crest",
    caption: "You belong here",
    span: "square",
  },
  {
    src: cafe.pressFeature,
    alt: "KnightHouse Instagram feature graphic with Times of India nightlife coverage",
    caption: "From the city papers",
    span: "wide",
  },
];
