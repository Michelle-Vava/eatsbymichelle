import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CreditCard, CheckCircle, Calendar } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function PaymentInfo() {
  const scrollRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: scrollRef.current,
        start: 'top 80%',
        end: 'bottom 20%',
        toggleActions: 'play none none reverse'
      }
    });

    tl.from('.pay-header', {
      y: 30,
      opacity: 0,
      duration: 0.8,
      ease: 'power3.out'
    })
    .from('.pay-card', {
      y: 50,
      opacity: 0,
      stagger: 0.15,
      duration: 0.8,
      ease: 'power2.out'
    }, '-=0.4');

    // Hover effect for cards
    const cards = gsap.utils.toArray<HTMLElement>('.pay-card');
    cards.forEach((card) => {
      const icon = card.querySelector('.pay-icon');
      
      card.addEventListener('mouseenter', () => {
        gsap.to(card, { y: -5, duration: 0.3, ease: 'power2.out', boxShadow: '0 20px 25px -5px rgba(234, 88, 12, 0.1), 0 8px 10px -6px rgba(234, 88, 12, 0.1)' });
        if (icon) {
          gsap.to(icon, { rotate: 5, scale: 1.05, duration: 0.4, ease: 'power2.out' });
        }
      });
      
      card.addEventListener('mouseleave', () => {
        gsap.to(card, { y: 0, duration: 0.3, ease: 'power2.out', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)' });
        if (icon) {
          gsap.to(icon, { rotate: 0, scale: 1, duration: 0.4, ease: 'power2.out' });
        }
      });
    });

  }, { scope: scrollRef });

  return (
    <section ref={scrollRef} className="py-24 px-6 bg-white/40 backdrop-blur-xl border-y border-white/20 relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-amber-100/40 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-orange-100/40 rounded-full blur-3xl translate-y-1/2 -translate-x-1/3" />

      <div className="max-w-5xl mx-auto relative z-10">
        <div className="pay-header text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-neutral-900 mb-6">
            Booking &<br/><span className="text-orange-600">Payment</span>
          </h2>
          <div className="w-24 h-1.5 bg-gradient-to-r from-orange-500 to-amber-400 rounded-full mx-auto" />
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Deposit Card */}
          <div className="pay-card group relative p-8 bg-white rounded-[2rem] border border-orange-100/50 shadow-md">
            <div className="pay-icon w-16 h-16 bg-gradient-to-br from-orange-50 to-orange-100 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:bg-orange-600 transition-colors duration-300">
              <CreditCard className="w-8 h-8 text-orange-600 group-hover:text-white transition-colors duration-300" strokeWidth={1.5} />
            </div>
            <h3 className="text-2xl font-bold text-neutral-900 mb-3 text-center">Deposit: 20%</h3>
            <p className="text-neutral-500 text-sm leading-relaxed text-center">
              Required for <span className="font-medium text-orange-600">Catering</span> or large <span className="font-medium text-orange-600">Meal Prep</span> orders (4+ meals). Secures your date & ingredients.
            </p>
          </div>

          {/* Balance Due Card */}
          <div className="pay-card group relative p-8 bg-white rounded-[2rem] border border-orange-100/50 shadow-md">
            <div className="pay-icon w-16 h-16 bg-gradient-to-br from-amber-50 to-amber-100 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:bg-amber-500 transition-colors duration-300">
              <Calendar className="w-8 h-8 text-amber-600 group-hover:text-white transition-colors duration-300" strokeWidth={1.5} />
            </div>
            <h3 className="text-2xl font-bold text-neutral-900 mb-3 text-center">Balance Due</h3>
            <p className="text-neutral-500 text-sm leading-relaxed text-center">
              The remaining balance is due on the day of your service or upon delivery.
            </p>
          </div>

          {/* Payment Methods Card */}
          <div className="pay-card group relative p-8 bg-white rounded-[2rem] border border-orange-100/50 shadow-md">
            <div className="pay-icon w-16 h-16 bg-gradient-to-br from-green-50 to-emerald-100 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:bg-emerald-500 transition-colors duration-300">
              <CheckCircle className="w-8 h-8 text-emerald-600 group-hover:text-white transition-colors duration-300" strokeWidth={1.5} />
            </div>
            <h3 className="text-2xl font-bold text-neutral-900 mb-3 text-center">Methods</h3>
            <p className="text-neutral-500 text-sm leading-relaxed text-center">
              We accept <span className="font-medium text-neutral-800">E-transfer</span> (preferred) to mimivava26@gmail.com or <span className="font-medium text-neutral-800">Cash</span>.
            </p>
          </div>
        </div>
        
        {/* Decorative connecting line on desktop */}
        <div className="hidden md:block absolute top-[60%] left-[16%] right-[16%] h-px bg-gradient-to-r from-transparent via-orange-200 to-transparent -z-10" />
      </div>
    </section>
  );
}
