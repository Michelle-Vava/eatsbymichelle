import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { customMenuPreferences } from '../../data/preferences';

export default function CustomMenuPromiseSection() {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    // Header Animation
    gsap.fromTo('.promise-header',
      { opacity: 0, y: 20 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.promise-header',
          start: 'top 80%',
        }
      }
    );

    // Staggered Chips
    gsap.fromTo('.preference-chip',
      { opacity: 0, scale: 0.8, y: 10 },
      {
        opacity: 1,
        scale: 1,
        y: 0,
        duration: 0.5,
        stagger: 0.08,
        ease: 'back.out(1.7)',
        scrollTrigger: {
          trigger: '.preference-grid',
          start: 'top 85%',
        }
      }
    );
  }, { scope: containerRef });

  return (
    <section ref={containerRef} className="py-20 px-6 bg-gradient-to-b from-orange-50/30 to-white">
      <div className="max-w-5xl mx-auto">
        <div className="promise-header text-center mb-12 opacity-0">
          <h2 className="text-4xl md:text-5xl font-bold text-neutral-900 mb-6">
            Your menu is custom. Always.
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-orange-600 to-orange-500 rounded mx-auto mb-8" />
          
          <p className="section-intro max-w-3xl mx-auto mb-12">
            The sample menu shows the vibe — once you pick your plan, we'll confirm your spice level, 
            dietary needs, portion size, and favorites. Every week is built around you.
          </p>

          {/* Preference Chips */}
          <div className="preference-grid flex flex-wrap justify-center gap-4 max-w-3xl mx-auto">
            {customMenuPreferences.map((pref, index) => (
              <div
                key={index}
                className="preference-chip group relative opacity-0"
              >
                <div className={`flex items-center gap-3 px-5 py-3 bg-white rounded-full border-2 border-neutral-200 hover:border-transparent shadow-sm hover:shadow-lg transition-all cursor-pointer overflow-hidden transform hover:-translate-y-1 hover:scale-105`}>
                  {/* Gradient background on hover */}
                  <div className={`absolute inset-0 bg-gradient-to-r ${pref.color} opacity-0 group-hover:opacity-10 transition-opacity`} />
                  
                  <div className={`relative z-10 w-8 h-8 rounded-full bg-gradient-to-br ${pref.color} flex items-center justify-center shadow-sm`}>
                    <pref.icon className="w-4 h-4 text-white" strokeWidth={2.5} />
                  </div>
                  
                  <span className="relative z-10 text-sm font-semibold text-neutral-700 group-hover:text-neutral-900 transition-colors">
                    {pref.label}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
