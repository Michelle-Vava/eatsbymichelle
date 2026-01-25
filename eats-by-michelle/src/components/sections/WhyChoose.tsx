import { motion } from 'framer-motion';

const whyChooseItems = [
  { title: "No Boring Chicken Breast", desc: "Thighs, drumsticks, beef, lamb — real flavor, real portions" },
  { title: "Customized to You", desc: "Your spice level, your dietary needs, your preferences" },
  { title: "More Than a Meal", desc: "Thoughtful prep, beautiful presentation, care in every detail" }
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
            className="text-center p-4 rounded-2xl hover:bg-orange-50 active:bg-orange-100 transition-all"
          >
            <h3 className="text-xl font-bold mb-2 text-neutral-900">{item.title}</h3>
            <p className="text-neutral-600">{item.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
