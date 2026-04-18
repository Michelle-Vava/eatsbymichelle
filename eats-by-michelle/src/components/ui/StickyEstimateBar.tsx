import { useState, useRef, useEffect } from 'react';
import { ChevronUp, X } from 'lucide-react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import BookingModal from './BookingModal';

interface StickyEstimateBarProps {
  total: number;
  deposit: number;
  meals: number;
  variety: string;
}

export default function StickyEstimateBar({ total, deposit, meals, variety }: StickyEstimateBarProps) {
  const [isVisible, setIsVisible] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      // Show bar when user scrolls past the estimate section
      const estimateSection = document.getElementById('estimate');
      if (estimateSection) {
        const rect = estimateSection.getBoundingClientRect();
        setIsVisible(rect.bottom < 0);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useGSAP(() => {
    if (isVisible) {
      gsap.to(barRef.current, {
        y: 0,
        opacity: 1,
        duration: 0.5,
        ease: 'power3.out',
        display: 'block'
      });
    } else {
      gsap.to(barRef.current, {
        y: 100,
        opacity: 0,
        duration: 0.4,
        ease: 'power3.in',
        onComplete: () => {
           if (barRef.current) barRef.current.style.display = 'none';
        }
      });
    }
  }, [isVisible]);

  return (
    <>
      <div
        ref={barRef}
        style={{ transform: 'translateY(100%)', opacity: 0, display: 'none' }}
        className="fixed bottom-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-xl border-t border-neutral-200 shadow-2xl supports-[backdrop-filter]:bg-white/90"
      >
        <div className="max-w-7xl mx-auto px-3 sm:px-6 py-3 sm:py-4">
          <div className="flex items-center justify-between gap-2 sm:gap-4">
            {/* Left: Estimate Summary */}
            <div className="flex items-center gap-3 sm:gap-6 flex-1 min-w-0">
              <div className="flex-shrink-0">
                <div className="text-[10px] sm:text-xs text-neutral-500 font-semibold uppercase tracking-wide leading-tight">Total</div>
                <div className="text-xl sm:text-2xl md:text-3xl font-bold text-orange-600">${total}</div>
              </div>
              
              <div className="hidden sm:block h-12 w-px bg-neutral-200" />
              
              <div className="hidden md:flex items-center gap-4 text-sm">
                <div>
                  <span className="text-neutral-500">Meals:</span>
                  <span className="font-semibold text-neutral-900 ml-1">{meals}</span>
                </div>
                <div>
                  <span className="text-neutral-500">Deposit:</span>
                  <span className="font-semibold text-neutral-900 ml-1">${deposit}</span>
                </div>
              </div>
              
              {/* Mobile: Just show meals count */}
              <div className="md:hidden text-xs text-neutral-500">
                {meals} meals
              </div>
            </div>

            {/* Right: Actions */}
            <div className="flex items-center gap-2 flex-shrink-0">
              <button
                onClick={() => setShowModal(true)}
                className="flex items-center gap-1.5 sm:gap-2 px-4 sm:px-6 py-2.5 sm:py-3 bg-gradient-to-r from-orange-600 to-orange-500 text-white font-bold text-sm sm:text-base rounded-full shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-0.5 active:scale-95"
              >
                <ChevronUp className="w-4 h-4 sm:w-5 sm:h-5" />
                <span className="hidden sm:inline">Start Booking</span>
                <span className="sm:hidden">Book</span>
              </button>

              <button
                onClick={() => setIsVisible(false)}
                className="p-2 text-neutral-400 hover:text-neutral-600 transition-colors hidden sm:block"
                aria-label="Close estimate bar"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Booking Modal */}
      <BookingModal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        total={total}
        deposit={deposit}
        meals={meals}
        variety={variety}
      />
    </>
  );
}
