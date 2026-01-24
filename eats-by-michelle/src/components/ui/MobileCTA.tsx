import { motion } from 'framer-motion';
import { Phone, Calendar, Instagram } from 'lucide-react';

export default function MobileCTA() {
  return (
    <motion.div 
      className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-xl border-t border-neutral-200 shadow-2xl"
      style={{
        paddingBottom: 'max(0.75rem, env(safe-area-inset-bottom))'
      }}
      initial={{ y: 100 }}
      animate={{ y: 0 }}
      transition={{ delay: 1, type: "spring", stiffness: 100 }}
    >
      <div className="flex items-center justify-around px-4 py-3">
        <a
          href="tel:9023188172"
          className="flex flex-col items-center gap-1 text-neutral-700 hover:text-neutral-900 transition-colors"
        >
          <Phone className="w-6 h-6" />
          <span className="text-xs font-medium">Call</span>
        </a>
        <a
          href="#booking"
          className="flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-orange-600 to-orange-500 text-white font-bold rounded-full hover:from-orange-700 hover:to-orange-600 transition-all shadow-lg hover:shadow-xl"
        >
          <Calendar className="w-5 h-5" />
          <span>Book Now</span>
        </a>
        <a
          href="https://www.instagram.com/eats.bymichelle/"
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center gap-1 text-neutral-700 hover:text-neutral-900 transition-colors"
        >
          <Instagram className="w-6 h-6" />
          <span className="text-xs font-medium">Follow</span>
        </a>
      </div>
    </motion.div>
  );
}
