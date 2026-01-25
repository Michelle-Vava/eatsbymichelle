import { useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import EstimatorWizard from '../components/sections/EstimatorWizard';
import StickyEstimateBar from '../components/ui/StickyEstimateBar';
import { easings } from '../styles/designTokens';

export default function MealPrep() {
  const { scrollY } = useScroll();
  
  // Track estimate values for sticky bar
  const [estimateData, setEstimateData] = useState({
    total: 0,
    deposit: 0,
    meals: 0,
    variety: 'Mixed Variety',
  });

  // Listen for estimate updates from wizard
  useEffect(() => {
    const handleEstimateUpdate = (event: CustomEvent) => {
      setEstimateData(event.detail);
    };

    window.addEventListener('estimateUpdated' as any, handleEstimateUpdate);
    return () => window.removeEventListener('estimateUpdated' as any, handleEstimateUpdate);
  }, []);

  return (
    <>
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-6 bg-linear-to-br from-orange-50 to-amber-50 overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <motion.div 
            className="absolute top-20 left-10 w-96 h-96 bg-orange-500 rounded-full blur-3xl" 
            style={{ y: useTransform(scrollY, [0, 500], [0, -80]) }}
          />
          <motion.div 
            className="absolute bottom-20 right-10 w-96 h-96 bg-amber-500 rounded-full blur-3xl" 
            style={{ y: useTransform(scrollY, [0, 500], [0, 80]) }}
          />
        </div>

        <div className="max-w-4xl mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: easings.elegant }}
          >
            <motion.span 
              className="inline-block px-4 py-2 bg-orange-100 text-orange-700 rounded-full text-sm font-semibold mb-6"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 0.6, ease: easings.spring }}
            >
              Fresh Meal Prep
            </motion.span>
            <h1 className="text-5xl md:text-6xl font-bold text-neutral-900 mb-6">
              Fresh meal prep for your week
            </h1>
            <p className="text-xl text-neutral-600 max-w-2xl mx-auto mb-8">
              Fully prepped meals delivered fresh. Choose your plan, customize your preferences, and enjoy chef-quality food all week.
            </p>
          </motion.div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-neutral-900 mb-4">How It Works</h2>
            <p className="text-lg text-neutral-600">Simple, straightforward, delicious</p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                step: '01',
                title: 'Build Your Plan',
                desc: 'Choose your plan length, meals per day, and variety level',
                emoji: '📋'
              },
              {
                step: '02',
                title: 'Customize Preferences',
                desc: 'Share your dietary needs, spice level, and favorite proteins',
                emoji: '🍽️'
              },
              {
                step: '03',
                title: 'Get Your Meals',
                desc: 'Fresh, prepped meals delivered and ready to heat + eat',
                emoji: '✨'
              },
            ].map((item, index) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ 
                  delay: index * 0.15, 
                  duration: 0.6, 
                  ease: easings.smooth 
                }}
                whileHover={{ 
                  y: -8, 
                  transition: { duration: 0.3, ease: easings.spring } 
                }}
                className="text-center"
              >
                <motion.div 
                  className="text-6xl mb-4"
                  whileHover={{ 
                    scale: 1.2, 
                    rotate: 10,
                    transition: { duration: 0.3, ease: easings.bounce } 
                  }}
                >{item.emoji}</motion.div>
                <div className="text-sm font-bold text-orange-600 mb-2">STEP {item.step}</div>
                <h3 className="text-xl font-bold text-neutral-900 mb-3">{item.title}</h3>
                <p className="text-neutral-600">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Estimator Wizard */}
      <EstimatorWizard />

      {/* Sample Menu Preview */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold text-neutral-900 mb-4">What You'll Eat</h2>
            <p className="text-lg text-neutral-600">Just examples — your menu is tailored to your likes, dislikes, and allergies</p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              'Creamy chicken thigh pasta',
              'Butter chicken + basmati rice',
              'Teriyaki beef bowl',
              'Jollof rice + chicken thighs',
              'Garlic parmesan wings',
              'Stir-fry noodles + veggies',
            ].map((dish) => (
              <div key={dish} className="p-6 bg-neutral-50 rounded-xl border border-neutral-200">
                <div className="text-lg font-semibold text-neutral-900">{dish}</div>
              </div>
            ))}
          </div>

          <div className="mt-8 text-center">
            <p className="text-sm text-neutral-600">
              <strong>Note:</strong> These are just examples. Every customer gets a menu completely customized to their preferences, likes, dislikes, and allergies.
            </p>
          </div>
        </div>
      </section>

      {/* Pricing Breakdown */}
      <section className="py-20 px-6 bg-neutral-50">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold text-neutral-900 mb-4">Simple Pricing</h2>
            <p className="text-lg text-neutral-600">No hidden fees. Just great food.</p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              { name: 'Repeat Meals', price: '$20/meal', desc: 'Same meals repeated' },
              { name: 'Mixed Variety', price: '$23/meal', desc: 'Balanced mix', badge: 'Most Popular' },
              { name: 'Full Variety', price: '$26/meal', desc: 'Minimal repeats' },
            ].map((tier) => (
              <div
                key={tier.name}
                className="relative p-6 bg-white rounded-2xl border-2 border-neutral-200 text-center"
              >
                {tier.badge && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 bg-orange-500 text-white text-xs font-bold rounded-full">
                    {tier.badge}
                  </div>
                )}
                <h3 className="text-xl font-bold text-neutral-900 mb-2">{tier.name}</h3>
                <div className="text-3xl font-bold text-orange-600 mb-2">{tier.price}</div>
                <p className="text-sm text-neutral-600">{tier.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold text-neutral-900 mb-4">Common Questions</h2>
          </motion.div>

          <div className="space-y-6">
            {[
              {
                q: 'How long do the meals last?',
                a: 'Meals stay fresh for 5-7 days when stored properly in the fridge. You can also freeze some for longer storage.'
              },
              {
                q: 'Can I customize my menu?',
                a: 'Absolutely! After you book, we\'ll discuss your preferences, dietary needs, and favorite flavors to create your custom menu.'
              },
              {
                q: 'What if I have allergies?',
                a: 'Just let me know during booking. I can accommodate most dietary restrictions and allergies.'
              },
              {
                q: 'How does delivery work?',
                a: 'Standard plans include one pickup/drop-off. You can add delivery to your door or split delivery for extra freshness.'
              },
            ].map((faq) => (
              <div key={faq.q} className="p-6 bg-neutral-50 rounded-xl">
                <h3 className="text-lg font-bold text-neutral-900 mb-2">{faq.q}</h3>
                <p className="text-neutral-600">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sticky Estimate Bar */}
      {estimateData.total > 0 && (
        <StickyEstimateBar
          total={estimateData.total}
          deposit={estimateData.deposit}
          meals={estimateData.meals}
          variety={estimateData.variety}
        />
      )}
    </>
  );
}
