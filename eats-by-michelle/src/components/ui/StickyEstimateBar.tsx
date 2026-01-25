import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';
import { ChevronUp, X } from 'lucide-react';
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

  return (
    <>
      <AnimatePresence>
        {isVisible && (
          <motion.div
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            className="fixed bottom-0 left-0 right-0 z-50 bg-white border-t-2 border-orange-200 shadow-2xl"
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
                  <motion.button
                    onClick={() => setShowModal(true)}
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.96 }}
                    className="flex items-center gap-1.5 sm:gap-2 px-4 sm:px-6 py-2.5 sm:py-3 bg-gradient-to-r from-orange-600 to-orange-500 text-white font-bold text-sm sm:text-base rounded-full shadow-lg hover:shadow-xl transition-all"
                  >
                    <ChevronUp className="w-4 h-4 sm:w-5 sm:h-5" />
                    <span className="hidden sm:inline">Start Booking</span>
                    <span className="sm:hidden">Book</span>
                  </motion.button>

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
          </motion.div>
        )}
      </AnimatePresence>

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
