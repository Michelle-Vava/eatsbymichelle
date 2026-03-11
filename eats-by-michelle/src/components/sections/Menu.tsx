import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { menuCategories } from '../../data/sampleMenu';

gsap.registerPlugin(ScrollTrigger);

export default function Menu() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  useGSAP(() => {
    // Header Animation
    gsap.fromTo('.menu-header',
      { opacity: 0, y: 30 },
      {
        opacity: 1, 
        y: 0, 
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.menu-header',
          start: 'top 80%',
        }
      }
    );

    // Grid Items Animation with Stagger
    gsap.fromTo('.menu-item',
      { opacity: 0, scale: 0.9, y: 30 },
      {
        opacity: 1,
        scale: 1,
        y: 0,
        duration: 0.6,
        stagger: 0.2, // Stagger each item by 0.2s
        ease: 'back.out(1.7)', // Nice bounce effect
        scrollTrigger: {
          trigger: '.menu-grid',
          start: 'top 75%',
        }
      }
    );
     // List items cascade
     menuCategories.forEach((_, idx) => {
        gsap.fromTo(`.menu-list-item-${idx}`,
            { opacity: 0, x: -10 },
            {
            opacity: 1,
            x: 0,
            duration: 0.4,
            stagger: 0.1,
            delay: 0.2, // Wait for card to appear
            ease: 'power2.out',
            scrollTrigger: {
                trigger: `.menu-item-${idx}`,
                start: 'top 85%',
            }
            }
        );
    });

        gsap.fromTo('.menu-cta',
            { opacity: 0, y: 20 },
            {
                opacity: 1,
                y: 0,
                duration: 0.8,
                delay: 0.5,
                ease: 'power3.out',
                scrollTrigger: {
                    trigger: '.menu-cta',
                    start: 'top 90%',
                }
            }
        );

  }, { scope: containerRef });

  return (
    <section 
      id="menu" 
      ref={containerRef}
      className="py-24 bg-neutral-50/50 backdrop-blur-sm border-y border-neutral-200/50 relative" 
      style={{ scrollMarginTop: '80px' }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="menu-header text-center mb-16 opacity-0">
        <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6 text-neutral-900">
          Sample Menu
        </h2>
        <div className="w-20 h-1 bg-gradient-to-r from-orange-500 to-amber-500 mx-auto mb-6 rounded-full"></div>
        <p className="section-intro max-w-2xl mx-auto">
          Here's the vibe. Your menu will be customized to your taste, dietary needs, and spice level.
        </p>
      </div>

      <div className="menu-grid grid grid-cols-1 md:grid-cols-2 gap-10 sm:gap-12 max-w-5xl mx-auto">
        {menuCategories.map((category, idx) => {
          return (
            <div
              key={category.title}
              className={`menu-item menu-item-${idx} group opacity-0`} // Initial opacity 0 for GSAP
            >
              <div
                className="relative transition-transform duration-300 hover:-translate-y-2"
              >
                {/* Circular Icon with Gradient Border */}
                <div className="relative mx-auto w-32 h-32 mb-6">
                  {/* Gradient ring */}
                  <div className={`absolute inset-0 rounded-full bg-gradient-to-br ${category.gradient} p-1 group-hover:p-1.5 transition-all duration-300 shadow-lg group-hover:shadow-xl`}>
                    <div className={`w-full h-full rounded-full ${category.bgColor} flex items-center justify-center`}>
                      <category.icon className={`w-16 h-16 ${category.iconColor} group-hover:scale-110 transition-transform duration-300`} strokeWidth={1.5} />
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="text-center">
                  <h3 className="text-2xl font-bold mb-4 text-neutral-900 group-hover:text-orange-600 transition-colors">
                    {category.title}
                  </h3>
                  <ul className="space-y-2">
                    {category.items.map((item) => (
                      <li
                        key={item}
                        className={`menu-list-item-${idx} text-neutral-600 text-sm opacity-0`}
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Bottom CTA */}
      <div className="menu-cta text-center mt-12 opacity-0">
        <p className="section-intro mb-6 italic">
          Don't see what you want? Just ask — everything is customizable.
        </p>
        <a
          href="#booking"
          className="inline-block px-10 py-4 bg-gradient-to-r from-orange-600 to-orange-500 text-white font-bold rounded-full hover:from-orange-700 hover:to-orange-600 active:from-orange-800 active:to-orange-700 transition-all shadow-lg hover:shadow-xl active:shadow-md hover-lift hover:-translate-y-1"
        >
          Book Now
        </a>
      </div>
      </div>
    </section>
  );
}
