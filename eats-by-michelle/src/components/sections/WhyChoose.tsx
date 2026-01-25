import { motion } from 'framer-motion';
import { Drumstick, Target, Sparkles } from 'lucide-react';

const whyChooseItems = [
  { 
    title: "No Boring Chicken Breast", 
    desc: "Thighs, drumsticks, beef, lamb — real flavor, real portions",
    icon: Drumstick,
    gradient: "from-orange-500 to-red-500"
  },
  { 
    title: "Customized to You", 
    desc: "Your spice level, your dietary needs, your preferences",
    icon: Target,
    gradient: "from-amber-500 to-orange-500"
  },
  { 
    title: "More Than a Meal", 
    desc: "Thoughtful prep, beautiful presentation, care in every detail",
    icon: Sparkles,
    gradient: "from-orange-600 to-amber-500"
  }
];

export default function WhyChoose() {
  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mb-16 sm:mb-24" style={{ scrollMarginTop: '80px' }}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-8 sm:mb-12"
      >
        <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4 text-neutral-900">
          Why Eats by Michelle
          <div className="w-16 h-1 bg-gradient-to-r from-orange-500 to-amber-500 mx-auto mt-3 rounded-full"></div>
        </h2>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
        {whyChooseItems.map((item, idx) => (
          <motion.div
            key={item.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1 }}
            whileHover={{ scale: 1.05, y: -8 }}
            whileTap={{ scale: 0.98 }}
            className="text-center p-8 bg-white rounded-2xl shadow-lg hover:shadow-2xl active:shadow-md transition-all cursor-pointer"
          >
            <div className={`w-16 h-16 bg-gradient-to-br ${item.gradient} rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-md`}>
              <item.icon className="w-8 h-8 text-white" strokeWidth={2} />
            </div>
            <h3 className="text-xl font-bold mb-2 text-neutral-900">{item.title}</h3>
            <p className="text-neutral-600">{item.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
