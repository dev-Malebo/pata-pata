export const restaurant = {
  name: "Pata Pata",
  legalName: "Pata Pata African Restaurant",
  tagline: "African plates and a late room on Fox Street.",
  phoneDisplay: "079 089 3676",
  phoneTel: "+27790893676",
  whatsapp: "27790893676",
  address: "286 Fox Street, Jeppestown, Johannesburg, 2094",
  area: "Maboneng Precinct",
  price: "R200–R400 a person",
  rating: "4.1",
  reviewCount: "2,147",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Pata+Pata+286+Fox+Street+Jeppestown+Johannesburg",
  mapsEmbed:
    "https://maps.google.com/maps?q=286%20Fox%20Street%2C%20Jeppestown%2C%20Johannesburg&z=16&output=embed",
  deliveryUrl:
    "https://www.ubereats.com/za/store/pata-pata-african-restaurant-maboneng/OxLvy5fWTOSuXuuKmTUX_Q",
  hours: [
    { day: "Monday", time: "08:00 – 23:30" },
    { day: "Tuesday", time: "08:00 – 23:30" },
    { day: "Wednesday", time: "08:00 – 23:30" },
    { day: "Thursday", time: "08:00 – 23:30" },
    { day: "Friday", time: "08:00 – 23:30", note: "Hours might differ" },
    { day: "Saturday", time: "08:00 – 23:30" },
    { day: "Sunday", time: "08:00 – 23:30" },
  ],
} as const;

export function whatsappHref(text?: string) {
  const base = `https://wa.me/${restaurant.whatsapp}`;
  if (!text) return base;
  return `${base}?text=${encodeURIComponent(text)}`;
}

export type Dish = {
  name: string;
  price: string;
  detail: string;
  popular?: boolean;
};

export type MenuSection = {
  id: string;
  title: string;
  lede: string;
  dishes: Dish[];
};

export const menu: MenuSection[] = [
  {
    id: "starters",
    title: "To start",
    lede: "Small plates from the pass, before the pot or the grill.",
    dishes: [
      {
        name: "Chicken livers",
        price: "R65",
        detail: "Pan-fried in a spicy tomato and onion relish, with homemade bread.",
      },
      {
        name: "Pata Pata wings",
        price: "R75",
        detail: "Sticky, spicy wings.",
      },
      {
        name: "Rooibos-smoked ostrich carpaccio",
        price: "R95",
        detail: "Thin-sliced ostrich, rooibos smoke and a citrus dressing.",
        popular: true,
      },
      {
        name: "Prawn salad",
        price: "R125",
        detail: "Prawns, leaves and avocado with a citrus dressing.",
        popular: true,
      },
    ],
  },
  {
    id: "pot",
    title: "From the pot",
    lede: "Long braises. The plates guests ask for by name.",
    dishes: [
      {
        name: "Mogodu",
        price: "R85",
        detail: "Slow-cooked tripe, with pap or a dumpling.",
        popular: true,
      },
      {
        name: "Tripe and trotters",
        price: "R95",
        detail: "A long braise, finished with the starch you choose.",
        popular: true,
      },
      {
        name: "Umleqwa chicken",
        price: "R145",
        detail: "Chicken cooked in the traditional pot style.",
        popular: true,
      },
      {
        name: "GoGo’s oxtail",
        price: "R165",
        detail: "Slow-braised oxtail in a rich gravy.",
        popular: true,
      },
      {
        name: "Beef short rib",
        price: "R185",
        detail: "Braised until it gives, with pap or rice and chakalaka.",
      },
      {
        name: "Lamb shank",
        price: "R195",
        detail: "In the house tomato sauce, with a starch of your choice.",
      },
    ],
  },
  {
    id: "grill",
    title: "Grill",
    lede: "Fire, lemon, and the hanging kebab the room is known for.",
    dishes: [
      {
        name: "Seafood hanging kebab",
        price: "R220",
        detail: "Prawns, calamari and line fish, grilled and served hanging.",
        popular: true,
      },
    ],
  },
  {
    id: "light",
    title: "Light meals",
    lede: "Burgers and plates that still come with the house sauce.",
    dishes: [
      {
        name: "The Pata Pata burger",
        price: "R95",
        detail:
          "200g beef patty, cheddar, tomato, onion, lettuce, pickles and house sauce, with chips.",
        popular: true,
      },
      {
        name: "Grilled chicken burger",
        price: "R85",
        detail: "Charred chicken, salad and chips.",
      },
      {
        name: "Chicken wings and chips",
        price: "R75",
        detail: "A smaller plate of the sticky wings.",
      },
      {
        name: "Fish and chips",
        price: "R85",
        detail: "Fried fish, chips and a lemon.",
      },
      {
        name: "Beef trinchado and chips",
        price: "R95",
        detail: "Beef strips in a peppery sauce, with chips.",
      },
      {
        name: "Pata Pata platter",
        price: "R180",
        detail: "A shared plate. Ask what the kitchen has put on it today.",
      },
    ],
  },
  {
    id: "sides",
    title: "Sides",
    lede: "Pap is the one. The rest keep it company.",
    dishes: [
      { name: "Pap", price: "R25", detail: "Smooth maize porridge." },
      { name: "Rice", price: "R25", detail: "Steamed." },
      { name: "Dumpling", price: "R30", detail: "Steamed, for gravy." },
      { name: "Chips", price: "R30", detail: "Hot and salted." },
      { name: "Chakalaka", price: "R30", detail: "Spiced tomato and bean relish." },
      { name: "Creamed spinach", price: "R35", detail: "The green plate people reorder." },
      { name: "Coleslaw", price: "R25", detail: "Cabbage, carrot, a little cream." },
    ],
  },
  {
    id: "dessert",
    title: "Dessert",
    lede: "A short list. Sweet, and not precious.",
    dishes: [
      {
        name: "Malva pudding",
        price: "R55",
        detail: "Warm sponge, apricot and custard.",
      },
      {
        name: "Peppermint crisp tart",
        price: "R50",
        detail: "The classic fridge tart.",
      },
      {
        name: "Ice cream, chocolate sauce",
        price: "R40",
        detail: "A plain bowl, done properly.",
      },
    ],
  },
];

export const signatures = [
  {
    name: "GoGo’s oxtail",
    price: "R165",
    detail: "A long braise, dark gravy, pap on the side.",
    image: "/photos/oxtail.jpg",
    alt: "Braised oxtail with pap, spinach and sweet potato on a worn wooden table",
  },
  {
    name: "Seafood hanging kebab",
    price: "R220",
    detail: "Prawns and calamari off the grill.",
    image: "/photos/kebab.jpg",
    alt: "Grilled prawns and calamari on a skewer with lemon",
  },
  {
    name: "Ostrich carpaccio",
    price: "R95",
    detail: "Rooibos smoke, cut thin.",
    image: "/photos/carpaccio.jpg",
    alt: "Thin slices of smoked game carpaccio with greens",
  },
  {
    name: "Pata Pata burger",
    price: "R95",
    detail: "House sauce, cheddar, chips.",
    image: "/photos/burger.jpg",
    alt: "A thick beef burger with cheddar, pickles and chips",
  },
] as const;
