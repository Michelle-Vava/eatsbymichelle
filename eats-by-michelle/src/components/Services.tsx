import { motion } from 'framer-motion';

const services = [
  {
    title: "All-Inclusive Event Food",
    desc: "I shop, I cook, you enjoy.",
    highlights: ["Custom menu planning", "On-site or drop-off cooking", "Serving setup included"],
    price: "Starting at $225"
  },
  {
    title: "Budget Assist",
    desc: "You shop, I cook.",
    highlights: ["More affordable option", "Menu support included", "Kitchen cleanup"],
    price: "Starting at $200"
  },
  {
    title: "Meal Prep Program",
    desc: "Weekly batches, labeled & ready.",
    highlights: ["2-6 meal variety", "Your preferences", "Fresh ingredients"],
    price: "$20–$26 per meal"
  },
  {
    title: "Heat + Eat Kits",
    desc: "Fridge-ready with heating instructions.",
    highlights: ["3, 5, or 7 meals", "Seasonal rotation", "Dietary customization"],
    price: "From $60/week"
  },
  {
    title: "Event Setup + Styling",
    desc: "Make it beautiful.",
    highlights: ["Table setup", "Plating + decor", "Picnic presentation"],
    price: "From $60"
  }
];

export default function Services() {
  return (
    <section id="services" className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mb-16 sm:mb-24" style={{ scrollMarginTop: '80px' }}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mb-8 sm:mb-12"
      >
        <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4 text-neutral-900">
          Services
          <div className="w-16 h-1 bg-gradient-to-r from-orange-500 to-amber-500 mt-3 rounded-full"></div>
        </h2>
        <p className="text-base sm:text-lg text-neutral-600 max-w-2xl">
          From intimate dinners to weekly meal prep — choose what fits your life.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
        {services.map((service, idx) => (
          <motion.div
            key={service.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1 }}
            whileHover={{ y: -8, scale: 1.01 }}
            className="group relative bg-white border border-neutral-100 rounded-3xl p-6 sm:p-10 hover:border-orange-200 transition-all shadow-sm hover:shadow-xl cursor-pointer"
          >
            {/* Warm orange glow on hover */}
            <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-orange-50/0 to-amber-50/0 group-hover:from-orange-50/40 group-hover:to-amber-50/40 transition-all duration-500" />
            
            <div className="relative z-10">
              <h3 className="text-xl sm:text-2xl font-bold mb-2 text-neutral-900 group-hover:text-neutral-800 transition-colors">{service.title}</h3>
              <p className="text-sm sm:text-base text-neutral-600 mb-6">{service.desc}</p>
              
              <ul className="space-y-3 mb-6">
                {service.highlights.map((highlight) => (
                  <li key={highlight} className="flex items-center gap-2 text-sm text-neutral-700">
                    <span className="w-1.5 h-1.5 bg-neutral-400 rounded-full" />
                    {highlight}
                  </li>
                ))}
              </ul>
              
              <div className="inline-block px-5 py-2.5 bg-orange-100 group-hover:bg-gradient-to-r group-hover:from-orange-600 group-hover:to-orange-500 text-orange-900 group-hover:text-white text-sm font-bold rounded-full transition-all shadow-sm">
                {service.price}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
