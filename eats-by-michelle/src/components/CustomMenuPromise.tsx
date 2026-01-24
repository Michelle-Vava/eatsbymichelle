import { motion } from 'framer-motion';
import { Check } from 'lucide-react';

export default function CustomMenuPromise() {
  const customizations = [
    'Choose your spice level',
    'Foods you want to avoid',
    'Dietary needs & allergies',
    'Portion size preferences',
    'Preferred proteins'
  ];

  return (
    <section className="py-16 px-6 bg-gradient-to-br from-orange-50 to-amber-50 relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 right-20 w-64 h-64 bg-orange-500 rounded-full blur-3xl" />
        <div className="absolute bottom-20 left-20 w-64 h-64 bg-amber-500 rounded-full blur-3xl" />
      </div>

      <div className="max-w-4xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <div className="inline-block mb-4">
            <span className="text-sm font-bold text-orange-600 bg-white px-4 py-1.5 rounded-full shadow-sm">
              100% Customized
            </span>
          </div>

          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-neutral-900">
            Your menu will be customized.
          </h2>
          
          <p className="text-lg text-neutral-600 mb-8 max-w-2xl mx-auto">
            The sample menu shows my style — but <strong>every booking gets a custom menu</strong> based on your exact preferences.
          </p>

          {/* Customization Options */}
          <div className="grid md:grid-cols-2 gap-4 max-w-2xl mx-auto">
            {customizations.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="flex items-center gap-3 bg-white rounded-xl p-4 shadow-sm border border-orange-100"
              >
                <div className="w-8 h-8 bg-gradient-to-br from-orange-500 to-orange-600 rounded-full flex items-center justify-center flex-shrink-0">
                  <Check className="w-5 h-5 text-white" />
                </div>
                <span className="text-sm font-medium text-neutral-800">{item}</span>
              </motion.div>
            ))}
          </div>

          {/* Bottom Note */}
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
            className="text-sm text-neutral-600 mt-8 italic"
          >
            Real flavor. Real spices. Food you'll actually crave eating.
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
}
