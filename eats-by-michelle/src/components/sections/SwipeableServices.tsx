import { motion } from 'framer-motion';
import useEmblaCarousel from 'embla-carousel-react';
import { ChevronLeft, ChevronRight, ChefHat, ShoppingCart, Package } from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';

export default function SwipeableServices() {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: 'center',
    loop: true,
    skipSnaps: false,
  });

  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(false);

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setCanScrollPrev(emblaApi.canScrollPrev());
    setCanScrollNext(emblaApi.canScrollNext());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on('select', onSelect);
    emblaApi.on('reInit', onSelect);
  }, [emblaApi, onSelect]);

  const services = [
    {
      icon: ChefHat,
      title: 'Event Catering',
      tagline: 'I shop, I cook, you enjoy.',
      tag: 'Premium',
      gradient: 'from-orange-500 to-amber-500',
      highlights: [
        'Custom menu planning + personalization',
        'Grocery shopping included',
        'Cooking (on-site or drop-off)',
        'Light packaging + setup',
        'Perfect for dates, birthdays, hosting',
      ],
      price: 'From $225',
      description: 'Scales to any group size',
      buttonText: 'Learn More',
      buttonLink: '/event-catering',
    },
    {
      icon: ShoppingCart,
      title: 'Budget Assist (Shop for You)',
      tagline: 'You cook, I make it easy.',
      tag: 'Budget-Friendly',
      gradient: 'from-orange-400 to-amber-400',
      highlights: [
        'Custom grocery list + budget plan',
        'I shop for your ingredients',
        'Drop-off at your door',
        'Recipe cards included (optional)',
        'Great for busy weeks + control',
      ],
      price: 'From $80',
      description: 'Per shopping trip',
      buttonText: 'Learn More',
      buttonLink: '/budget-assist',
    },

    {
      icon: Package,
      title: 'Meal Prep (Weekly Plans)',
      tagline: 'Fresh batches for your week.',
      tag: 'Most Popular',
      gradient: 'from-orange-600 to-orange-500',
      highlights: [
        'Full week of meals (or more)',
        'Customized menu + portions',
        'Fresh, not frozen',
        '1x or 2x per week delivery',
        'Cancel anytime, no commitment',
      ],
      price: 'From $23/meal',
      description: 'Weekly plans',
      buttonText: 'Get Estimate',
      buttonLink: '/meal-prep',
    },
  ];

  return (
    <section id="services" className="py-24 px-6 bg-white relative" style={{ scrollMarginTop: '80px' }}>
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-neutral-900 mb-4">
            Choose Your Service
          </h2>
          <p className="section-intro max-w-2xl mx-auto mb-6">
            From full-service event cooking to weekly meal prep — pick what works for you.
          </p>
          <div className="w-16 h-1 bg-gradient-to-r from-orange-600 to-orange-500 rounded mx-auto mt-6" />
        </motion.div>

        {/* Carousel Container */}
        <div className="relative px-12">
          <div className="overflow-hidden" ref={emblaRef}>
            <div className="flex gap-6">
              {services.map((service, index) => (
                <div
                  key={index}
                  className="flex-[0_0_100%] sm:flex-[0_0_85%] md:flex-[0_0_60%] lg:flex-[0_0_45%] min-w-0"
                >
                  <motion.div
                    whileHover={{ y: -8 }}
                    whileTap={{ scale: 0.98 }}
                    className="h-full bg-gradient-to-br from-white to-neutral-50 rounded-3xl border-2 border-neutral-100 p-8 shadow-lg hover:shadow-2xl transition-all"
                  >
                    {/* Icon + Tag */}
                    <div className="flex items-start justify-between mb-6">
                      <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${service.gradient} flex items-center justify-center shadow-lg`}>
                        <service.icon className="w-8 h-8 text-white" strokeWidth={2} />
                      </div>
                      <span className={`px-4 py-1.5 rounded-full text-xs font-bold bg-gradient-to-r ${service.gradient} text-white shadow-md`}>
                        {service.tag}
                      </span>
                    </div>

                    {/* Title + Tagline */}
                    <h3 className="text-2xl font-bold text-neutral-900 mb-2">{service.title}</h3>
                    <p className="text-neutral-600 italic mb-6">{service.tagline}</p>

                    {/* Highlights */}
                    <ul className="space-y-2 mb-6">
                      {service.highlights.map((highlight, idx) => (
                        <li key={idx} className="text-sm text-neutral-700 flex items-start gap-2">
                          <span className="text-orange-500 mt-0.5">✓</span>
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Price */}
                    <div className="mt-auto pt-6 border-t border-neutral-200">
                      <div className="flex items-baseline justify-between mb-4">
                        <div>
                          <div className="text-3xl font-bold text-neutral-900">{service.price}</div>
                          <div className="text-sm text-neutral-500">{service.description}</div>
                        </div>
                      </div>

                      <motion.a
                        href={service.buttonLink}
                        whileHover={{ y: -2 }}
                        whileTap={{ scale: 0.96 }}
                        className={`block text-center py-3 px-6 bg-linear-to-r ${service.gradient} text-white font-bold rounded-full shadow-md hover:shadow-xl transition-all`}
                      >
                        {service.buttonText}
                      </motion.a>
                    </div>
                  </motion.div>
                </div>
              ))}
            </div>
          </div>

          {/* Navigation Arrows */}
          <motion.button
            onClick={scrollPrev}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className={`absolute left-0 top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full bg-white border-2 border-neutral-200 shadow-lg flex items-center justify-center transition-all hover:border-orange-500 ${
              !canScrollPrev && 'opacity-30 cursor-not-allowed'
            }`}
          >
            <ChevronLeft className="w-6 h-6 text-neutral-700" />
          </motion.button>

          <motion.button
            onClick={scrollNext}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className={`absolute right-0 top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full bg-white border-2 border-neutral-200 shadow-lg flex items-center justify-center transition-all hover:border-orange-500 ${
              !canScrollNext && 'opacity-30 cursor-not-allowed'
            }`}
          >
            <ChevronRight className="w-6 h-6 text-neutral-700" />
          </motion.button>
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <p className="text-neutral-600 text-sm mb-4">Not sure which service fits best?</p>
          <motion.a
            href="#booking"
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.96 }}
            className="inline-block px-8 py-3 border-2 border-orange-500 text-orange-600 font-bold rounded-full hover:bg-orange-50 transition-all"
          >
            Contact Me
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
