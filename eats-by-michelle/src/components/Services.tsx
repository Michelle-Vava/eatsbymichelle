import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import ServiceFlipCard from './ServiceFlipCard';
import { services } from '../data/services';

export default function Services() {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    gsap.fromTo(containerRef.current?.querySelector('.services-intro') || null,
      { opacity: 0, y: 20 },
      {
        opacity: 1, 
        y: 0, 
        duration: 0.8, 
        ease: 'power3.out',
        scrollTrigger: {
          trigger: containerRef.current?.querySelector('.services-intro'),
          start: 'top 80%',
        }
      }
    );

    gsap.fromTo(containerRef.current?.querySelector('.services-footer') || null,
      { opacity: 0, y: 20 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        delay: 0.2, 
        ease: 'power3.out',
        scrollTrigger: {
           trigger: containerRef.current?.querySelector('.services-footer'),
           start: 'top 90%'
        }
      }
    );

  }, { scope: containerRef });

  return (
    <section ref={containerRef} id="services" className="py-24 px-6 bg-white" style={{ scrollMarginTop: '80px' }}>
      <div className="max-w-7xl mx-auto">
        <div className="services-intro text-center mb-16 opacity-0">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Choose Your Path</h2>
          <p className="text-lg text-neutral-600 max-w-2xl mx-auto">
            From full-service events to weekly meal prep — every option is customized, generous, and made with real flavor. Click any card to see full details.
          </p>
          <div className="w-16 h-1 bg-gradient-to-r from-orange-600 to-orange-500 rounded mx-auto mt-6" />
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
             const Icon = service.Icon;
             return (
              <ServiceFlipCard
                key={index}
                service={service}
                index={index}
                icon={<Icon className="w-8 h-8" />}
              />
            );
          })}
        </div>

        <div className="services-footer text-center mt-12 text-sm text-neutral-600 opacity-0">
          💡 <strong>Pro tip:</strong> Click any card to flip and see full package details, pricing tiers, and add-ons.
        </div>
      </div>
    </section>
  );
}
