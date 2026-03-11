import { ShoppingCart, Clock, MapPin, CheckCircle, Users, Star, Heart, Calendar } from 'lucide-react';

export const perfectForItems = [
  { emoji: '❤️', title: 'Date Nights', desc: 'Romantic dinners at home without the cleanup' },
  { emoji: '🎂', title: 'Birthdays', desc: 'Celebrate with custom menus they\'ll love' },
  { emoji: '🏡', title: 'Hosting Guests', desc: 'Impress friends and family effortlessly' },
  { emoji: '🎉', title: 'Family Gatherings', desc: 'Feed everyone without the stress' },
];

export const howItWorksSteps = [
  {
    step: '01',
    icon: Calendar,
    title: 'Tell Me About Your Event',
    desc: 'Share the date, guest count, occasion, and any dietary needs'
  },
  {
    step: '02',
    icon: ShoppingCart,
    title: 'I Plan Your Menu',
    desc: 'Custom menu created just for you — we\'ll collaborate until it\'s perfect'
  },
  {
    step: '03',
    icon: Clock,
    title: 'I Shop & Cook',
    desc: 'I source ingredients and prepare everything fresh on or before your event'
  },
  {
    step: '04',
    icon: CheckCircle,
    title: 'You Enjoy',
    desc: 'Food is plated, served, and ready. I handle light cleanup too'
  },
];

export const whatsIncludedItems = [
  { icon: Users, title: 'Custom Menu Planning', desc: 'Work with me to create the perfect menu for your event and guests' },
  { icon: ShoppingCart, title: 'All Grocery Shopping', desc: 'I source all ingredients — fresh, quality, and ready to cook' },
  { icon: Clock, title: 'Cooking (On-Site or Drop-Off)', desc: 'Cook at your place for a live experience, or deliver ready-to-serve' },
  { icon: CheckCircle, title: 'Plating & Presentation', desc: 'Food beautifully plated and presented, ready to impress' },
  { icon: MapPin, title: 'Light Setup & Cleanup', desc: 'I set up the spread and handle light cleanup afterward' },
  { icon: Heart, title: 'Flexible Service Options', desc: 'Choose between on-site cooking or convenient drop-off delivery' },
];

export const sampleMenus = [
  {
    title: 'Intimate Dinner (2-3 Courses)',
    serves: 'Serves 2+ people',
    price: 'From $225 (Varies by courses & protein)',
    items: [
      { label: 'Appetizer', desc: 'Garlic butter shrimp with herb crostini' },
      { label: 'Main', desc: 'Pan-seared salmon, creamy garlic parmesan pasta, roasted vegetables' },
      { label: 'Dessert', desc: 'Seasonal fruit platter or custom sweet' }
    ]
  },
  {
    title: 'Family-Style Celebration',
    serves: 'Serves 4+ people',
    price: 'From $350 (Flexible based on menu)',
    items: [
      { desc: 'Jollof rice party platter + grilled proteins' },
      { desc: 'Honey garlic chicken thighs or BBQ beef' },
      { desc: 'Mac & cheese + fried plantain + mixed salad' },
      { desc: 'Service Your Way: Plated, Buffet, or Family-Style' }
    ]
  }
];

export const pricingTiers = [
  {
    label: 'Small gatherings (2-4)',
    price: '$225-$350'
  },
  {
    label: 'Medium events (6-10)',
    price: '$400-$550'
  },
  {
    label: 'Large celebrations (12+)',
    price: 'Custom quote'
  }
];
