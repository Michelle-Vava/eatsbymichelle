import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { experienceVibes } from '../../data/homeData';

export default function Experience() {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    // Header Animation
    gsap.fromTo('.exp-header',
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.exp-header',
          start: 'top 80%',
        }
      }
    );

    // Paragraphs stagger
    gsap.fromTo('.exp-text',
      { opacity: 0, y: 20 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.2, // Time between each paragraph
        ease: 'power2.out',
        scrollTrigger: {
          trigger: '.exp-text-container',
          start: 'top 85%',
        }
      }
    );

    // Vibe Chips Stagger
    gsap.fromTo('.vibe-chip',
      { opacity: 0, scale: 0.8, y: 20 },
      {
        opacity: 1,
        scale: 1,
        y: 0,
        duration: 0.5,
        stagger: {
            each: 0.1,
            from: "random" // Makes it feel more organic
        },
        ease: 'back.out(1.7)',
        scrollTrigger: {
          trigger: '.vibe-container',
          start: 'top 90%',
        }
      }
    );

  }, { scope: containerRef });

  return (
    <section ref={containerRef} className="relative py-20 sm:py-32 mb-16 sm:mb-24 overflow-hidden">
      {/* Background blur */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-amber-50/20 to-transparent" />
      
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="exp-header text-center mb-16 opacity-0">
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-serif font-bold mb-8 text-neutral-900">
            The Eats by Michelle
            <br />
            <span className="text-neutral-500">Experience</span>
            <div className="w-20 h-1 bg-gradient-to-r from-orange-500 to-amber-500 mx-auto mt-6 rounded-full"></div>
          </h2>
          
          <div className="exp-text-container space-y-4 max-w-3xl mx-auto">
            <p className="exp-text text-xl sm:text-2xl md:text-3xl text-neutral-700 font-light leading-relaxed opacity-0">
              Comfort food, elevated.
            </p>
            <p className="exp-text text-xl sm:text-2xl md:text-3xl text-neutral-700 font-light leading-relaxed opacity-0">
              Seasoned, satisfying, made with care.
            </p>
            <p className="exp-text text-xl sm:text-2xl md:text-3xl text-neutral-700 font-light leading-relaxed opacity-0">
              From meal prep to moments worth celebrating.
            </p>
          </div>
        </div>

        {/* Vibe Chips */}
        <div className="vibe-container flex flex-wrap justify-center gap-3 sm:gap-4">
          {experienceVibes.map((vibe) => (
            <div
              key={vibe}
              className="vibe-chip px-6 py-3 bg-white/80 backdrop-blur-sm border-2 border-neutral-200 rounded-full text-sm font-bold text-neutral-900 shadow-md hover:shadow-xl hover:border-orange-500 hover:bg-orange-50 hover:text-orange-900 transition-all cursor-default opacity-0 hover:-translate-y-1 hover:scale-110"
            >
              {vibe}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
