// Single source of truth for business facts shown on the site.
// Mirrors "Eats by Michelle: how the business works today" (Nov 27, 2026).

export const site = {
  name: 'Eats by Michelle',
  url: 'https://eatsbymichelle.com',
  tagline: 'Made with love',
  hook: 'Comfort food, elevated',
  city: 'Halifax',
  region: 'NS',
  phoneDisplay: '902-318-8172',
  phoneHref: 'tel:+19023188172',
  instagramHandle: '@eats.bymichelle',
  instagramUrl: 'https://www.instagram.com/eats.bymichelle/',
  returnYear: 2027,
  allergenNote: 'May contain allergens: dairy, gluten.',
  payment: 'E-transfer or cash',
} as const;

export const cuisines = ['Caribbean', 'African', 'Mediterranean', 'Asian'];

export const favourites = [
  { name: 'Oxtail and jollof rice', note: 'Slow braised, deeply seasoned' },
  { name: 'Chicken schnitzel', note: 'Mushroom cream sauce, roasted potatoes and salad' },
  { name: 'Beef biryani', note: 'Spiced rice, fried onions, tender beef' },
  { name: 'Slow cooked Moroccan brisket', note: 'With tomato ragu' },
  { name: 'Sadza and haifiridzi', note: 'A taste of home' },
  { name: 'Butternut ravioli', note: 'Sage butter sauce' },
];

export const howItsCooked = [
  'Overnight marinating',
  'Low and slow braising',
  'Ghee toasted rice',
  'Salads and sides that go well beyond a plain garden salad',
];

export const mealPrepSteps = [
  { when: 'Thursday or Friday', what: "The week's menu of 3 dishes is posted on Instagram." },
  { when: 'By Saturday 12pm', what: 'Order as many meals as you like from the 3 dishes.' },
  { when: 'Sunday by 5pm', what: 'Food is ready for pickup, or $10 delivery.' },
];

export const prices = [
  { label: 'Weekly menu dish', price: '$20' },
  { label: 'Custom or extra dish', price: '$25' },
  { label: 'Premium meat (short rib, oxtail, lamb, steak)', price: '$30' },
  { label: 'Delivery', price: '$10 per order' },
];
