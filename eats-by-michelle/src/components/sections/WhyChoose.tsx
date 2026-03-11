import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { whyChooseItems } from '../../data/whyChoose';

export default function WhyChoose() {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    // Header Animation
    gsap.fromTo('.why-header', 
      { opacity: 0, y: 30 },
      { 
        opacity: 1, 
        y: 0, 
        duration: 0.8, 
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.why-header',
          start: 'top 80%'
        }
      }
    );

    // Cards Animation with stagger
    gsap.fromTo('.why-card',
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.2,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.why-cards-grid',
          start: 'top 75%'
        }
      }
    );
  }, { scope: containerRef });

  return (
    <section 
      ref={containerRef}
      className="py-24 bg-white/40 backdrop-blur-sm border-y border-white/20 relative" 
      style={{ scrollMarginTop: '80px' }}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="why-header text-center mb-8 sm:mb-12 opacity-0">
        <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4 text-neutral-900">
          Why Eats by Michelle
          <div className="w-16 h-1 bg-gradient-to-r from-orange-500 to-amber-500 mx-auto mt-3 rounded-full"></div>
        </h2>
      </div>

      <div className="why-cards-grid grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
        {whyChooseItems.map((item) => (
          <div
            key={item.title}
            className="why-card text-center p-8 bg-white rounded-2xl shadow-lg hover:shadow-2xl active:shadow-md transition-all cursor-pointer opacity-0 hover:-translate-y-2 hover:scale-105"
          >
            <div className={`w-16 h-16 bg-gradient-to-br ${item.gradient} rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-md`}>
              <item.icon className="w-8 h-8 text-white" strokeWidth={2} />
            </div>
            <h3 className="text-xl font-bold mb-2 text-neutral-900">{item.title}</h3>
            <p className="text-neutral-600">{item.desc}</p>
          </div>
        ))}
      </div>
      </div>
    </section>
  );
}
