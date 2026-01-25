import { motion, AnimatePresence } from 'framer-motion';
import { X, Copy, MessageCircle, Mail, Instagram, Check } from 'lucide-react';
import { useState } from 'react';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  total: number;
  deposit: number;
  meals: number;
  variety: string;
}

export default function BookingModal({ isOpen, onClose, total, deposit, meals, variety }: BookingModalProps) {
  const [copied, setCopied] = useState(false);

  const estimateText = `🍽️ My Meal Prep Estimate

📊 Plan Details:
• ${meals} total meals
• ${variety} variety
• Price: $${total}
• Deposit (20%): $${deposit}
• Balance: $${total - deposit}

📧 Book at: mimivava26@gmail.com
📱 Text: 902-318-8172
📸 Instagram: @eats.bymichelle`;

  const handleCopy = () => {
    navigator.clipboard.writeText(estimateText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleText = () => {
    window.location.href = `sms:9023188172?body=${encodeURIComponent(estimateText)}`;
  };

  const handleEmail = () => {
    const subject = 'Meal Prep Booking Request';
    const body = estimateText;
    window.location.href = `mailto:mimivava26@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop with blur */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/45 backdrop-blur-sm z-50"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 20 }}
            transition={{ type: "spring", duration: 0.5 }}
            className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-md mx-4 max-h-[90vh] sm:max-h-[85vh] bg-white rounded-3xl shadow-2xl z-50 overflow-hidden border border-neutral-100 flex flex-col"
          >
            {/* Clean Header */}
            <div className="relative bg-white p-6 pb-4 border-b border-neutral-100">
              <button
                onClick={onClose}
                className="absolute top-4 right-4 p-2 hover:bg-neutral-100 rounded-full transition-colors"
                aria-label="Close modal"
              >
                <X className="w-5 h-5 text-neutral-600" />
              </button>
              
              <div className="flex items-center gap-2 mb-1">
                <span className="text-2xl">🎉</span>
                <h2 className="text-2xl font-bold text-neutral-900">Estimate Ready!</h2>
              </div>
              <p className="text-neutral-600 text-sm">Choose how you'd like to contact us</p>
            </div>

            {/* Scrollable Content */}
            <div className="overflow-y-auto flex-1 overscroll-contain">
            <div className="p-6">
              {/* Price Hero */}
              <div className="text-center mb-6">
                <div className="text-5xl font-bold text-neutral-900 mb-2">${total}</div>
                <div className="text-sm text-neutral-600 mb-1">{meals} meals • {variety}</div>
                <div className="text-xs text-neutral-500">
                  ${deposit} deposit to book • ${total - deposit} balance
                </div>
              </div>

              {/* Breakdown Card */}
              <div className="mb-6 p-4 bg-neutral-50 rounded-xl border border-neutral-200">
                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-neutral-600">Meals:</span>
                    <span className="font-semibold text-neutral-900">{meals}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-neutral-600">Variety:</span>
                    <span className="font-semibold text-neutral-900 text-right truncate">{variety}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-neutral-600">Deposit:</span>
                    <span className="font-semibold text-neutral-900">${deposit}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-neutral-600">Balance:</span>
                    <span className="font-semibold text-neutral-900">${total - deposit}</span>
                  </div>
                </div>
              </div>

              {/* Contact Options Header */}
              <div className="text-xs font-bold text-neutral-500 uppercase tracking-wide mb-3">Contact Options</div>

              {/* Action Buttons */}
              <div className="space-y-3">
                {/* PRIMARY: Text Me */}
                <motion.button
                  onClick={handleText}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full flex items-center justify-center gap-3 py-4 px-6 bg-linear-to-r from-orange-600 to-orange-500 text-white font-bold rounded-xl shadow-md hover:shadow-lg transition-all relative"
                >
                  <MessageCircle className="w-5 h-5" />
                  <span>Text Michelle</span>
                  <span className="absolute top-2 right-2 px-2 py-0.5 bg-white/20 text-white text-xs font-semibold rounded-full">
                    Fastest
                  </span>
                </motion.button>

                {/* SECONDARY: Email */}
                <motion.button
                  onClick={handleEmail}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.15 }}
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full flex items-center justify-center gap-3 py-4 px-6 bg-white border-2 border-orange-500 text-orange-600 font-semibold rounded-xl hover:bg-orange-50 transition-all"
                >
                  <Mail className="w-5 h-5" />
                  Email Michelle
                </motion.button>

                {/* SECONDARY: Instagram */}
                <motion.a
                  href="https://instagram.com/eats.bymichelle"
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full flex items-center justify-center gap-3 py-4 px-6 bg-white border-2 border-orange-500 text-orange-600 font-semibold rounded-xl hover:bg-orange-50 transition-all"
                >
                  <Instagram className="w-5 h-5" />
                  DM on Instagram
                </motion.a>

                {/* TERTIARY: Copy */}
                <motion.button
                  onClick={handleCopy}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.25 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full flex items-center justify-center gap-2 py-2 text-sm text-neutral-600 hover:text-orange-600 font-medium transition-colors"
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4" />
                      Copied!
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" />
                      Copy estimate
                    </>
                  )}
                </motion.button>
              </div>

              {/* Footer Note */}
              <div className="mt-6 pt-6 border-t border-neutral-200">
                <p className="text-xs text-neutral-600 leading-relaxed text-center">
                  <strong>Next steps:</strong> Once you reach out, we'll confirm your menu, dietary needs, and schedule your first delivery. A 20% deposit secures your booking!
                </p>
              </div>
            </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
