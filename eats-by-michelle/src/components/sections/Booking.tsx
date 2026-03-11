import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { bookingSteps } from '../../data/booking';

export default function Booking() {
  const containerRef = useRef<HTMLElement>(null);

  useGSAP(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top 80%',
      }
    });

    // Header animation
    tl.fromTo('h2, .booking-subtitle',
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out', stagger: 0.1 }
    );

    // Steps animation
    tl.fromTo('.booking-step',
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 0.6, stagger: 0.15, ease: 'back.out(1.2)' },
      '-=0.4'
    );

    // Card animation
    tl.fromTo('.booking-card',
      { opacity: 0, y: 40 },
      { opacity: 1, y: 0, duration: 0.8, ease: 'power2.out' },
      '-=0.2'
    );
  }, { scope: containerRef });

  return (
    <section ref={containerRef} id="booking" className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mb-16 sm:mb-24" style={{ scrollMarginTop: '80px' }}>
      <div className="max-w-2xl mx-auto text-center mb-8 sm:mb-12">
        <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4 text-neutral-900">
          Let's Work Together
          <div className="w-16 h-1 bg-gradient-to-r from-orange-500 to-amber-500 mx-auto mt-3 rounded-full"></div>
        </h2>
        <p className="booking-subtitle text-base sm:text-lg text-neutral-600">Here's how it works</p>
      </div>

      <div className="max-w-3xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 mb-8 sm:mb-12">
          {bookingSteps.map((step) => (
            <div 
              key={step.num} 
              className="booking-step text-center group cursor-default"
            >
              <div className="w-12 h-12 bg-gradient-to-br from-orange-600 to-orange-500 text-white rounded-full flex items-center justify-center font-bold text-lg mb-3 mx-auto shadow-md transition-transform duration-500 ease-out group-hover:scale-110 group-hover:rotate-12">
                {step.num}
              </div>
              <h4 className="font-bold mb-1 text-neutral-900">{step.title}</h4>
              <p className="text-sm text-neutral-600">{step.desc}</p>
            </div>
          ))}
        </div>

        <div className="booking-card bg-white border border-neutral-100 rounded-2xl p-6 sm:p-8 md:p-12 shadow-sm">
          <h3 className="text-2xl font-bold mb-4 text-neutral-900">Payment Details</h3>
          <p className="text-neutral-700 mb-6">
            A <strong>20% deposit</strong> is required for <span className="text-orange-600 font-medium">Catering</span> or <span className="text-orange-600 font-medium">Meal Preps (4+ meals)</span> to secure your date and cover ingredient planning.
          </p>

          <div className="space-y-3 mb-8">
            <div className="flex items-start gap-3">
              <span className="w-1.5 h-1.5 bg-neutral-400 rounded-full mt-2" />
              <div>
                <strong className="text-neutral-900">Deposit:</strong> 20% (For Catering or 4+ Meal orders)
              </div>
            </div>
            <div className="flex items-start gap-3">
              <span className="w-1.5 h-1.5 bg-neutral-400 rounded-full mt-2" />
              <div>
                <strong className="text-neutral-900">Balance:</strong> Due on service day or after delivery
              </div>
            </div>
            <div className="flex items-start gap-3">
              <span className="w-1.5 h-1.5 bg-neutral-400 rounded-full mt-2" />
              <div>
                <strong className="text-neutral-900">Payment:</strong> E-transfer (mimivava26@gmail.com) or cash
              </div>
            </div>
          </div>

          <div className="border-t border-neutral-200 pt-8">
            <p className="text-center text-neutral-600 mb-4">Ready to book?</p>
            <div className="flex flex-col items-center gap-3">
              <a 
                href="tel:9023188172" 
                className="text-lg font-medium text-neutral-900 hover:text-orange-600 transition-colors cursor-pointer"
                onClick={(e) => {
                  // On desktop, copy to clipboard
                  if (window.innerWidth >= 768) {
                    e.preventDefault();
                    navigator.clipboard.writeText('902-318-8172');
                    // Optional: show a tooltip
                    const el = e.currentTarget;
                    const original = el.textContent;
                    el.textContent = 'Copied!';
                    setTimeout(() => {
                      el.textContent = original;
                    }, 1500);
                  }
                }}
              >
                902-318-8172
              </a>
              <a href="https://instagram.com/eats.bymichelle" target="_blank" rel="noopener noreferrer" className="text-neutral-600 hover:text-neutral-900 transition-colors">
                @eats.bymichelle
              </a>
              <a href="mailto:mimivava26@gmail.com" className="text-neutral-600 hover:text-neutral-900 transition-colors">
                mimivava26@gmail.com
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
