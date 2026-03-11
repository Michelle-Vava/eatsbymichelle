import { Soup, Flame, UtensilsCrossed, Drumstick } from 'lucide-react';

export const menuCategories = [
  {
    title: "Comfort + Creamy",
    items: ["Creamy chicken thigh pasta", "Butter chicken + basmati", "Garlic parmesan wings"],
    icon: Soup,
    gradient: "from-amber-400 to-orange-500",
    bgColor: "bg-amber-50",
    iconColor: "text-amber-600"
  },
  {
    title: "African-Inspired",
    items: ["Jollof rice + chicken thighs", "Spicy beef stew + rice", "Fried rice + beef strips"],
    icon: Flame,
    gradient: "from-red-500 to-orange-600",
    bgColor: "bg-red-50",
    iconColor: "text-red-600"
  },
  {
    title: "Asian Bowls",
    items: ["Teriyaki beef bowl", "Stir-fry noodles + veggies", "Garlic soy chicken"],
    icon: UtensilsCrossed,
    gradient: "from-orange-400 to-amber-500",
    bgColor: "bg-orange-50",
    iconColor: "text-orange-600"
  },
  {
    title: "Grilled + Hearty",
    items: ["Charred chicken + seasoned rice", "BBQ wings + sides", "Suya-style beef"],
    icon: Drumstick,
    gradient: "from-orange-600 to-red-600",
    bgColor: "bg-orange-50",
    iconColor: "text-orange-700"
  }
];
