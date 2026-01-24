import { motion } from 'framer-motion';
import { Heart, Users, Calendar } from 'lucide-react';

export default function AboutBrand() {
  const highlights = [
    { icon: Heart, text: 'Custom menus' },
    { icon: Users, text: 'Generous portions' },
    { icon: Calendar, text: 'Fresh batches (1x or 2x/week)' },
  ];

  return (
    <section className="py-16 sm:py-20 px-6 bg-gradient-to-b from-white to-orange-50/30">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-neutral-900 mb-6">
            What is Eats by Michelle?
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-orange-600 to-orange-500 rounded mx-auto mb-8" />
          
          <p className="section-intro max-w-3xl mx-auto mb-10">
            Eats by Michelle is a Halifax-based home cook service focused on comfort food with elevated flavor.
            I create custom menus for your week, your events, and your special moments — seasoned, satisfying, and made with care.
          </p>

          {/* Pill Highlights */}
          <div className="flex flex-wrap justify-center gap-4 sm:gap-6">
            {highlights.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -2 }}
                className="flex items-center gap-3 px-6 py-3 bg-white border-2 border-orange-200 rounded-full shadow-sm hover:shadow-md transition-all"
              >
                <item.icon className="w-5 h-5 text-orange-600" />
                <span className="text-sm sm:text-base font-semibold text-neutral-800">{item.text}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
