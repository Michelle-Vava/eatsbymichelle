import { motion } from 'framer-motion';
import { CreditCard, CheckCircle, Calendar } from 'lucide-react';

export default function PaymentInfo() {
  return (
    <section className="py-20 px-6 bg-gradient-to-b from-white to-orange-50/30">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-neutral-900 mb-6">
            Booking & Payment
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-orange-600 to-orange-500 rounded mx-auto mb-8" />
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Deposit */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-center p-8 bg-white rounded-2xl border-2 border-orange-100 shadow-lg"
          >
            <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-red-500 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-md">
              <CreditCard className="w-8 h-8 text-white" strokeWidth={2} />
            </div>
            <h3 className="text-2xl font-bold text-neutral-900 mb-3">Deposit: 20%</h3>
            <p className="text-neutral-600 text-sm leading-relaxed">
              A 20% deposit confirms your booking and covers ingredient prep + scheduling your service.
            </p>
          </motion.div>

          {/* Balance Due */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-center p-8 bg-white rounded-2xl border-2 border-orange-100 shadow-lg"
          >
            <div className="w-16 h-16 bg-gradient-to-br from-amber-500 to-orange-500 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-md">
              <Calendar className="w-8 h-8 text-white" strokeWidth={2} />
            </div>
            <h3 className="text-2xl font-bold text-neutral-900 mb-3">Balance Due</h3>
            <p className="text-neutral-600 text-sm leading-relaxed">
              Remaining balance is due on delivery or day of service. Easy and flexible.
            </p>
          </motion.div>

          {/* Payment Method */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="text-center p-8 bg-white rounded-2xl border-2 border-orange-100 shadow-lg"
          >
            <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-emerald-500 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-md">
              <CheckCircle className="w-8 h-8 text-white" strokeWidth={2} />
            </div>
            <h3 className="text-2xl font-bold text-neutral-900 mb-3">Payment</h3>
            <p className="text-neutral-600 text-sm leading-relaxed mb-3">
              Accepted via e-transfer to:
            </p>
            <a 
              href="mailto:mimivava26@gmail.com" 
              className="inline-block px-4 py-2 bg-neutral-100 rounded-lg text-sm font-semibold text-neutral-800 hover:bg-neutral-200 transition-colors"
            >
              mimivava26@gmail.com
            </a>
          </motion.div>
        </div>

        {/* Additional Info */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="mt-12 p-6 bg-orange-50 rounded-2xl border border-orange-200"
        >
          <p className="text-sm text-neutral-700 text-center leading-relaxed">
            <strong>💡 Tip:</strong> After getting your estimate, reach out via text, Instagram, or email to finalize your menu and confirm your booking. I'll send you deposit details and we'll lock in your date!
          </p>
        </motion.div>
      </div>
    </section>
  );
}
