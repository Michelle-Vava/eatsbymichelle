import { motion } from 'framer-motion';
import { ChefHat, ShoppingCart, Calendar, Utensils, Sparkles } from 'lucide-react';
import ServiceFlipCard from './ServiceFlipCard';

export default function Services() {
  const services = [
    {
      title: 'All-Inclusive Event Food',
      tagline: 'I shop, I cook, you enjoy.',
      tag: 'Premium',
      tagColor: 'bg-gradient-to-r from-amber-400 to-yellow-500 text-white',
      highlights: [
        '🛒 Custom menu planning + personalization',
        '🛒 Grocery shopping included (ingredients covered)',
        '🍳 Cooking (on-site or drop-off)',
        '📦 Light packaging + serving setup included',
        '✨ Great for dates, birthdays, hosting, and gifting'
      ],
      price: '$225 (2 people)',
      fullDescription: 'This is the full-service experience. You tell me the vibe, I plan the menu, shop for ingredients, and cook everything with generous portions and restaurant-style flavor — so you can relax and enjoy.',
      included: [
        'Menu planning + custom options based on your taste',
        'Grocery shopping + ingredient coordination',
        'Cooking service (on-site OR prepared for delivery)',
        'Light packaging + serving layout support',
        'Basic cleanup (kitchen reset + tidy work area)'
      ],
      bestFor: [
        'Date nights + romantic dinners',
        'Small gatherings + hosting friends',
        'Birthday dinners + celebrations',
        'Gifted meals for someone special'
      ],
      howItWorks: [
        'Choose your service + guest count',
        'I send menu options (or fully curate for you)',
        'You confirm your menu + dietary needs',
        'Pay deposit to secure your booking',
        'Service day: delivery or on-site cooking'
      ],
      pricing: [
        { label: '2 people', value: '$225+' },
        { label: 'Up to 6 guests', value: '$275+' },
        { label: 'Larger events', value: 'Custom quote' }
      ],
      addOns: [
        'Delivery drop-off → +$15 (depending on distance)',
        'Event setup + styling → available (see add-ons)'
      ],
      ctaText: 'Book This Service',
      icon: <ChefHat className="w-8 h-8" />
    },
    {
      title: 'Budget Assist',
      tagline: 'You shop, I cook.',
      tag: 'Best Value',
      tagColor: 'bg-gradient-to-r from-green-400 to-emerald-500 text-white',
      highlights: [
        '✨ Affordable option (you cover groceries)',
        '🍳 Still includes menu planning + prep support',
        '🍳 On-site cooking OR drop-off cooking available',
        '📦 Portioning + light packaging included',
        '✨ Perfect for busy weeks on a budget'
      ],
      price: 'Drop-off: $200 | On-site: $250',
      fullDescription: 'This is for people who want chef-quality meals without the full grocery cost. You purchase the groceries, and I handle the cooking, prep, portioning, and flavor — so you still eat amazing, just smarter.',
      included: [
        'Menu planning help + meal suggestions',
        'Cooking + seasoning + prep',
        'Portioning + packing meals for the fridge',
        'Kitchen organization + light cleanup',
        'Dietary preferences supported (spice level, allergies, dislikes)'
      ],
      bestFor: [
        'Busy professionals',
        'Students + budget weeks',
        'People who want home meals without the effort',
        'Anyone who wants "chef results" with groceries they already have'
      ],
      pricing: [
        { label: 'Drop-Off Cooking', value: '$200' },
        { label: 'On-Site Cooking', value: '$250' }
      ],
      addOns: [
        'Second pickup/drop-off in the week → +$20'
      ],
      ctaText: 'Book Budget Assist',
      icon: <ShoppingCart className="w-8 h-8" />
    },
    {
      title: 'Meal Prep Program',
      tagline: 'Weekly batches, labeled & ready.',
      tag: 'Most Popular',
      tagColor: 'bg-gradient-to-r from-orange-500 to-red-500 text-white',
      highlights: [
        '🍳 Choose meal count + variety tier',
        '✨ Fully customized to your preferences',
        '🍳 Fresh, flavorful, generous portions',
        '📦 Meals are prepared, packed, and labeled',
        '🚗 Pickup or drop-off options available'
      ],
      price: '$20–$26 per meal',
      fullDescription: 'This is my signature meal prep service. You get chef-quality meals for the week that actually taste good — packed, labeled, and ready to heat and eat. No boring meals. No dry chicken breast energy.',
      included: [
        'Menu customization based on your taste',
        'Portioning + packing meals',
        'Labels + reheating notes (optional add-on)',
        'Spice level + dietary needs supported'
      ],
      bestFor: [
        'Busy professionals needing weeknight ease',
        'Gym goals + nutrition consistency',
        'Anyone tired of takeout',
        'People who want variety without cooking'
      ],
      pricing: [
        { label: 'Repeat Meals (Most Affordable)', value: '$20/meal' },
        { label: 'Mixed Variety (Most Popular)', value: '$23/meal' },
        { label: 'Full Variety (Premium)', value: '$26/meal' }
      ],
      addOns: [
        'Delivery drop-off → +$15 (depending on distance)',
        'Second weekly pickup/drop-off → +$20'
      ],
      ctaText: 'Get an Estimate',
      icon: <Calendar className="w-8 h-8" />
    },
    {
      title: 'Heat + Eat Meal Kits',
      tagline: 'Fridge-ready comfort food.',
      highlights: [
        '📦 Ready-to-eat meals with reheating instructions',
        '✨ Perfect for busy weeks + work lunches',
        '🍳 Seasonal rotation + custom spice level',
        '📦 Flexible meal count options',
        '✨ Great for individuals or couples'
      ],
      price: 'From $60/week',
      fullDescription: 'These are ready-to-go meals made fresh, packed clean, and labeled so your week is effortless. Just heat, eat, and enjoy.',
      included: [
        'Fully cooked meals (not ingredients)',
        'Portioning + packaging',
        'Optional labels + reheating notes',
        'Custom spice level + preferences'
      ],
      bestFor: [
        "People who don't want to cook",
        'Busy couples',
        'Weekly routine + healthy consistency',
        'Anyone who wants "home food" that tastes like restaurant food'
      ],
      pricing: [
        { label: '3 meals', value: '$120 (2 people)' },
        { label: '5 meals', value: '$180 (2 people)' },
        { label: '7 meals', value: '$250 (2 people)' }
      ],
      addOns: [
        'Delivery drop-off → +$15',
        'Second weekly drop-off → +$20'
      ],
      ctaText: 'Start Your Weekly Plan',
      icon: <Utensils className="w-8 h-8" />
    },
    {
      title: 'Event Setup + Styling',
      tagline: 'Make it beautiful.',
      highlights: [
        '✨ Table setup + plating layout',
        '✨ Light decor styling (simple + clean)',
        '📦 Packaging + presentation setup (labels + notes)',
        '✨ Picnic-style arrangement available',
        '✨ Perfect for gifting, proposals, birthdays'
      ],
      price: 'From $60',
      fullDescription: 'Food is the main event — but presentation makes it unforgettable. This add-on is for clients who want the full vibe: clean setup, thoughtful packaging, and a polished look.',
      included: [
        'Table setup support',
        'Light styling + plating guidance',
        'Packaging/presentation arrangement',
        'Reheating cards + labels (optional)'
      ],
      bestFor: [
        'Special occasions that need a "wow" moment',
        'Gifting meals to loved ones',
        'Proposals, anniversaries, surprise dinners',
        'Small events that need visual polish'
      ],
      pricing: [
        { label: 'Basic Setup', value: '$60' },
        { label: 'Picnic / Gifting Setup', value: '$85' },
        { label: 'Full Vibe Setup', value: '$120' }
      ],
      ctaText: 'Add Setup + Styling',
      icon: <Sparkles className="w-8 h-8" />
    }
  ];

  return (
    <section id="services" className="py-24 px-6 bg-white" style={{ scrollMarginTop: '80px' }}>
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Choose Your Path</h2>
          <p className="text-lg text-neutral-600 max-w-2xl mx-auto">
            From full-service events to weekly meal prep — every option is customized, generous, and made with real flavor. Click any card to see full details.
          </p>
          <div className="w-16 h-1 bg-gradient-to-r from-orange-600 to-orange-500 rounded mx-auto mt-6" />
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <ServiceFlipCard
              key={index}
              service={service}
              index={index}
              icon={service.icon}
            />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-12 text-sm text-neutral-600"
        >
          💡 <strong>Pro tip:</strong> Click any card to flip and see full package details, pricing tiers, and add-ons.
        </motion.div>
      </div>
    </section>
  );
}
