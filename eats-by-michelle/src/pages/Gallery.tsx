import { useState, useRef, useCallback } from 'react';
import { Helmet } from 'react-helmet-async';
import { motion, AnimatePresence } from 'framer-motion';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { X, Instagram, ChevronLeft, ChevronRight } from 'lucide-react';
import LazyImage from '../components/ui/LazyImage';

gsap.registerPlugin(ScrollTrigger);

// Import all optimized images
import img1 from '../assets/optimized/IMG_0067.webp';
import img2 from '../assets/optimized/IMG_0429.webp';
import img3 from '../assets/optimized/IMG_0840.webp';
import img4 from '../assets/optimized/IMG_0849.webp';
import img5 from '../assets/optimized/IMG_0890.webp';
import img6 from '../assets/optimized/IMG_0971.webp';
import img7 from '../assets/optimized/IMG_1023.webp';
import img8 from '../assets/optimized/IMG_1047.webp';
import img9 from '../assets/optimized/IMG_1055.webp';
import img10 from '../assets/optimized/IMG_1165.webp';
import img11 from '../assets/optimized/IMG_1591.webp';
import img12 from '../assets/optimized/IMG_1592.webp';
import img13 from '../assets/optimized/IMG_1613.webp';
import img14 from '../assets/optimized/IMG_2157.webp';
import img15 from '../assets/optimized/IMG_8213.webp';
import img16 from '../assets/optimized/IMG_8385.webp';
import img17 from '../assets/optimized/IMG_8705.webp';

type Category = 'all' | 'meal-prep' | 'events' | 'plated';

interface GalleryItem {
  src: string;
  alt: string;
  category: Category;
  span?: 'tall' | 'wide';
}

const galleryItems: GalleryItem[] = [
  { src: img1,  alt: 'Fresh meal prep containers',    category: 'meal-prep' },
  { src: img2,  alt: 'Beautifully plated dinner',     category: 'plated', span: 'tall' },
  { src: img3,  alt: 'Weekly meal prep spread',        category: 'meal-prep' },
  { src: img4,  alt: 'Catering table setup',           category: 'events', span: 'wide' },
  { src: img5,  alt: 'Colourful healthy bowls',        category: 'plated' },
  { src: img6,  alt: 'Meal prep portions ready',       category: 'meal-prep' },
  { src: img7,  alt: 'Elegant dinner party spread',    category: 'events', span: 'tall' },
  { src: img8,  alt: 'Gourmet comfort food',           category: 'plated' },
  { src: img9,  alt: 'Fresh ingredients prepped',      category: 'meal-prep' },
  { src: img10, alt: 'Event catering display',         category: 'events' },
  { src: img11, alt: 'Signature plated dish',          category: 'plated', span: 'wide' },
  { src: img12, alt: 'Client meal prep delivery',      category: 'meal-prep' },
  { src: img13, alt: 'Birthday dinner catering',       category: 'events' },
  { src: img14, alt: 'Chef-style home cooking',        category: 'plated', span: 'tall' },
  { src: img15, alt: 'Hearty family-style portion',    category: 'meal-prep' },
  { src: img16, alt: 'Intimate dinner setup',          category: 'events' },
  { src: img17, alt: 'Flavour-packed bowl',            category: 'plated' },
];

const categories: { value: Category; label: string }[] = [
  { value: 'all',       label: 'Everything' },
  { value: 'meal-prep', label: 'Meal Prep' },
  { value: 'events',    label: 'Events' },
  { value: 'plated',    label: 'Plated' },
];

