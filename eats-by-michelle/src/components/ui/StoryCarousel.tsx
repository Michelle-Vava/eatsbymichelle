import { motion } from 'framer-motion';
import useEmblaCarousel from 'embla-carousel-react';
import { useCallback, useEffect, useState } from 'react';
import LazyImage from './LazyImage';

interface StoryCardProps {
  image: string;
  title: string;
  description: string;
  tags: string[];
}

const stories: StoryCardProps[] = [
  {
    image: '',
    title: 'Meal Prep Week',
    description: 'Five days of comfort, ready when you are.',
    tags: ['Meal Prep', 'Weekly']
  },
  {
    image: '',
    title: 'Dinner for Two',
    description: 'Intimate, flavorful, unforgettable.',
    tags: ['Date Night', 'Romantic']
  },
  {
    image: '',
    title: 'Birthday Setup',
    description: 'Celebration-worthy presentation and taste.',
    tags: ['Celebration', 'Event']
  },
  {
    image: '',
    title: 'Comfort Bowl Night',
    description: 'Warm, hearty, exactly what you need.',
    tags: ['Cozy', 'Comfort']
  },
  {
    image: '',
    title: 'Spicy Favorites',
    description: 'Heat levels customized to your perfect kick.',
    tags: ['Spicy', 'Bold']
  },
  {
    image: '',
    title: 'Sunday Feast',
    description: 'Family-style portions, maximum flavor.',
    tags: ['Family', 'Gathering']
  },
];

export default function StoryCarousel({ images }: { images: string[] }) {
  const [emblaRef, emblaApi] = useEmblaCarousel({ 
    loop: true, 
    align: 'center',
    skipSnaps: false,
    dragFree: false
  });
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(false);

  const scrollPrev = useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    if (emblaApi) emblaApi.scrollNext();
  }, [emblaApi]);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
    setCanScrollPrev(emblaApi.canScrollPrev());
    setCanScrollNext(emblaApi.canScrollNext());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on('select', onSelect);
    emblaApi.on('reInit', onSelect);
    return () => {
      emblaApi.off('select', onSelect);
      emblaApi.off('reInit', onSelect);
    };
  }, [emblaApi, onSelect]);

  // Map images to stories
  const storiesWithImages = stories.map((story, idx) => ({
    ...story,
    image: images[idx] || images[0]
  }));

  return (
    <div className="relative group/carousel">
      {/* Edge Fade Masks */}
      <div className="absolute inset-y-0 left-0 w-8 md:w-24 bg-gradient-to-r from-[#faf8f5] to-transparent z-10 pointer-events-none" />
      <div className="absolute inset-y-0 right-0 w-8 md:w-24 bg-gradient-to-l from-[#faf8f5] to-transparent z-10 pointer-events-none" />
      
      <div className="overflow-hidden" ref={emblaRef}>
        <div className="flex gap-4 sm:gap-6">
          {storiesWithImages.map((story, idx) => (
            <motion.div
              key={idx}
              className="flex-[0_0_92%] sm:flex-[0_0_70%] md:flex-[0_0_50%] lg:flex-[0_0_40%] min-w-0 pl-1"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
            >
              <motion.div
                className="group relative overflow-hidden rounded-3xl bg-white shadow-xl hover:shadow-2xl transition-all cursor-grab active:cursor-grabbing select-none"
                whileHover={{ y: -12 }}
                whileTap={{ scale: 0.98 }}
              >
                {/* Image */}
                <div className="relative h-[400px] sm:h-[450px] overflow-hidden">
                  <LazyImage
                    src={story.image}
                    alt={story.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Navigation Dots */}
      <div className="flex justify-center gap-2 mt-8">
        {storiesWithImages.map((_, idx) => (
          <button
            key={idx}
            onClick={() => emblaApi?.scrollTo(idx)}
            className={`w-2 h-2 rounded-full transition-all ${
              idx === selectedIndex
                ? 'bg-neutral-900 w-8'
                : 'bg-neutral-300 hover:bg-neutral-400'
            }`}
            aria-label={`Go to slide ${idx + 1}`}
          />
        ))}
      </div>

      {/* Arrow Navigation - Premium overlay style */}
      <motion.button
        onClick={scrollPrev}
        className="hidden md:flex absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/90 backdrop-blur-sm shadow-xl items-center justify-center text-neutral-900 transition-all z-20 hover:bg-white hover:scale-110"
        initial={{ opacity: 0 }}
        whileHover={{ opacity: 1 }}
        animate={{ opacity: canScrollPrev ? 0.7 : 0.3 }}
        whileTap={{ scale: 0.9 }}
        disabled={!canScrollPrev && !emblaApi?.canScrollPrev()}
        aria-label="Previous slide"
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
      </motion.button>
      <motion.button
        onClick={scrollNext}
        className="hidden md:flex absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/90 backdrop-blur-sm shadow-xl items-center justify-center text-neutral-900 transition-all z-20 hover:bg-white hover:scale-110"
        initial={{ opacity: 0 }}
        whileHover={{ opacity: 1 }}
        animate={{ opacity: canScrollNext ? 0.7 : 0.3 }}
        whileTap={{ scale: 0.9 }}
        disabled={!canScrollNext && !emblaApi?.canScrollNext()}
        aria-label="Next slide"
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </motion.button>
    </div>
  );
}
