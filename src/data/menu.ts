export type Diet = "veg" | "nonveg" | "both";

export type MenuItem = {
  name: string;
  description?: string;
  price: string;
  diet?: Diet;
};

export type MenuCategory = {
  id: string;
  title: string;
  note?: string;
  items: MenuItem[];
};

export const foodCategories: MenuCategory[] = [
  {
    id: "soups",
    title: "Soups",
    items: [
      {
        name: "Manchow Soup",
        description: "Made with mixed vegetables and served with crispy fried noodles",
        price: "275",
        diet: "veg",
      },
      {
        name: "Asparagus and Wild Mushroom Soup",
        description: "Grilled mushroom with sliced onion, served with fresh cream",
        price: "325",
        diet: "veg",
      },
      {
        name: "Cream of Mushroom / Broccoli / Tomato / Chicken",
        description: "Thick creamy soup served with bread croutons",
        price: "275 / 325",
        diet: "both",
      },
      {
        name: "Tom Yum Soup",
        description: "Thai-flavoured spicy broth seasoned with lemongrass and kaffir lime leaves",
        price: "325",
        diet: "veg",
      },
      {
        name: "Burmese Khao Suey Soup",
        description: "Thai curry paste, coconut milk, noodles, fried onion, garlic / chicken",
        price: "425 / 525",
        diet: "both",
      },
    ],
  },
  {
    id: "salads",
    title: "Salads",
    items: [
      { name: "Classic Green Salad", price: "225", diet: "veg" },
      {
        name: "Caesar Salad / Chicken Caesar Salad",
        description:
          "Iceberg lettuce, Parmesan-crusted croutons, served with creamy Caesar dressing",
        price: "375 / 425",
        diet: "both",
      },
      {
        name: "Baby Spinach Salad",
        description:
          "Pulled chicken, boiled egg wedges, garlic mustard aioli with romaine and red radish",
        price: "375",
        diet: "nonveg",
      },
      {
        name: "Red Apple and Walnut Salad",
        description:
          "Candied walnuts, pickled onions, fresh herbs, Malta orange with tangy orange dressing",
        price: "375",
        diet: "veg",
      },
      {
        name: "Greek Salad",
        description:
          "Feta cheese, cucumbers, tomatoes, bell peppers, olives and onions served with lemon dressing",
        price: "425",
        diet: "veg",
      },
    ],
  },
  {
    id: "munchies",
    title: "Munchies",
    items: [
      {
        name: "Masala Papads",
        description:
          "Roasted papadoms with finely diced onions, tomatoes and our in-house chef's special masala",
        price: "195",
        diet: "veg",
      },
      {
        name: "Peanut Masala",
        description: "Peanuts mixed with finely diced onions, tomatoes and in-house masala",
        price: "225",
        diet: "veg",
      },
      { name: "Spicy Potato Wedges", price: "245", diet: "veg" },
      { name: "American Cheese Corn Nuggets", price: "275", diet: "veg" },
      { name: "Cheese Chilli Toast", price: "325", diet: "veg" },
      {
        name: "KnightHouse Special Aloo Tikki",
        description:
          "Potato tikki, spiced green peas, oats khichdi, tamarind yogurt and mint chutney",
        price: "325",
        diet: "veg",
      },
      {
        name: "Masala Chicken Pop Corns",
        description:
          "Juicy and crispy chicken morsels sprinkled with chef's secret sauce blend and mayo",
        price: "425",
        diet: "nonveg",
      },
      {
        name: "Collage of Fries Veg / Chicken",
        description:
          "Assorted basket of fries, potato wedges, cheese corn nuggets and potato nuggets — or chicken fries, chicken wedges, chicken nuggets and chicken cheese shots",
        price: "425 / 475",
        diet: "both",
      },
    ],
  },
  {
    id: "premium",
    title: "Premium Food Selection",
    items: [
      {
        name: "KnightHouse Special Kadak Nath",
        description:
          "Tender pieces of Kadaknath chicken simmered in a blend of aromatic spices, onions, tomatoes and green chillies",
        price: "795",
        diet: "nonveg",
      },
      {
        name: "Tandoori Pomfret",
        description: "Whole pomfret marinated with curd and Indian spices, finished in a clay oven",
        price: "1295",
        diet: "nonveg",
      },
      {
        name: "Golden Fried Jumbo Prawns",
        description: "Pan-fried prawns in butter garlic sauce",
        price: "1295",
        diet: "nonveg",
      },
      {
        name: "Tandoori Tiger Prawns",
        description:
          "Tiger prawns marinated with yogurt, aromatic spices and tangy lemon juice, cooked to perfection in the tandoor",
        price: "1295",
        diet: "nonveg",
      },
    ],
  },
  {
    id: "sandwiches",
    title: "Sandwiches / Rolls / Wraps",
    items: [
      {
        name: "Grilled Veg Wrap",
        description: "Balsamic marinated grilled vegetables and cheddar cheese, served with salads",
        price: "325",
        diet: "veg",
      },
      {
        name: "Grilled Sandwich Veg / Non Veg",
        description:
          "English vegetables tossed with seasoning mix and cocktail mayo / chicken",
        price: "275 / 325",
        diet: "both",
      },
      {
        name: "Paneer Tikka Roll",
        description:
          "Paneer tikka tossed in onion rings and curd with garam masala, served with mint sauce",
        price: "375",
        diet: "veg",
      },
      {
        name: "Paneer Shawarma Roll",
        description:
          "Tender paneer cubes marinated with a medley of Middle Eastern spices, served with vegetable coleslaw",
        price: "375",
        diet: "veg",
      },
      {
        name: "Chicken Shawarma Roll",
        description: "Arabic-style chargrilled chicken served with vegetable coleslaw",
        price: "425",
        diet: "nonveg",
      },
      {
        name: "Classic Club Sandwich",
        description:
          "Chef's special sandwich on multi-grain or sourdough, layered with vegetable coleslaw, cucumber, tomato and cheddar cheese, served with creamy cocktail sauce",
        price: "425",
        diet: "veg",
      },
      {
        name: "Veg Empanadillas",
        description: "Flaky pastry pockets filled with a savoury medley of seasonal vegetables",
        price: "425",
        diet: "veg",
      },
    ],
  },
  {
    id: "bruschetta",
    title: "Bruschetta / Garlic Bread",
    items: [
      { name: "Tomato Bruschetta", price: "325", diet: "veg" },
      { name: "Mushroom and Avocado Bruschetta", price: "375", diet: "veg" },
      { name: "Jalapeño Garlic Bread", price: "375", diet: "veg" },
      { name: "Cheese Garlic Bread", price: "375", diet: "veg" },
      {
        name: "Mughlai Style Tandoori Murgh Bruschetta",
        price: "475",
        diet: "nonveg",
      },
    ],
  },
  {
    id: "pizza",
    title: "Pizza / Pides",
    note: "Pizza prices listed as 6\" / 10\"",
    items: [
      {
        name: "Classic Margherita",
        description: "Tomato sauce, mozzarella, Parmesan and fresh basil",
        price: "325 / 525",
        diet: "veg",
      },
      {
        name: "Farmers Veggie Delight",
        description: "Tomato sauce, mozzarella, Parmesan, bell pepper, onion and mushroom",
        price: "345 / 545",
        diet: "veg",
      },
      {
        name: "Veggie Extravaganza",
        description: "Babycorn, broccoli, bell peppers, onion and mushroom",
        price: "345 / 545",
        diet: "veg",
      },
      {
        name: "Mediterranean Veg / Chicken",
        description:
          "Tomato and pesto base, mozzarella, feta, onions, cherry tomatoes and black olives",
        price: "345 / 575",
        diet: "both",
      },
      {
        name: "Chicken Tikka Bonanza",
        description: "Chef's special tomato base, chicken tikka, mozzarella, Parmesan and onions",
        price: "375 / 575",
        diet: "nonveg",
      },
      {
        name: "Greek-inspired Feta Cheese Pide",
        description: "Butter, garlic, pine nuts, feta cheese, spinach and toasted flax seeds",
        price: "575",
        diet: "veg",
      },
      {
        name: "Rocket and Mushroom Pide",
        description: "Mushroom, herb-marinated rocket leaves and mozzarella cheese",
        price: "575",
        diet: "veg",
      },
      {
        name: "Fusion Bhuna Mutton Pide",
        description:
          "Ground mutton, spiced and marinated, with egg, mozzarella cheese and fresh rosemary",
        price: "625",
        diet: "nonveg",
      },
      {
        name: "Grilled Chicken Pide Sensation",
        description:
          "Cooked chicken chunks, mozzarella cheese, wine-muddled onion and fresh coriander",
        price: "625",
        diet: "nonveg",
      },
    ],
  },
  {
    id: "euro-veg",
    title: "European and Pan Asian Starters",
    items: [
      { name: "Honey Chilli Potato", price: "345", diet: "veg" },
      { name: "Chilli Paneer", price: "375", diet: "veg" },
      { name: "Baked Cheese Nachos", price: "345", diet: "veg" },
      { name: "Crispy Corn and Cheese Fritters", price: "375", diet: "veg" },
      { name: "Diffused Cheese Bombs", price: "375", diet: "veg" },
      { name: "Veg Spring Rolls", price: "375", diet: "veg" },
      { name: "Crunchy Mushroom Duplex", price: "375", diet: "veg" },
      { name: "Crispy Salt and Pepper", price: "425", diet: "veg" },
      { name: "Noodles — Hakka / Chilli Garlic / Szechuan", price: "425", diet: "veg" },
      { name: "Veg Manchurian", price: "425", diet: "veg" },
      { name: "Falafel and Hummus Pockets", price: "425", diet: "veg" },
      { name: "Cheesy Cigar Rolls", price: "425", diet: "veg" },
      { name: "Mac and Cheese Bites", price: "425", diet: "veg" },
      { name: "Corn and Mushroom Quesadillas", price: "445", diet: "veg" },
    ],
  },
  {
    id: "euro-nonveg",
    title: "European and Pan Asian Non Veg Starters",
    items: [
      { name: "Hakka Noodles / Chilli Garlic / Szechuan — Chicken", price: "375", diet: "nonveg" },
      { name: "Drums of Heaven", price: "425", diet: "nonveg" },
      { name: "Chilli Chicken", price: "425", diet: "nonveg" },
      { name: "Mexican Chicken Quesadillas", price: "425", diet: "nonveg" },
      { name: "Baked Chicken Cheese Nachos", price: "425", diet: "nonveg" },
      { name: "Peri Peri Chicken", price: "425", diet: "nonveg" },
      { name: "Chicken Salt and Pepper", price: "425", diet: "nonveg" },
      { name: "Kung Pao Chicken", price: "425", diet: "nonveg" },
      { name: "BBQ Chicken Wings", price: "475", diet: "nonveg" },
      { name: "Mediterranean Grilled Chicken", price: "475", diet: "nonveg" },
      { name: "Fish Fingers", price: "475", diet: "nonveg" },
      { name: "Chicken 65", price: "475", diet: "nonveg" },
      { name: "Chipotle Prawns", price: "625", diet: "nonveg" },
    ],
  },
  {
    id: "tandoor-veg",
    title: "Indian Tandoor Starters — Veg",
    items: [
      { name: "Classic Paneer Tikka", price: "445", diet: "veg" },
      { name: "Tandoori Stuffed Shroom", price: "445", diet: "veg" },
      { name: "Dahi Ke Kebab — Chef's Special", price: "445", diet: "veg" },
      { name: "Soya Bombs — Achari / Malai / Haryali", price: "445", diet: "veg" },
      { name: "Tandoori Malai Broccoli — Chef's Special", price: "475", diet: "veg" },
      { name: "Kashmiri Seekh Kebab — Chef's Special", price: "475", diet: "veg" },
      { name: "Zimikand Ki Galouti", price: "525", diet: "veg" },
      { name: "Kebab Platter", price: "745", diet: "veg" },
    ],
  },
  {
    id: "tandoor-nonveg",
    title: "Indian Tandoor Starters — Non Veg",
    items: [
      { name: "Tandoori Chicken", price: "425", diet: "nonveg" },
      { name: "Classic Chicken Tikka / Malai Tikka", price: "525", diet: "nonveg" },
      { name: "Andhra Style Chicken Skewers", price: "575", diet: "nonveg" },
      { name: "Nizami Seekh Kebab — Chef's Special", price: "525", diet: "nonveg" },
      { name: "Tawa Mutton — Chef's Special", price: "625", diet: "nonveg" },
    ],
  },
];

