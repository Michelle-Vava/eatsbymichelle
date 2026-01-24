import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { ChevronLeft, ChevronRight, ChefHat, ShoppingCart, Calendar, Utensils, Sparkles, X, Package, DollarSign } from 'lucide-react';

export default function ServicesCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);
  const [showModal, setShowModal] = useState(false);

  const services = [
    {
      title: 'All-Inclusive Event Food',
      tagline: 'I shop, I cook, you enjoy.',
      tag: 'Premium',
      tagColor: 'from-amber-400 to-yellow-500',
      highlights: [
        'Custom menu planning + groceries included',
        'On-site or drop-off cooking',
        'Light setup & cleanup included'
      ],
      price: '$225 (2 people)',
      icon: ChefHat,
      bestFor: 'Date nights, birthdays, hosting friends',
      included: [
        'Menu planning + custom options based on your taste',
        'Grocery shopping + ingredient coordination',
        'Cooking service (on-site OR prepared for delivery)',
        'Light packaging + serving layout support',
        'Basic cleanup (kitchen reset + tidy work area)'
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
        'Event setup + styling → available'
      ]
    },
    {
      title: 'Budget Assist',
      tagline: 'You shop, I cook.',
      tag: 'Best Value',
      tagColor: 'from-green-400 to-emerald-500',
      highlights: [
        'You cover groceries (more affordable)',
        'Menu planning + prep support',
        'On-site or drop-off cooking options'
      ],
      price: '$200 drop-off | $250 on-site',
      icon: ShoppingCart,
      bestFor: 'Busy professionals, students, budget weeks',
      included: [
        'Menu planning help + meal suggestions',
        'Cooking + seasoning + prep',
        'Portioning + packing meals for the fridge',
        'Kitchen organization + light cleanup',
        'Dietary preferences supported (spice level, allergies, dislikes)'
      ],
      pricing: [
        { label: 'Drop-Off Cooking', value: '$200' },
        { label: 'On-Site Cooking', value: '$250' }
      ],
      addOns: [
        'Second pickup/drop-off in the week → +$20'
      ]
    },
    {
      title: 'Meal Prep Program',
      tagline: 'Weekly batches, labeled & ready.',
      tag: 'Most Popular',
      tagColor: 'from-orange-500 to-red-500',
      highlights: [
        'Fresh, flavorful, generous portions',
        'Fully customized to your preferences',
        'Pickup or delivery options'
      ],
      price: '$20–$26 per meal',
      icon: Calendar,
      bestFor: 'Busy professionals, gym goals, weeknight ease',
      included: [
        'Menu customization based on your taste',
        'Portioning + packing meals',
        'Spice level + dietary needs supported'
      ],
      pricing: [
        { label: 'Repeat Meals (Most Affordable)', value: '$20/meal' },
        { label: 'Mixed Variety (Most Popular)', value: '$23/meal' },
        { label: 'Full Variety (Premium)', value: '$26/meal' }
      ],
      addOns: [
        'Delivery drop-off → +$15',
        'Second weekly pickup/drop-off → +$20'
      ]
    },
    {
      title: 'Heat + Eat Meal Kits',
      tagline: 'Fridge-ready comfort food.',
      tag: null,
      tagColor: null,
      highlights: [
        'Ready-to-eat with reheating instructions',
        'Seasonal rotation + custom spice level',
        'Flexible meal count options'
      ],
      price: 'From $60/week',
      icon: Utensils,
      bestFor: 'Anyone who wants home-cooked without the effort',
      included: [
        'Fully cooked meals (not ingredients)',
        'Portioning + packaging',
        'Custom spice level + preferences'
      ],
      pricing: [
        { label: '3 meals', value: '$120 (2 people)' },
        { label: '5 meals', value: '$180 (2 people)' },
        { label: '7 meals', value: '$250 (2 people)' }
      ],
      addOns: [
        'Delivery drop-off → +$15',
        'Second weekly drop-off → +$20'
      ]
    },
    {
      title: 'Event Setup + Styling',
      tagline: 'Make it beautiful.',
      tag: null,
      tagColor: null,
      highlights: [
        'Table setup + plating layout',
        'Light decor styling',
        'Picnic-style presentation'
      ],
      price: 'From $60',
      icon: Sparkles,
      bestFor: 'Gifting, proposals, special occasions',
      included: [
        'Table setup support',
        'Light styling + plating guidance',
        'Packaging/presentation arrangement'
      ],
      pricing: [
        { label: 'Basic Setup', value: '$60' },
        { label: 'Picnic / Gifting Setup', value: '$85' },
        { label: 'Full Vibe Setup', value: '$120' }
      ],
      addOns: []
    }
  ];

  const paginate = (newDirection: number) => {
    setDirection(newDirection);
    setCurrentIndex((prevIndex) => {
      let nextIndex = prevIndex + newDirection;
      if (nextIndex < 0) nextIndex = services.length - 1;
      if (nextIndex >= services.length) nextIndex = 0;
      return nextIndex;
    });
  };

  const currentService = services[currentIndex];
  const Icon = currentService.icon;

  const variants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 1000 : -1000,
      opacity: 0,
      scale: 0.8
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1,
      scale: 1
    },
    exit: (direction: number) => ({
      zIndex: 0,
      x: direction < 0 ? 1000 : -1000,
      opacity: 0,
      scale: 0.8
    })
  };

  return (
    <section id="services" className="py-24 px-6 bg-white overflow-hidden" style={{ scrollMarginTop: '80px' }}>
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Choose Your Path</h2>
          <p className="section-intro max-w-2xl mx-auto">
            From full-service events to weekly meal prep — every option is customized, generous, and made with real flavor.
          </p>
          <div className="w-16 h-1 bg-gradient-to-r from-orange-600 to-orange-500 rounded mx-auto mt-6" />
        </motion.div>

        {/* Carousel Container */}
        <div className="relative">
          {/* Main Card */}
          <div className="relative h-[500px] flex items-center justify-center">
            <AnimatePresence initial={false} custom={direction} mode="wait">
              <motion.div
                key={currentIndex}
                custom={direction}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{
                  x: { type: "spring", stiffness: 300, damping: 30 },
                  opacity: { duration: 0.2 },
                  scale: { duration: 0.2 }
                }}
                className="absolute w-full max-w-2xl"
              >
                <div className="relative bg-white border border-neutral-100 rounded-3xl p-10 shadow-xl">
                  {/* Tag */}
                  {currentService.tag && (
                    <div className={`absolute top-6 right-6 px-4 py-1.5 rounded-full text-xs font-bold bg-gradient-to-r ${currentService.tagColor} text-white shadow-md`}>
                      {currentService.tag}
                    </div>
                  )}

                  {/* Icon */}
                  <div className="w-20 h-20 bg-gradient-to-br from-orange-100 to-amber-100 rounded-2xl flex items-center justify-center mb-6 text-orange-600 mx-auto">
                    <Icon className="w-10 h-10" />
                  </div>

                  {/* Title */}
                  <h3 className="text-3xl font-bold mb-2 text-neutral-900 text-center">{currentService.title}</h3>
                  <p className="text-neutral-600 mb-8 italic text-center text-lg">{currentService.tagline}</p>

                  {/* Highlights */}
                  <ul className="space-y-4 mb-8 max-w-md mx-auto">
                    {currentService.highlights.map((highlight, idx) => (
                      <li key={idx} className="flex items-start gap-3 text-neutral-700">
                        <span className="text-orange-500 mt-1 text-lg">•</span>
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Best For */}
                  <div className="text-center mb-6 text-sm text-neutral-500">
                    <span className="font-semibold">Best for:</span> {currentService.bestFor}
                  </div>

                  {/* Price */}
                  <div className="text-center mb-6">
                    <div className="text-sm text-neutral-500 mb-2">Starting at</div>
                    <div className="text-3xl font-bold text-neutral-900">{currentService.price}</div>
                  </div>

                  {/* CTA */}
                  <div className="flex gap-3 justify-center">
                    <motion.button 
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        setShowModal(true);
                      }}
                      type="button"
                      className="px-6 py-2.5 border-2 border-orange-500 text-orange-600 font-medium rounded-full hover:bg-orange-50 transition-all text-sm hover-lift"
                      whileHover={{ y: -2 }}
                      whileTap={{ scale: 0.96 }}
                    >
                      See what's included →
                    </motion.button>
                    <motion.a
                      href="#booking"
                      className="px-6 py-2.5 bg-gradient-to-r from-orange-600 to-orange-500 text-white font-medium rounded-full hover:from-orange-700 hover:to-orange-600 transition-all shadow-md text-sm hover-lift"
                      whileHover={{ y: -2 }}
                      whileTap={{ scale: 0.96 }}
                    >
                      Book Now
                    </motion.a>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation Arrows */}
          <motion.button
            onClick={() => paginate(-1)}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 w-12 h-12 bg-white border border-neutral-200 rounded-full flex items-center justify-center hover:border-orange-500 hover:text-orange-600 transition-all shadow-md hover:shadow-lg z-10"
            aria-label="Previous service"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <ChevronLeft className="w-6 h-6" />
          </motion.button>
          <motion.button
            onClick={() => paginate(1)}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 w-12 h-12 bg-white border border-neutral-200 rounded-full flex items-center justify-center hover:border-orange-500 hover:text-orange-600 transition-all shadow-md hover:shadow-lg z-10"
            aria-label="Next service"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <ChevronRight className="w-6 h-6" />
          </motion.button>

          {/* Dots Pagination */}
          <div className="flex justify-center gap-2 mt-8">
            {services.map((_, index) => (
              <button
                key={index}
                onClick={() => {
                  setDirection(index > currentIndex ? 1 : -1);
                  setCurrentIndex(index);
                }}
                className={`transition-all ${
                  index === currentIndex
                    ? 'w-8 h-2 bg-gradient-to-r from-orange-600 to-orange-500 rounded-full'
                    : 'w-2 h-2 bg-neutral-300 rounded-full hover:bg-orange-400'
                }`}
                aria-label={`Go to service ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {showModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setShowModal(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-8 relative"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                onClick={() => setShowModal(false)}
                className="absolute top-6 right-6 w-10 h-10 bg-neutral-100 hover:bg-neutral-200 rounded-full flex items-center justify-center transition-colors"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Modal Content */}
              <div className="pr-8">
                {/* Header */}
                <div className="mb-6">
                  {currentService.tag && (
                    <div className={`inline-block px-4 py-1.5 rounded-full text-xs font-bold bg-gradient-to-r ${currentService.tagColor} text-white shadow-md mb-4`}>
                      {currentService.tag}
                    </div>
                  )}
                  <h3 className="text-3xl font-bold text-neutral-900 mb-2">{currentService.title}</h3>
                  <p className="text-neutral-600 italic text-lg">{currentService.tagline}</p>
                </div>

                {/* Best For */}
                <div className="mb-6 bg-orange-50 rounded-xl p-4 border border-orange-100">
                  <div className="text-sm font-bold text-neutral-900 mb-2">Best for:</div>
                  <div className="text-sm text-neutral-700">{currentService.bestFor}</div>
                </div>

                {/* What's Included */}
                {currentService.included && (
                  <div className="mb-6">
                    <h4 className="text-sm font-bold text-neutral-900 mb-3 flex items-center gap-2">
                      <Package className="w-4 h-4 text-orange-500" />
                      What's Included
                    </h4>
                    <ul className="space-y-2">
                      {currentService.included.map((item, idx) => (
                        <li key={idx} className="text-sm text-neutral-700 flex items-start gap-2">
                          <span className="text-orange-500 mt-0.5">✓</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* How It Works */}
                {currentService.howItWorks && (
                  <div className="mb-6">
                    <h4 className="text-sm font-bold text-neutral-900 mb-3">How It Works</h4>
                    <ol className="space-y-2">
                      {currentService.howItWorks.map((step, idx) => (
                        <li key={idx} className="text-sm text-neutral-700 flex items-start gap-2">
                          <span className="text-orange-500 font-bold">{idx + 1}.</span>
                          <span>{step}</span>
                        </li>
                      ))}
                    </ol>
                  </div>
                )}

                {/* Pricing */}
                {currentService.pricing && (
                  <div className="mb-6 bg-orange-50 rounded-xl p-4 border border-orange-100">
                    <h4 className="text-sm font-bold text-neutral-900 mb-3 flex items-center gap-2">
                      <DollarSign className="w-4 h-4 text-orange-500" />
                      Pricing
                    </h4>
                    <div className="space-y-2">
                      {currentService.pricing.map((item, idx) => (
                        <div key={idx} className="flex justify-between text-sm">
                          <span className="text-neutral-700">{item.label}</span>
                          <span className="font-bold text-neutral-900">{item.value}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Add-Ons */}
                {currentService.addOns && currentService.addOns.length > 0 && (
                  <div className="mb-6">
                    <h4 className="text-sm font-bold text-neutral-900 mb-2">Add-Ons Available</h4>
                    <ul className="space-y-1">
                      {currentService.addOns.map((addon, idx) => (
                        <li key={idx} className="text-sm text-neutral-600">+ {addon}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* CTA */}
                <a
                  href="#booking"
                  onClick={() => setShowModal(false)}
                  className="block w-full py-3 bg-gradient-to-r from-orange-600 to-orange-500 text-white font-bold rounded-full hover:from-orange-700 hover:to-orange-600 transition-all shadow-lg hover:shadow-xl text-center"
                >
                  Book This Service
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
