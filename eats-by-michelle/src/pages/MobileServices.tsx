import { motion } from 'framer-motion';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { HorizontalScrollSnap, ServiceSnapCard } from '../components/mobile/ScrollSnap';
import HapticButton, { PillButton } from '../components/mobile/HapticButton';

export default function MobileServices() {
  const [activeCategory, setActiveCategory] = useState('all');

  const services = [
    {
      id: 'meal-prep',
      category: 'weekly',
      icon: '🥗',
      title: 'Meal Prep Services',
      description: 'Healthy, delicious meals prepared weekly and delivered to your door',
      image: '/path/to/meal-prep.jpg', // Update with actual image
      link: '/meal-prep',
      gradient: 'from-green-500 to-emerald-600',
    },
    {
      id: 'event-catering',
      category: 'events',
      icon: '🎉',
      title: 'Event Catering',
      description: 'Make your special occasions unforgettable with professional catering',
      image: '/path/to/catering.jpg', // Update with actual image
      link: '/event-catering',
      gradient: 'from-purple-500 to-pink-600',
    },
  ];

  const categories = [
    { id: 'all', label: 'All Services' },
    { id: 'weekly', label: 'Weekly' },
    { id: 'events', label: 'Events' },
    { id: 'planning', label: 'Planning' },
  ];

  const filteredServices = activeCategory === 'all'
    ? services
    : services.filter(s => s.category === activeCategory);

  return (
    <div className="md:hidden min-h-screen bg-neutral-50 pb-20">
      {/* Header */}
      <div className="px-6 pt-24 pb-6 bg-white">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <h1 className="text-3xl font-bold mb-2">Our Services</h1>
          <p className="text-neutral-600 text-sm">
            Choose the perfect service for your needs
          </p>
        </motion.div>
      </div>

      {/* Category filters */}
      <div className="bg-white border-b border-neutral-100">
        <HorizontalScrollSnap className="py-3">
          {categories.map((cat) => (
            <PillButton
              key={cat.id}
              active={activeCategory === cat.id}
              onClick={() => setActiveCategory(cat.id)}
            >
              {cat.label}
            </PillButton>
          ))}
        </HorizontalScrollSnap>
      </div>

      {/* Service cards with horizontal scroll snap */}
      <div className="pt-6">
        <HorizontalScrollSnap>
          {filteredServices.map((service, index) => (
            <Link key={service.id} to={service.link}>
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <ServiceSnapCard
                  icon={service.icon}
                  title={service.title}
                  description={service.description}
                  image={service.image}
                />
              </motion.div>
            </Link>
          ))}
        </HorizontalScrollSnap>
      </div>

      {/* Quick actions */}
      <div className="px-6 mt-8 space-y-3">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <h3 className="text-sm font-semibold text-neutral-500 mb-3 uppercase tracking-wider">
            Quick Actions
          </h3>
          <div className="grid grid-cols-2 gap-3">
            <HapticButton variant="primary" size="lg">
              <span>📅</span>
              <span>Book Now</span>
            </HapticButton>
            <HapticButton variant="secondary" size="lg">
              <span>💬</span>
              <span>Contact</span>
            </HapticButton>
          </div>
        </motion.div>

        {/* Feature highlights */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mt-8 bg-gradient-to-br from-orange-50 to-amber-50 rounded-3xl p-6"
        >
          <h4 className="font-semibold text-lg mb-4">Why Choose Us?</h4>
          <div className="space-y-3">
            {[
              { icon: '✨', text: 'Personalized meal planning' },
              { icon: '🌿', text: 'Fresh, quality ingredients' },
              { icon: '🚚', text: 'Convenient delivery' },
              { icon: '💯', text: '100% satisfaction guaranteed' },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 + i * 0.1 }}
                className="flex items-center gap-3"
              >
                <div className="text-2xl">{item.icon}</div>
                <div className="text-sm text-neutral-700">{item.text}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