export default function GalleryPage() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeFilter, setActiveFilter] = useState<Category>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filtered = activeFilter === 'all'
    ? galleryItems
    : galleryItems.filter(item => item.category === activeFilter);

  // GSAP entrance animations
  useGSAP(() => {
    gsap.fromTo('.gallery-hero-title',
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 1, ease: 'power3.out' }
    );
    gsap.fromTo('.gallery-hero-line',
      { scaleX: 0 },
      { scaleX: 1, duration: 0.8, ease: 'power2.out', delay: 0.3 }
    );
    gsap.fromTo('.gallery-hero-desc',
      { opacity: 0, y: 15 },
      { opacity: 1, y: 0, duration: 0.8, ease: 'power2.out', delay: 0.4 }
    );
    gsap.fromTo('.filter-btn',
      { opacity: 0, y: 10 },
      { opacity: 1, y: 0, duration: 0.5, stagger: 0.08, ease: 'power2.out', delay: 0.5 }
    );
  }, { scope: containerRef });

  // Lightbox navigation
  const openLightbox = useCallback((idx: number) => setLightboxIndex(idx), []);
  const closeLightbox = useCallback(() => setLightboxIndex(null), []);

  const prevImage = useCallback(() => {
    if (lightboxIndex === null) return;
    setLightboxIndex(lightboxIndex === 0 ? filtered.length - 1 : lightboxIndex - 1);
  }, [lightboxIndex, filtered.length]);

  const nextImage = useCallback(() => {
    if (lightboxIndex === null) return;
    setLightboxIndex(lightboxIndex === filtered.length - 1 ? 0 : lightboxIndex + 1);
  }, [lightboxIndex, filtered.length]);

  // Keyboard navigation for lightbox
  const handleKeyDown = useCallback((e: React.KeyboardEvent) => {
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') prevImage();
    if (e.key === 'ArrowRight') nextImage();
  }, [closeLightbox, prevImage, nextImage]);

  return (
    <div ref={containerRef}>
      <Helmet>
        <title>Gallery — Eats by Michelle</title>
        <meta name="description" content="Browse real dishes from Eats by Michelle — meal prep, event catering, and beautifully plated food in Halifax, NS." />
        <meta property="og:title" content="Gallery — Eats by Michelle" />
        <meta property="og:description" content="Browse real dishes from Eats by Michelle — meal prep, event catering, and beautifully plated food in Halifax, NS." />
      </Helmet>

      {/* Hero */}
      <section className="pt-32 pb-12 px-6 text-center">
        <h1 className="gallery-hero-title text-5xl md:text-6xl font-serif font-bold text-neutral-900 mb-4">
          The Food Speaks
        </h1>
        <div className="gallery-hero-line w-20 h-1 bg-gradient-to-r from-orange-500 to-amber-500 mx-auto mb-6 rounded-full origin-left" />
        <p className="gallery-hero-desc text-lg text-neutral-600 max-w-xl mx-auto">
          Real plates, real clients, real flavour. Every dish is made from scratch, styled with love.
        </p>
      </section>

      {/* Filters */}
      <div className="flex justify-center gap-3 px-6 mb-12 flex-wrap">
        {categories.map(cat => (
          <button
            key={cat.value}
            onClick={() => setActiveFilter(cat.value)}
            className={`filter-btn px-6 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${
              activeFilter === cat.value
                ? 'bg-neutral-900 text-white shadow-lg'
                : 'bg-neutral-100 text-neutral-600 hover:bg-neutral-200'
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Masonry Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        <motion.div
          layout
          className="columns-1 sm:columns-2 lg:columns-3 gap-4 sm:gap-5"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((item, idx) => (
              <motion.div
                key={item.src}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4, delay: idx * 0.04 }}
                className="mb-4 sm:mb-5 break-inside-avoid"
              >
                <button
                  onClick={() => openLightbox(idx)}
                  className="group relative w-full overflow-hidden rounded-2xl bg-neutral-100 block focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-500"
                >
                  <div className={`overflow-hidden ${
                    item.span === 'tall' ? 'aspect-[3/4]' :
                    item.span === 'wide' ? 'aspect-[4/3]' :
                    'aspect-square'
                  }`}>
                    <LazyImage
                      src={item.src}
                      alt={item.alt}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                  </div>

                  {/* Hover overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-5">
                    <div className="text-left">
                      <p className="text-white text-sm font-medium">{item.alt}</p>
                      <p className="text-white/70 text-xs capitalize mt-1">{item.category.replace('-', ' ')}</p>
                    </div>
                  </div>
                </button>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </section>

      {/* Instagram CTA */}
      <section className="py-20 px-6 text-center">
        <p className="text-neutral-500 text-sm uppercase tracking-widest font-medium mb-3">Want to see more?</p>
        <h2 className="text-3xl md:text-4xl font-serif font-bold text-neutral-900 mb-8">Follow the journey</h2>
        <a
          href="https://instagram.com/eats.bymichelle"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold rounded-full hover:from-purple-700 hover:to-pink-700 transition-all shadow-lg hover:shadow-xl hover:-translate-y-1 duration-300 group"
        >
          <Instagram className="w-5 h-5" />
          <span>@eats.bymichelle</span>
          <span className="transition-transform group-hover:translate-x-1">→</span>
        </a>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center"
            onClick={closeLightbox}
            onKeyDown={handleKeyDown}
            tabIndex={0}
            role="dialog"
            aria-label="Image lightbox"
          >
            {/* Close */}
            <button
              onClick={closeLightbox}
              className="absolute top-6 right-6 w-12 h-12 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center text-white hover:bg-white/20 transition-colors z-10"
              aria-label="Close lightbox"
            >
              <X className="w-6 h-6" />
            </button>

            {/* Prev */}
            <button
              onClick={(e) => { e.stopPropagation(); prevImage(); }}
              className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center text-white hover:bg-white/20 transition-colors z-10"
              aria-label="Previous image"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            {/* Next */}
            <button
              onClick={(e) => { e.stopPropagation(); nextImage(); }}
              className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center text-white hover:bg-white/20 transition-colors z-10"
              aria-label="Next image"
            >
              <ChevronRight className="w-6 h-6" />
            </button>

            {/* Image */}
            <motion.div
              key={lightboxIndex}
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.92 }}
              transition={{ duration: 0.25 }}
              className="max-w-[90vw] max-h-[85vh] relative"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={filtered[lightboxIndex].src}
                alt={filtered[lightboxIndex].alt}
                className="max-w-full max-h-[85vh] object-contain rounded-lg"
              />
              <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/60 to-transparent rounded-b-lg">
                <p className="text-white text-sm font-medium">{filtered[lightboxIndex].alt}</p>
                <p className="text-white/60 text-xs mt-1">{lightboxIndex + 1} / {filtered.length}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
