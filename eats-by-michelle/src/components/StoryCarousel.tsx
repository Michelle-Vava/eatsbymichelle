import { motion } from 'framer-motion';
import useEmblaCarousel from 'embla-carousel-react';
import { useCallback, useEffect, useState } from 'react';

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
    align: 'start',
    skipSnaps: false
  });
  const [selectedIndex, setSelectedIndex] = useState(0);

  const scrollPrev = useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    if (emblaApi) emblaApi.scrollNext();
  }, [emblaApi]);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on('select', onSelect);
    return () => {
      emblaApi.off('select', onSelect);
    };
  }, [emblaApi, onSelect]);

  // Map images to stories
  const storiesWithImages = stories.map((story, idx) => ({
    ...story,
    image: images[idx] || images[0]
  }));

  return (
    <div className="relative">
      <div className="overflow-hidden" ref={emblaRef}>
        <div className="flex gap-4 sm:gap-6">
          {storiesWithImages.map((story, idx) => (
            <motion.div
              key={idx}
              className="flex-[0_0_85%] sm:flex-[0_0_70%] md:flex-[0_0_50%] lg:flex-[0_0_40%] min-w-0"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
            >
              <motion.div
                className="group relative overflow-hidden rounded-3xl bg-white shadow-xl hover:shadow-2xl transition-all cursor-grab active:cursor-grabbing"
                whileHover={{ y: -12 }}
              >
                {/* Image */}
                <div className="relative h-[400px] sm:h-[450px] overflow-hidden">
                  <img
                    src={story.image}
                    alt={story.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                  
                  {/* Content overlay */}
                  <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8">
                    <h3 className="text-2xl sm:text-3xl font-serif font-bold text-white mb-2">
                      {story.title}
                    </h3>
                    <p className="text-white/90 text-base sm:text-lg mb-4 font-light">
                      {story.description}
                    </p>
                    
                    {/* Tags */}
                    <div className="flex gap-2 flex-wrap">
                      {story.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-3 py-1 bg-white/20 backdrop-blur-sm text-white text-xs font-medium rounded-full border border-white/30"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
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

      {/* Arrow Navigation (hidden on mobile) */}
      <div className="hidden md:block">
        <button
          onClick={scrollPrev}
          className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 w-12 h-12 rounded-full bg-white shadow-xl hover:shadow-2xl flex items-center justify-center text-neutral-900 hover:bg-neutral-50 transition-all"
          aria-label="Previous slide"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <button
          onClick={scrollNext}
          className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 w-12 h-12 rounded-full bg-white shadow-xl hover:shadow-2xl flex items-center justify-center text-neutral-900 hover:bg-neutral-50 transition-all"
          aria-label="Next slide"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>
    </div>
  );
}
