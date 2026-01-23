import { motion } from 'framer-motion';

export default function Experience() {
  return (
    <section className="relative py-20 sm:py-32 mb-16 sm:mb-24 overflow-hidden">
      {/* Background blur */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-amber-50/20 to-transparent" />
      
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-serif font-bold mb-8 text-neutral-900">
            The Eats by Michelle
            <br />
            <span className="text-neutral-500">Experience</span>
            <div className="w-20 h-1 bg-gradient-to-r from-orange-500 to-amber-500 mx-auto mt-6 rounded-full"></div>
          </h2>
          
          <div className="space-y-4 max-w-3xl mx-auto">
            <motion.p 
              className="text-xl sm:text-2xl md:text-3xl text-neutral-700 font-light leading-relaxed"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              Comfort food, elevated.
            </motion.p>
            <motion.p 
              className="text-xl sm:text-2xl md:text-3xl text-neutral-700 font-light leading-relaxed"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
            >
              Seasoned, satisfying, made with care.
            </motion.p>
            <motion.p 
              className="text-xl sm:text-2xl md:text-3xl text-neutral-700 font-light leading-relaxed"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6 }}
            >
              From meal prep to moments worth celebrating.
            </motion.p>
          </div>
        </motion.div>

        {/* Vibe Chips */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.8 }}
          className="flex flex-wrap justify-center gap-3 sm:gap-4"
        >
          {['Creamy', 'Spicy', 'Charred', 'Cozy', 'Date Night', 'Meal Prep', 'Celebration'].map((vibe, idx) => (
            <motion.div
              key={vibe}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.9 + idx * 0.1 }}
              whileHover={{ scale: 1.1, y: -2 }}
              className="px-6 py-3 bg-white/80 backdrop-blur-sm border-2 border-neutral-200 rounded-full text-sm font-bold text-neutral-900 shadow-md hover:shadow-xl hover:border-orange-500 hover:bg-orange-50 hover:text-orange-900 transition-all cursor-default"
            >
              {vibe}
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
