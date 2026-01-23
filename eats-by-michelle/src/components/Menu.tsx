import { motion } from 'framer-motion';

const menuCategories = [
  {
    title: "Comfort + Creamy",
    items: ["Creamy chicken thigh pasta", "Butter chicken + basmati", "Garlic parmesan wings"]
  },
  {
    title: "African-Inspired",
    items: ["Jollof rice + chicken thighs", "Spicy beef stew + rice", "Fried rice + beef strips"]
  },
  {
    title: "Asian Bowls",
    items: ["Teriyaki beef bowl", "Stir-fry noodles + veggies", "Garlic soy chicken"]
  },
  {
    title: "Grilled + Hearty",
    items: ["Charred chicken + seasoned rice", "BBQ wings + sides", "Suya-style beef"]
  }
];

export default function Menu() {
  return (
    <section id="menu" className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mb-16 sm:mb-24" style={{ scrollMarginTop: '80px' }}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mb-8 sm:mb-12"
      >
        <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4 text-neutral-900">
          Sample Menu
          <div className="w-16 h-1 bg-gradient-to-r from-orange-500 to-amber-500 mt-3 rounded-full"></div>
        </h2>
        <p className="text-base sm:text-lg text-neutral-600 max-w-2xl">
          Here's the vibe. Your menu will be customized to your taste, dietary needs, and spice level.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
        {menuCategories.map((category, idx) => (
          <motion.div
            key={category.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1 }}
          >
            <h3 className="text-xl font-bold mb-4 text-neutral-900">{category.title}</h3>
            <ul className="space-y-2">
              {category.items.map((item) => (
                <li key={item} className="flex items-start gap-3 text-neutral-700">
                  <span className="w-1.5 h-1.5 bg-neutral-400 rounded-full mt-2 flex-shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
