import { motion, useScroll } from 'framer-motion';
import { useRef } from 'react';
import { Soup, Flame, UtensilsCrossed, Drumstick, ChefHat, Leaf } from 'lucide-react';

const menuCategories = [
  {
    title: "Comfort + Creamy",
    items: ["Creamy chicken thigh pasta", "Butter chicken + basmati", "Garlic parmesan wings"],
    icon: Soup,
    gradient: "from-amber-400 to-orange-500",
    bgColor: "bg-amber-50",
    iconColor: "text-amber-600"
  },
  {
    title: "African-Inspired",
    items: ["Jollof rice + chicken thighs", "Spicy beef stew + rice", "Fried rice + beef strips"],
    icon: Flame,
    gradient: "from-red-500 to-orange-600",
    bgColor: "bg-red-50",
    iconColor: "text-red-600"
  },
  {
    title: "Asian Bowls",
    items: ["Teriyaki beef bowl", "Stir-fry noodles + veggies", "Garlic soy chicken"],
    icon: UtensilsCrossed,
    gradient: "from-orange-400 to-amber-500",
    bgColor: "bg-orange-50",
    iconColor: "text-orange-600"
  },
  {
    title: "Grilled + Hearty",
    items: ["Charred chicken + seasoned rice", "BBQ wings + sides", "Suya-style beef"],
    icon: Drumstick,
    gradient: "from-orange-600 to-red-600",
    bgColor: "bg-orange-50",
    iconColor: "text-orange-700"
  },
  {
    title: "Spicy Favorites",
    items: ["Heat levels customized to your kick", "Bold Caribbean flavors", "Perfectly seasoned proteins"],
    icon: ChefHat,
    gradient: "from-red-600 to-orange-500",
    bgColor: "bg-red-50",
    iconColor: "text-red-700"
  },
  {
    title: "Fresh + Seasonal",
    items: ["Rotating seasonal dishes", "Michelle's special creations", "Custom requests welcome"],
    icon: Leaf,
    gradient: "from-green-500 to-emerald-600",
    bgColor: "bg-green-50",
    iconColor: "text-green-600"
  }
];

export default function Menu() {
  const containerRef = useRef<HTMLDivElement>(null);
  useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  return (
    <section 
      id="menu" 
      ref={containerRef}
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16 sm:mb-24 py-12" 
      style={{ scrollMarginTop: '80px' }}
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6 text-neutral-900">
          Sample Menu
        </h2>
        <div className="w-20 h-1 bg-gradient-to-r from-orange-500 to-amber-500 mx-auto mb-6 rounded-full"></div>
        <p className="section-intro max-w-2xl mx-auto">
          Here's the vibe. Your menu will be customized to your taste, dietary needs, and spice level.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10">
        {menuCategories.map((category, idx) => {
          return (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: idx * 0.1, duration: 0.5 }}
              className="group"
            >
              <motion.div
                className="relative"
                whileHover={{ y: -8 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                {/* Circular Icon with Gradient Border */}
                <div className="relative mx-auto w-32 h-32 mb-6">
                  {/* Gradient ring */}
                  <div className={`absolute inset-0 rounded-full bg-gradient-to-br ${category.gradient} p-1 group-hover:p-1.5 transition-all duration-300 shadow-lg group-hover:shadow-xl`}>
                    <div className={`w-full h-full rounded-full ${category.bgColor} flex items-center justify-center`}>
                      <category.icon className={`w-16 h-16 ${category.iconColor} group-hover:scale-110 transition-transform duration-300`} strokeWidth={1.5} />
                    </div>
                  </div>
                  
                  {/* Shimmer effect on hover */}
                  <motion.div
                    className="absolute inset-0 rounded-full bg-gradient-to-tr from-transparent via-white/30 to-transparent opacity-0 group-hover:opacity-100 pointer-events-none"
                    initial={{ rotate: 0 }}
                    whileHover={{ rotate: 180 }}
                    transition={{ duration: 0.8 }}
                  />
                </div>

                {/* Content */}
                <div className="text-center">
                  <h3 className="text-2xl font-bold mb-4 text-neutral-900 group-hover:text-orange-600 transition-colors">
                    {category.title}
                  </h3>
                  <ul className="space-y-2">
                    {category.items.map((item, itemIdx) => (
                      <motion.li
                        key={item}
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: idx * 0.1 + itemIdx * 0.05 }}
                        className="text-neutral-600 text-sm"
                      >
                        {item}
                      </motion.li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            </motion.div>
          );
        })}
      </div>

      {/* Bottom CTA */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.5 }}
        className="text-center mt-16"
      >
        <p className="section-intro mb-6 italic">
          Don't see what you want? Just ask — everything is customizable.
        </p>
        <motion.a
          href="#booking"
          className="inline-block px-10 py-4 bg-gradient-to-r from-orange-600 to-orange-500 text-white font-bold rounded-full hover:from-orange-700 hover:to-orange-600 transition-all shadow-lg hover:shadow-xl hover-lift"
          whileHover={{ y: -2 }}
          whileTap={{ scale: 0.96 }}
        >
          Request Your Custom Menu
        </motion.a>
      </motion.div>
    </section>
  );
}
