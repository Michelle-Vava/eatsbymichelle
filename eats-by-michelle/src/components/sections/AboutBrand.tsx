import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { aboutHighlights } from '../../data/homeData';

export default function AboutBrand() {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    // Header Animation
    gsap.fromTo('.about-content',
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.about-content',
          start: 'top 80%',
        }
      }
    );

    // Pills Animation
    gsap.fromTo('.about-pill',
      { opacity: 0, scale: 0.9, y: 10 },
      {
        opacity: 1,
        scale: 1,
        y: 0,
        duration: 0.5,
        stagger: 0.1,
        ease: 'back.out(1.7)',
        scrollTrigger: {
          trigger: '.about-pills-container',
          start: 'top 90%',
        }
      }
    );
  }, { scope: containerRef });

  return (
    <section ref={containerRef} className="py-16 sm:py-24 px-6 bg-white/40 backdrop-blur-md border-b border-white/20">
      <div className="max-w-4xl mx-auto">
        <div className="about-content text-center opacity-0">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-neutral-900 mb-6">
            What is Eats by Michelle?
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-orange-600 to-orange-500 rounded mx-auto mb-8" />
          
          <p className="section-intro max-w-3xl mx-auto mb-10">
            Eats by Michelle is a Halifax-based home cook service focused on comfort food with elevated flavor.
            I create custom menus for your week, your events, and your special moments — seasoned, satisfying, and made with care.
          </p>

          {/* Pill Highlights */}
          <div className="about-pills-container flex flex-wrap justify-center gap-4 sm:gap-6">
            {aboutHighlights.map((item, index) => (
              <div
                key={index}
                className="about-pill flex items-center gap-3 px-6 py-3 bg-white border-2 border-orange-200 rounded-full shadow-sm hover:shadow-md transition-all opacity-0 hover:-translate-y-1"
              >
                <item.icon className="w-5 h-5 text-orange-600" />
                <span className="text-sm sm:text-base font-semibold text-neutral-800">{item.text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