export const drinkCategories: MenuCategory[] = [
  {
    id: "beer",
    title: "Beer",
    note: "Pints from ₹300 to ₹545. Buckets of five from ₹1,375 to ₹2,475.",
    items: [
      { name: "Hoegaarden", price: "Pint / Bucket" },
      { name: "Corona", price: "Pint / Bucket" },
      { name: "Bira White", price: "Pint / Bucket" },
      { name: "Heineken", price: "Pint / Bucket" },
      { name: "Budweiser Premium", price: "Pint / Bucket" },
      { name: "Kingfisher Ultra", price: "Pint / Bucket" },
      { name: "Bira Blonde", price: "Pint / Bucket" },
      { name: "Carlsberg Smooth", price: "Pint / Bucket" },
      { name: "Tuborg Green", price: "Pint / Bucket" },
      { name: "Kingfisher Premium", price: "Pint / Bucket" },
      { name: "Breezer", price: "Pint / Bucket" },
    ],
  },
  {
    id: "white-wine",
    title: "White Wine",
    note: "Glass ₹625–₹645 · Bottle ₹3,075–₹3,175",
    items: [
      { name: "Sula Sauvignon Blanc", price: "625 / 3,075" },
      { name: "Ag 47 Chardonnay", price: "Glass / Bottle" },
      { name: "Two Oceans Chardonnay", price: "Glass / Bottle" },
      { name: "Jacob's Creek Chardonnay", price: "Glass / Bottle" },
      { name: "Outback Jack Chardonnay", price: "Glass / Bottle" },
    ],
  },
  {
    id: "red-wine",
    title: "Red Wine",
    note: "Glass ₹625–₹645 · Bottle ₹3,075–₹3,175",
    items: [
      { name: "Sula Shiraz Cabernet", price: "Glass / Bottle" },
      { name: "Ag 47 Malbec Shiraz", price: "Glass / Bottle" },
      { name: "Two Oceans Pinotage", price: "Glass / Bottle" },
      { name: "Jacob's Creek Shiraz", price: "Glass / Bottle" },
    ],
  },
  {
    id: "rose-wine",
    title: "Rosé Wine",
    items: [
      { name: "Sula Rosé", price: "625 / 3,075" },
      { name: "Mateus", price: "875 / 4,175" },
    ],
  },
  {
    id: "sparkling",
    title: "Champagne / Sparkling",
    items: [
      { name: "Moët & Chandon", price: "20,975" },
      { name: "Laurent-Perrier", price: "20,975" },
      { name: "Chandon Brut", price: "5,975" },
      { name: "Cinzano Prosecco", price: "5,975" },
      { name: "Freixenet Cordon Negro Brut", price: "4,975" },
    ],
  },
  {
    id: "liit",
    title: "Knight's Special LIITs",
    items: [
      { name: "Cyclone", price: "795" },
      { name: "Knightangle", price: "795" },
      { name: "Classic", price: "795" },
      { name: "Southern Sipper", price: "845" },
    ],
  },
  {
    id: "sangaria",
    title: "Sangaria",
    items: [
      { name: "Rosé", price: "675" },
      { name: "Red / White", price: "625" },
    ],
  },
  {
    id: "shooters",
    title: "Shooters",
    items: [
      { name: "Flaming Lamborghini", price: "825" },
      { name: "Jägerbomb", price: "595" },
      { name: "B-52", price: "445" },
      { name: "Blue Kamikaze", price: "425" },
    ],
  },
  {
    id: "cocktails",
    title: "Classic Cocktails",
    note: "All classic cocktails ₹545",
    items: [
      { name: "Bloody Mary", price: "545" },
      { name: "Cosmopolitan", price: "545" },
      { name: "Sex on the Beach", price: "545" },
      { name: "Tequila Sunrise", price: "545" },
      { name: "Piña Colada", price: "545" },
      { name: "Margarita", price: "545" },
      { name: "Martini", price: "545" },
      { name: "Old Fashioned", price: "545" },
      { name: "Whisky Sour", price: "545" },
      { name: "Mojito", price: "545" },
    ],
  },
  {
    id: "mocktails",
    title: "Mocktails",
    note: "All mocktails ₹345",
    items: [
      { name: "Spicy Guava", price: "345" },
      { name: "Pink Shade", price: "345" },
      { name: "Fairy Tale", price: "345" },
      { name: "Cilantro", price: "345" },
    ],
  },
  {
    id: "shakes",
    title: "Shakes",
    items: [
      { name: "Café Frappé", price: "275–375" },
      { name: "Peanut Butter and Banana", price: "275–375" },
      { name: "Double Oreo", price: "275–375" },
      { name: "Chocolate", price: "275–375" },
      { name: "Strawberry Banana", price: "275–375" },
      { name: "Choco-Brownie", price: "275–375" },
    ],
  },
  {
    id: "energy",
    title: "Energy Zone",
    items: [
      { name: "Red Bull", price: "295" },
      { name: "Classic Red Bull Vodka", price: "525" },
      { name: "Red Bull Tropical Gin", price: "525" },
    ],
  },
  {
    id: "mixers",
    title: "Mixers & Chasers",
    items: [
      { name: "Aerated Drinks", price: "145–195" },
      { name: "Fresh Lime Water", price: "145–195" },
      { name: "Canned Juice", price: "145–195" },
      { name: "Fresh Lime Soda", price: "145–195" },
      { name: "Tonic Water / Ginger Ale", price: "145–195" },
      { name: "Mineral Water", price: "MRP" },
    ],
  },
];

export const houseSpecials = [
  {
    name: "KnightHouse Special Aloo Tikki",
    description: "Potato tikki, spiced green peas, oats khichdi, tamarind yogurt and mint chutney.",
    price: "325",
    diet: "veg" as const,
  },
  {
    name: "KnightHouse Special Kadak Nath",
    description:
      "Tender Kadaknath chicken simmered with aromatic spices, onions, tomatoes and green chillies.",
    price: "795",
    diet: "nonveg" as const,
  },
  {
    name: "Knight's Special LIITs",
    description: "Cyclone, Knightangle, Classic — and Southern Sipper.",
    price: "795–845",
    diet: undefined,
  },
];
