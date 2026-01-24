import { motion } from 'framer-motion';
import { Flame, Leaf, Fish, Drumstick, Cookie, Soup } from 'lucide-react';

export default function CustomMenuPromiseSection() {
  const preferences = [
    { icon: Flame, label: 'Spicy 🌶️ / Mild', color: 'from-red-500 to-orange-500' },
    { icon: Drumstick, label: 'High protein', color: 'from-orange-600 to-amber-600' },
    { icon: Soup, label: 'Comfort food', color: 'from-amber-500 to-yellow-500' },
    { icon: Fish, label: 'No seafood', color: 'from-blue-400 to-cyan-400' },
    { icon: Cookie, label: 'Creamy / Saucy', color: 'from-yellow-500 to-orange-400' },
    { icon: Leaf, label: 'Meal prep friendly', color: 'from-green-500 to-emerald-500' },
  ];

  return (
    <section className="py-20 px-6 bg-gradient-to-b from-orange-50/30 to-white">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-neutral-900 mb-6">
            Your menu is custom. Always.
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-orange-600 to-orange-500 rounded mx-auto mb-8" />
          
          <p className="section-intro max-w-3xl mx-auto mb-12">
            The sample menu shows the vibe — once you pick your plan, we'll confirm your spice level, 
            dietary needs, portion size, and favorites. Every week is built around you.
          </p>

          {/* Preference Chips */}
          <div className="flex flex-wrap justify-center gap-4 max-w-3xl mx-auto">
            {preferences.map((pref, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
                whileHover={{ scale: 1.05, y: -2 }}
                className="group relative"
              >
                <div className={`flex items-center gap-3 px-5 py-3 bg-white rounded-full border-2 border-neutral-200 hover:border-transparent shadow-sm hover:shadow-lg transition-all cursor-pointer overflow-hidden`}>
                  {/* Gradient background on hover */}
                  <div className={`absolute inset-0 bg-gradient-to-r ${pref.color} opacity-0 group-hover:opacity-10 transition-opacity`} />
                  
                  <div className={`relative z-10 w-8 h-8 rounded-full bg-gradient-to-br ${pref.color} flex items-center justify-center shadow-sm`}>
                    <pref.icon className="w-4 h-4 text-white" strokeWidth={2.5} />
                  </div>
                  
                  <span className="relative z-10 text-sm font-semibold text-neutral-700 group-hover:text-neutral-900 transition-colors">
                    {pref.label}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
