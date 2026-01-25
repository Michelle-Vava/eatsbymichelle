import { motion } from 'framer-motion';
import { Instagram } from 'lucide-react';
import StoryCarousel from '../ui/StoryCarousel';

// Import all optimized WebP images
import img1 from '../../assets/optimized/IMG_0067.webp';
import img2 from '../../assets/optimized/IMG_0429.webp';
import img3 from '../../assets/optimized/IMG_0840.webp';
import img4 from '../../assets/optimized/IMG_0849.webp';
import img5 from '../../assets/optimized/IMG_0890.webp';
import img6 from '../../assets/optimized/IMG_0971.webp';
import img7 from '../../assets/optimized/IMG_1023.webp';
import img8 from '../../assets/optimized/IMG_1047.webp';
import img9 from '../../assets/optimized/IMG_1055.webp';
import img10 from '../../assets/optimized/IMG_1165.webp';
import img11 from '../../assets/optimized/IMG_1591.webp';
import img12 from '../../assets/optimized/IMG_1592.webp';
import img13 from '../../assets/optimized/IMG_1613.webp';
import img14 from '../../assets/optimized/IMG_2157.webp';
import img15 from '../../assets/optimized/IMG_8213.webp';
import img16 from '../../assets/optimized/IMG_8385.webp';
import img17 from '../../assets/optimized/IMG_8705.webp';

export default function Gallery() {
  return (
    <section id="gallery" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16 sm:mb-24" style={{ scrollMarginTop: '80px' }}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-12"
      >
        <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6 text-neutral-900">
          Recent Work
        </h2>
        <div className="w-20 h-1 bg-gradient-to-r from-orange-500 to-amber-500 mx-auto mb-6 rounded-full"></div>
        <p className="section-intro max-w-2xl mx-auto">
          Real food, real clients, real flavor — swipe through the stories.
        </p>
      </motion.div>

      {/* Story Carousel */}
      <StoryCarousel images={[img1, img2, img3, img4, img5, img6, img7, img8, img9, img10, img11, img12, img13, img14, img15, img16, img17]} />

      <motion.div 
        className="text-center mt-12"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.5 }}
      >
        <motion.a 
          href="https://instagram.com/eats.bymichelle" 
          target="_blank" 
          rel="noopener noreferrer"
          className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold rounded-full hover:from-purple-700 hover:to-pink-700 active:from-purple-800 active:to-pink-800 transition-all shadow-lg hover:shadow-xl active:shadow-md group hover-lift"
          whileHover={{ y: -2 }}
          whileTap={{ scale: 0.97, y: 0 }}
        >
          <Instagram className="w-5 h-5" />
          <span>Follow on Instagram</span>
          <motion.span 
            className="transition-transform"
            whileHover={{ x: 2 }}
          >
            →
          </motion.span>
        </motion.a>
      </motion.div>
    </section>
  );
}
