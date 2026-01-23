import { ChefHat, Heart, Package, Calendar, Sparkles } from 'lucide-react';
import { type FC } from 'react';

export interface Service {
  title: string;
  subtitle: string;
  icon: FC<{ className?: string }>;
  color: string;
  bullets: string[];
  pricing: string[];
}

export const services: Service[] = [
  {
    title: "All-Inclusive Event Food",
    subtitle: "I Shop + Cook",
    icon: ChefHat,
    color: "from-orange-500 to-red-500",
    bullets: [
      "Custom menu planning + customization",
      "Grocery shopping",
      "Cooking (on-site or drop-off)",
      "Light packaging + serving setup (drop-off)",
      "Optional plating guidance + serving notes",
    ],
    pricing: [
      "2 people → $225",
      "Up to 6 guests → $275",
      "7–9 guests → $300",
      "10–12 guests → $350",
      "13–15 guests → $425",
      "16–20 guests → $500–$550",
    ],
  },
  {
    title: "Budget Assist",
    subtitle: "You Shop, I Cook",
    icon: Heart,
    color: "from-pink-500 to-rose-500",
    bullets: [
      "More affordable because you cover groceries",
      "Still includes menu support + cooking skill + prep",
      "Kitchen organization, cleanup, and meal packing",
    ],
    pricing: ["Drop-off cooking → $200", "On-site cooking → $250 (includes travel time)"],
  },
  {
    title: "Heat + Eat Meal Kits",
    subtitle: "Weekly Service",
    icon: Package,
    color: "from-purple-500 to-indigo-500",
    bullets: [
      "Fridge-ready meals labeled with heating instructions",
      "Seasonal rotation + customization for spice/dietary needs",
    ],
    pricing: [
      "For 1 person: 3 → $60 | 5 → $100 | 7 → $140",
      "For 2 people: 3 → $120 | 5 → $180 | 7 → $250",
      "Family of 4: 3 → $200 | 5 → $300 | 7 → $400",
    ],
  },
  {
    title: "Meal Prep Program",
    subtitle: "Weekly / Bi-Weekly Batches",
    icon: Calendar,
    color: "from-blue-500 to-cyan-500",
    bullets: [
      "Choose meal count + variety tier",
      "Share preferences (likes/dislikes, spice level, allergies)",
      "I send options or fully curate your menu",
      "Meals are prepared, labeled, ready to heat + eat",
      "No chicken breast? No problem — thighs, drumsticks, beef, turkey, lamb, and more",
    ],
    pricing: [
      "Tier 1: $20/meal (2 meals/week repeated)",
      "Tier 2: $23/meal (4 meals/week) — Most Popular",
      "Tier 3: $26/meal (6 meals/week)",
      "Add-ons: Generous portions +$2/meal • Delivery $15/drop-off",
      "Delivery/pickup: one at start of week OR split mid-week for freshness (extra fee may apply)",
    ],
  },
  {
    title: "Event Setup + Styling",
    subtitle: "Optional Add-On",
    icon: Sparkles,
    color: "from-amber-500 to-orange-500",
    bullets: [
      "Table setup + plating layout",
      "Light decor styling (simple + clean)",
      "Packaging + presentation setup (labels, notes, reheating cards)",
      "Picnic-style presentation (basket / blanket / cute arrangement)",
    ],
    pricing: ["Basic setup → $60", "Picnic / gifting setup → $85", "Full vibe setup → $120"],
  },
];
