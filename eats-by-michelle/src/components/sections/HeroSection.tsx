import { motion, useScroll, useTransform } from 'framer-motion';
import { easings } from '../../styles/designTokens';

// Import optimized WebP images
import img1 from '../../assets/optimized/IMG_0840.webp';
import img2 from '../../assets/optimized/IMG_0849.webp';

export default function HeroSection() {
  const { scrollY } = useScroll();
  const heroY = useTransform(scrollY, [0, 500], [0, 150]);
  const heroOpacity = useTransform(scrollY, [0, 300], [1, 0]);

  return (
    <section className="relative min-h-[100dvh] flex items-center overflow-hidden pb-24 md:pb-0" style={{ scrollMarginTop: '80px' }}>
      {/* Blur blob backgrounds for depth - with parallax */}
      <motion.div 
        className="absolute top-20 right-0 w-96 h-96 bg-amber-100/30 rounded-full blur-3xl" 
        style={{ y: useTransform(scrollY, [0, 500], [0, -100]) }}
      />
      <motion.div 
        className="absolute bottom-20 left-0 w-80 h-80 bg-orange-50/40 rounded-full blur-3xl" 
        style={{ y: useTransform(scrollY, [0, 500], [0, 100]) }}
      />
      
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-32 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ 
              duration: 1.2, 
              ease: [0.215, 0.61, 0.355, 1] // elegant easing
            }}
            style={{ opacity: heroOpacity }}
          >
            <motion.div 
              className="inline-block px-4 py-1.5 bg-neutral-900/5 backdrop-blur-sm text-neutral-700 rounded-full text-xs font-medium mb-6 tracking-wide uppercase border border-neutral-200/50"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.8, ease: easings.elegant }}
              whileHover={{ scale: 1.05, transition: { duration: 0.2, ease: easings.spring } }}
            >
              Halifax Home Cook
            </motion.div>
            
            <h1 className="font-serif font-bold mb-8 text-neutral-900 leading-[1.1]" style={{ fontSize: 'clamp(2.5rem, 8vw, 6rem)', letterSpacing: '-0.03em' }}>
              Comfort food,
              <br />
              <span className="text-neutral-500">elevated.</span>
            </h1>
            
            <p className="section-intro mb-10 max-w-xl">
              Chef-quality meals for your week, events, and special moments. Seasoned, satisfying, made with care.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 mb-10">
              <motion.a 
                href="#booking" 
                className="group w-full sm:w-auto text-center px-10 py-4 bg-linear-to-r from-orange-600 to-orange-500 text-white font-medium rounded-full hover:from-orange-700 hover:to-orange-600 active:from-orange-800 active:to-orange-700 transition-all shadow-lg hover:shadow-2xl active:shadow-md relative overflow-hidden"
                whileHover={{ 
                  scale: 1.02, 
                  y: -4,
                  transition: { duration: 0.3, ease: easings.spring }
                }}
                whileTap={{ scale: 0.98, y: 0 }}
              >
                <motion.span 
                  className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent"
                  initial={{ x: '-100%' }}
                  whileHover={{ x: '100%' }}
                  transition={{ duration: 0.6, ease: easings.smooth }}
                />
                <span className="relative z-10">Book Your Home Meal</span>
              </motion.a>
              <motion.a 
                href="#services" 
                className="w-full sm:w-auto text-center px-10 py-4 border-2 border-orange-300 text-neutral-900 font-medium rounded-full hover:border-orange-600 hover:bg-orange-50 active:border-orange-700 active:bg-orange-100 transition-all"
                whileHover={{ 
                  scale: 1.02, 
                  y: -4,
                  transition: { duration: 0.3, ease: easings.spring }
                }}
                whileTap={{ scale: 0.97, y: 0 }}
              >
                View Services
              </motion.a>
            </div>

            <div className="flex flex-col gap-3 text-base text-neutral-600">
              <motion.a 
                href="tel:9023188172" 
                className="flex items-center gap-3 hover:text-neutral-900 active:text-orange-600 transition-all group"
                whileTap={{ scale: 0.98 }}
              >
                <motion.span 
                  className="w-2 h-2 bg-neutral-400 rounded-full group-hover:bg-neutral-900 transition-colors"
                  whileHover={{ scale: 1.8, transition: { duration: 0.2, ease: easings.bounce } }}
                />
                <span className="font-medium">902-318-8172</span>
              </motion.a>
              <motion.a 
                href="https://www.instagram.com/eats.bymichelle/" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="flex items-center gap-3 hover:text-neutral-900 active:text-orange-600 transition-all group"
                whileTap={{ scale: 0.98 }}
              >
                <motion.span 
                  className="w-2 h-2 bg-neutral-400 rounded-full group-hover:bg-neutral-900 transition-colors"
                  whileHover={{ scale: 1.8, transition: { duration: 0.2, ease: easings.bounce } }}
                />
                <span className="font-medium">@eats.bymichelle</span>
              </motion.a>
            </div>
          </motion.div>

          {/* 3D Stacked Hero Images */}
          <motion.div
            className="relative w-full max-w-lg mx-auto lg:max-w-none"
            style={{ 
              y: heroY,
              aspectRatio: '4/3',
              maxHeight: 'min(600px, 50vh)'
            }}
          >
            {/* Background image with depth */}
            <motion.div
              initial={{ opacity: 0, x: 20, rotate: 3 }}
              animate={{ opacity: 1, x: 0, rotate: 2 }}
              transition={{ duration: 1, delay: 0.3 }}
              className="absolute top-4 md:top-8 right-0 w-[85%] md:w-[85%] h-[85%] rounded-3xl overflow-hidden shadow-2xl"
              style={{
                rotate: 'clamp(0deg, 1deg, 2deg)'
              }}
              whileHover={{ rotate: 0, scale: 1.02 }}
            >
              <img 
                src={img2} 
                alt="Eats by Michelle dish" 
                className="w-full h-full object-cover"
              />
            </motion.div>
            
            {/* Front image with depth */}
            <motion.div
              initial={{ opacity: 0, x: -20, rotate: -3 }}
              animate={{ opacity: 1, x: 0, rotate: -2 }}
              style={{
                rotate: 'clamp(0deg, -1deg, -2deg)'
              }}
              transition={{ duration: 1, delay: 0.5 }}
              className="absolute bottom-0 left-0 w-[85%] h-[85%] rounded-3xl overflow-hidden shadow-2xl"
              whileHover={{ rotate: 0, scale: 1.02, zIndex: 20 }}
            >
              <img 
                src={img1} 
                alt="Eats by Michelle meal prep" 
                className="w-full h-full object-cover"
              />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
