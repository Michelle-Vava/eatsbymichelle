import { motion } from 'framer-motion';
import { Instagram } from 'lucide-react';
import StoryCarousel from './StoryCarousel';

// Import all images
import img1 from '../assets/IMG_0840.JPEG';
import img2 from '../assets/IMG_0849.JPEG';
import img3 from '../assets/IMG_0890.JPEG';
import img4 from '../assets/IMG_1055.JPEG';
import img5 from '../assets/IMG_2157.JPG';
import img6 from '../assets/IMG_8285.JPEG';

export default function Gallery() {
  return (
    <section id="gallery" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16 sm:mb-24" style={{ scrollMarginTop: '80px' }}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-12"
      >
        <h2 className="text-4xl md:text-5xl font-serif font-bold mb-4 text-neutral-900">
          Recent Work
          <div className="w-20 h-1 bg-gradient-to-r from-orange-500 to-amber-500 mx-auto mt-4 rounded-full"></div>
        </h2>
        <p className="text-lg sm:text-xl text-neutral-600 max-w-2xl mx-auto">
          Real food, real clients, real flavor — swipe through the stories.
        </p>
      </motion.div>

      {/* Story Carousel */}
      <StoryCarousel images={[img1, img2, img3, img4, img5, img6]} />

      <motion.div 
        className="text-center mt-12"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.5 }}
      >
        <a 
          href="https://instagram.com/eats.bymichelle" 
          target="_blank" 
          rel="noopener noreferrer"
          className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold rounded-full hover:from-purple-700 hover:to-pink-700 transition-all shadow-lg hover:shadow-xl group"
        >
          <Instagram className="w-5 h-5" />
          <span>Follow on Instagram</span>
          <span className="group-hover:translate-x-1 transition-transform">→</span>
        </a>
      </motion.div>
    </section>
  );
}
