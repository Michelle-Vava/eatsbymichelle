import { motion } from 'framer-motion';
import { Calendar } from 'lucide-react';
import { useState } from 'react';

export default function FloatingActionButton() {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <motion.div
      className="md:hidden fixed bottom-20 right-4 z-40"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 0.5, type: 'spring', stiffness: 260, damping: 20 }}
    >
      <motion.a
        href="#booking"
        whileTap={{ scale: 0.9 }}
        whileHover={{ scale: 1.1 }}
        onHoverStart={() => setIsExpanded(true)}
        onHoverEnd={() => setIsExpanded(false)}
        className="flex items-center gap-3 bg-gradient-to-r from-orange-600 to-orange-500 text-white px-6 py-4 rounded-full shadow-2xl hover:shadow-orange-500/50 transition-all"
      >
        <Calendar className="w-6 h-6" />
        <motion.span
          initial={{ width: 0, opacity: 0 }}
          animate={{ 
            width: isExpanded ? 'auto' : 0,
            opacity: isExpanded ? 1 : 0
          }}
          className="font-bold whitespace-nowrap overflow-hidden"
        >
          Book Now
        </motion.span>
      </motion.a>

      {/* Ripple effect */}
      <motion.div
        className="absolute inset-0 bg-orange-500 rounded-full -z-10"
        initial={{ scale: 1, opacity: 0.5 }}
        animate={{ 
          scale: [1, 1.4, 1],
          opacity: [0.5, 0, 0.5]
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: 'easeInOut'
        }}
      />
    </motion.div>
  );
}
