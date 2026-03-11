import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';
import { Users, Calendar, Sparkles, Truck, Package, ChevronLeft, ChevronRight, Check } from 'lucide-react';
import Toast from '../ui/Toast';

export default function EstimatorWizard() {
  const [currentStep, setCurrentStep] = useState(1);
  const [people, setPeople] = useState<number>(1);
  const [days, setDays] = useState<number>(7);
  const [mealsPerDay, setMealsPerDay] = useState<number>(1);
  const [variety, setVariety] = useState<'repeat' | 'mixed' | 'full'>('mixed');
  const [delivery, setDelivery] = useState<'single' | 'split'>('single');
  const [addOns, setAddOns] = useState({
    deliveryDropOff: false,
    extraProtein: false,
    spiceLoverPack: false,
    packagingUpgrade: false,
  });
  const [showToast, setShowToast] = useState(false);

  const totalSteps = 6;

  const varietyPrices = {
    repeat: 20,
    mixed: 23,
    full: 26,
  };

  const getTotalMeals = () => days * mealsPerDay;
  
  const getRepeatLevel = () => {
    if (variety === 'repeat') return 'High repeats 🔁🔁🔁';
    if (variety === 'mixed') return 'Balanced repeats 🔁🔁';
    return 'Low repeats 🔁';
  };
  
  const getVarietyDescription = () => {
    
    if (variety === 'repeat') {
      if (mealsPerDay === 1) {
        if (days === 2) return 'Same meal both days. Example: Jollof rice on Day 1 and Day 2.';
        if (days === 7) return 'Same meal every day. Example: Teriyaki bowl Mon-Sun.';
        return 'Same meal repeated throughout your plan for max convenience and savings.';
      } else if (mealsPerDay === 2) {
        if (days === 2) return 'Same lunch and same dinner both days. Example: Day 1 & 2: Pasta for lunch, Jollof for dinner.';
        if (days === 7) return 'Same lunch + same dinner all week. Example: Every day: Chicken pasta for lunch, Jollof rice for dinner.';
        return 'Same 2 meals repeated daily. Lunch stays the same, dinner stays the same.';
      } else {
        if (days === 2) return 'Same 3 meals both days. Example: Both days: Eggs for breakfast, Pasta for lunch, Jollof for dinner.';
        return 'Same 3 meals every day. Example: Eggs for breakfast, Pasta for lunch, Jollof for dinner — all week.';
      }
    } else if (variety === 'mixed') {
      if (days === 2) return 'A mix of meals over 2 days. Example: Day 1: Pasta, Day 2: Jollof. Or if 2 meals/day: Day 1: Pasta + Jollof, Day 2: Teriyaki + Wings.';
      if (days === 7) return 'A balanced mix with some repeats. Example: Pasta on Mon/Thu, Jollof on Tue/Fri, Teriyaki on Wed/Sat, Butter chicken on Sun.';
      return 'A balanced variety with strategic repeats. 3-5 different dishes rotated throughout your plan for variety without breaking the bank.';
    } else {
      if (days === 2) return 'Different meals each day. Example: Day 1: Pasta, Day 2: Jollof. Maximum variety for your short plan.';
      if (days === 7) return 'Maximum variety — different every day. Example: Mon = Pasta, Tue = Jollof, Wed = Teriyaki, Thu = Butter chicken, Fri = Stir-fry, Sat = Wings, Sun = Beef bowl.';
      return 'Maximum variety with minimal repeats. Almost every meal is different — perfect for foodies who love trying new flavors.';
    }
  };

  const calculateTotal = () => {
    const totalMeals = getTotalMeals();
    let total = totalMeals * varietyPrices[variety];

    if (addOns.deliveryDropOff) total += 15;
    if (delivery === 'split') total += 20;
    if (addOns.extraProtein) total += 30;
    if (addOns.spiceLoverPack) total += 10;
    if (addOns.packagingUpgrade) total += 8;

    return total;
  };

  const getDeposit = () => Math.round(calculateTotal() * 0.2);
  const getBalance = () => calculateTotal() - getDeposit();

  const varietyLabels = {
    repeat: 'Repeat Meals (Most Affordable)',
    mixed: 'Mixed Variety (Most Popular)',
    full: 'Full Variety (Premium)',
  };

  // Emit estimate updates for sticky bar
  useEffect(() => {
    const event = new CustomEvent('estimateUpdated', {
      detail: {
        total: calculateTotal(),
        deposit: getDeposit(),
        meals: getTotalMeals(),
        variety: varietyLabels[variety].split(' (')[0],
      },
    });
    window.dispatchEvent(event);
  }, [people, days, mealsPerDay, variety, delivery, addOns]);

  const nextStep = () => {
    if (currentStep < totalSteps) setCurrentStep(currentStep + 1);
  };

  const prevStep = () => {
    if (currentStep > 1) setCurrentStep(currentStep - 1);
  };

  const copyEstimate = () => {
    const estimate = `🍽️ Meal Prep Estimate

📊 Your Plan:
• ${getTotalMeals()} meals (${days} days × ${mealsPerDay} meal${mealsPerDay > 1 ? 's' : ''}/day)
• ${people} ${people === 1 ? 'person' : 'people'}
• ${varietyLabels[variety]}
• ${delivery === 'split' ? 'Split delivery (2x/week)' : 'Single delivery'}

💰 Pricing:
Total: $${calculateTotal()}
Deposit (20%): $${getDeposit()}
Balance: $${getBalance()}

📧 Book at: mimivava26@gmail.com
📱 Text: 902-318-8172
📸 Instagram: @eats.bymichelle`;

    navigator.clipboard.writeText(estimate);
    setShowToast(true);
  };

  return (
    <section id="estimate" className="py-24 px-6 bg-cream relative overflow-hidden" style={{ scrollMarginTop: '80px' }}>
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-10 left-10 w-96 h-96 bg-orange-500 rounded-full blur-3xl" />
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-amber-500 rounded-full blur-3xl" />
      </div>

      <div className="max-w-4xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Build Your Meal Plan</h2>
          <p className="text-lg text-neutral-600 max-w-2xl mx-auto">
            Answer {totalSteps} quick questions to get your custom estimate
          </p>
          <div className="w-16 h-1 bg-gradient-to-r from-orange-600 to-orange-500 rounded mx-auto mt-6" />
        </motion.div>

        {/* Progress Bar */}
        <div className="mb-12">
          <div className="flex justify-between items-center mb-3">
            <span className="text-sm font-semibold text-neutral-600">Step {currentStep} of {totalSteps}</span>
            <span className="text-sm text-neutral-500">{Math.round((currentStep / totalSteps) * 100)}% Complete</span>
          </div>
          <div className="h-2 bg-neutral-200 rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-orange-600 to-orange-500"
              initial={{ width: 0 }}
              animate={{ width: `${(currentStep / totalSteps) * 100}%` }}
              transition={{ duration: 0.3 }}
            />
          </div>
        </div>

        {/* Wizard Steps */}
        <div className="bg-white rounded-3xl shadow-2xl p-6 sm:p-8 md:p-12 border border-neutral-100 min-h-[400px] sm:min-h-[500px] flex flex-col">
          <AnimatePresence mode="wait">
            {/* Step 1: People */}
            {currentStep === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="flex-1 flex flex-col"
              >
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-orange-500 to-red-500 flex items-center justify-center">
                      <Users className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="text-2xl font-bold text-neutral-900">How many people are you feeding?</h3>
                  </div>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-8">
                    {[
                      { value: 1, label: '1 person', emoji: '🧑' },
                      { value: 2, label: '2 people', emoji: '👥' },
                      { value: 4, label: 'Family (3-4)', emoji: '👨‍👩‍👧‍👦' },
                    ].map((option) => (
                      <button
                        key={option.value}
                        onClick={() => setPeople(option.value)}
                        className={`relative py-8 px-6 rounded-2xl border-2 font-medium transition-all group ${
                          people === option.value
                            ? 'border-orange-500 bg-orange-50 shadow-lg'
                            : 'border-neutral-200 hover:border-orange-300 hover:shadow-md'
                        }`}
                      >
                        <div className="text-4xl mb-3">{option.emoji}</div>
                        <div className={`text-lg font-bold ${people === option.value ? 'text-orange-700' : 'text-neutral-700'}`}>
                          {option.label}
                        </div>
                        {people === option.value && (
                          <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            className="absolute top-3 right-3 w-6 h-6 bg-orange-500 rounded-full flex items-center justify-center"
                          >
                            <Check className="w-4 h-4 text-white" strokeWidth={3} />
                          </motion.div>
                        )}
                      </button>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}

            {/* Step 2: Plan Length */}
            {currentStep === 2 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="flex-1 flex flex-col"
              >
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center">
                      <Calendar className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="text-2xl font-bold text-neutral-900">How long should your plan last?</h3>
                  </div>
                  
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
                    {[
                      { value: 2, label: '2 days', tag: 'Quick Start', emoji: '📋' },
                      { value: 7, label: '7 days', tag: '1 week', emoji: '📅' },
                      { value: 14, label: '14 days', tag: '2 weeks - Most Common', emoji: '📆', popular: true },
                      { value: 28, label: '28 days', tag: '4 weeks - Best Value', emoji: '🗓️' },
                    ].map((option) => (
                      <button
                        key={option.value}
                        onClick={() => setDays(option.value)}
                        className={`relative py-8 px-6 rounded-2xl border-2 font-medium transition-all ${
                          days === option.value
                            ? 'border-orange-500 bg-orange-50 shadow-lg'
                            : 'border-neutral-200 hover:border-orange-300 hover:shadow-md'
                        }`}
                      >
                        {option.popular && (
                          <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 bg-gradient-to-r from-orange-500 to-red-500 text-white text-xs font-bold rounded-full shadow-md">
                            Most Popular
                          </div>
                        )}
                        <div className="text-4xl mb-3">{option.emoji}</div>
                        <div className={`text-xl font-bold mb-1 ${days === option.value ? 'text-orange-700' : 'text-neutral-900'}`}>
                          {option.label}
                        </div>
                        <div className="text-xs text-neutral-500">{option.tag}</div>
                        {days === option.value && (
                          <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            className="absolute top-3 right-3 w-6 h-6 bg-orange-500 rounded-full flex items-center justify-center"
                          >
                            <Check className="w-4 h-4 text-white" strokeWidth={3} />
                          </motion.div>
                        )}
                      </button>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}

            {/* Step 3: Meals Per Day */}
            {currentStep === 3 && (
              <motion.div
                key="step3"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="flex-1 flex flex-col"
              >
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
                      <Sparkles className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="text-2xl font-bold text-neutral-900">How many meals per day?</h3>
                  </div>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-8">
                    {[
                      { value: 1, label: '1 meal/day', desc: 'Dinner only', emoji: '🍽️' },
                      { value: 2, label: '2 meals/day', desc: 'Lunch + Dinner', emoji: '🍱🍽️' },
                      { value: 3, label: '3 meals/day', desc: 'All meals', emoji: '🥐🍱🍽️' },
                    ].map((option) => (
                      <button
                        key={option.value}
                        onClick={() => setMealsPerDay(option.value)}
                        className={`relative py-8 px-6 rounded-2xl border-2 font-medium transition-all ${
                          mealsPerDay === option.value
                            ? 'border-orange-500 bg-orange-50 shadow-lg'
                            : 'border-neutral-200 hover:border-orange-300 hover:shadow-md'
                        }`}
                      >
                        <div className="text-3xl mb-3">{option.emoji}</div>
                        <div className={`text-lg font-bold mb-1 ${mealsPerDay === option.value ? 'text-orange-700' : 'text-neutral-900'}`}>
                          {option.label}
                        </div>
                        <div className="text-xs text-neutral-500">{option.desc}</div>
                        {mealsPerDay === option.value && (
                          <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            className="absolute top-3 right-3 w-6 h-6 bg-orange-500 rounded-full flex items-center justify-center"
                          >
                            <Check className="w-4 h-4 text-white" strokeWidth={3} />
                          </motion.div>
                        )}
                      </button>
                    ))}
                  </div>
                  
                  <div className="mt-6 p-4 bg-blue-50 rounded-xl border border-blue-100">
                    <p className="text-sm text-blue-800">
                      <strong>Total meals:</strong> {getTotalMeals()} meals ({days} days × {mealsPerDay} meal{mealsPerDay > 1 ? 's' : ''}/day)
                    </p>
                  </div>
                </div>
              </motion.div>
            )}

            {/* Step 4: Variety Tier */}
            {currentStep === 4 && (
              <motion.div
                key="step4"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="flex-1 flex flex-col"
              >
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-amber-500 to-orange-500 flex items-center justify-center">
                      <Sparkles className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="text-2xl font-bold text-neutral-900">How much variety do you want?</h3>
                  </div>
                  
                  <div className="space-y-4 mt-8">
                    {[
                      { value: 'repeat' as const, label: 'Repeat Meals', price: '$20/meal', desc: 'Same meals repeated for max convenience + savings', icon: '💰', color: 'green' },
                      { value: 'mixed' as const, label: 'Mixed Variety', price: '$23/meal', desc: 'A balanced mix of repeats + new dishes', icon: '⭐', color: 'orange', popular: true },
                      { value: 'full' as const, label: 'Full Variety', price: '$26/meal', desc: 'Most variety — minimal repeats', icon: '✨', color: 'amber' },
                    ].map((option) => (
                      <button
                        key={option.value}
                        onClick={() => setVariety(option.value)}
                        className={`relative w-full p-6 rounded-2xl border-2 transition-all text-left ${
                          variety === option.value
                            ? 'border-orange-500 bg-orange-50 shadow-lg'
                            : 'border-neutral-200 hover:border-orange-300 hover:shadow-md'
                        }`}
                      >
                        <div className="flex items-start justify-between">
                          <div className="flex items-start gap-4">
                            <div className="text-4xl">{option.icon}</div>
                            <div className="flex-1 min-w-0">
                              <div className="flex flex-wrap items-center gap-2 mb-1">
                                <h4 className={`text-xl font-bold ${variety === option.value ? 'text-orange-700' : 'text-neutral-900'}`}>
                                  {option.label}
                                </h4>
                                {option.popular && (
                                  <span className="px-2 py-0.5 bg-linear-to-r from-orange-500 to-red-500 text-white text-xs font-bold rounded-full whitespace-nowrap">
                                    Popular
                                  </span>
                                )}
                              </div>
                              <p className="text-sm text-neutral-600 mb-2">{option.desc}</p>
                              <p className="text-2xl font-bold text-neutral-900 mb-2">{option.price}</p>
                              {variety === option.value && (
                                <p className="text-xs text-neutral-500">
                                  <strong>Repeat Level:</strong> {getRepeatLevel()}
                                </p>
                              )}
                            </div>
                          </div>
                          {variety === option.value && (
                            <motion.div
                              initial={{ scale: 0 }}
                              animate={{ scale: 1 }}
                              className="w-6 h-6 bg-orange-500 rounded-full flex items-center justify-center flex-shrink-0"
                            >
                              <Check className="w-4 h-4 text-white" strokeWidth={3} />
                            </motion.div>
                          )}
                        </div>
                      </button>
                    ))}
                  </div>

                  <div className="mt-6 p-4 bg-orange-50 rounded-xl border border-orange-200">
                    <p className="text-sm text-orange-900 leading-relaxed">
                      <strong>What you'll actually eat:</strong> {getVarietyDescription()}
                    </p>
                  </div>
                </div>
              </motion.div>
            )}

            {/* Step 5: Delivery */}
            {currentStep === 5 && (
              <motion.div
                key="step5"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="flex-1 flex flex-col"
              >
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center">
                      <Truck className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="text-2xl font-bold text-neutral-900">Choose your delivery plan</h3>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-8">
                    <button
                      onClick={() => setDelivery('single')}
                      className={`relative p-8 rounded-2xl border-2 transition-all text-left ${
                        delivery === 'single'
                          ? 'border-orange-500 bg-orange-50 shadow-lg'
                          : 'border-neutral-200 hover:border-orange-300 hover:shadow-md'
                      }`}
                    >
                      <div className="text-4xl mb-4">📦</div>
                      <h4 className={`text-xl font-bold mb-2 ${delivery === 'single' ? 'text-orange-700' : 'text-neutral-900'}`}>
                        One Drop-Off
                      </h4>
                      <p className="text-sm text-neutral-600 mb-3">All meals delivered at the start</p>
                      <p className="text-lg font-bold text-green-600">Included</p>
                      {delivery === 'single' && (
                        <motion.div
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          className="absolute top-4 right-4 w-6 h-6 bg-orange-500 rounded-full flex items-center justify-center"
                        >
                          <Check className="w-4 h-4 text-white" strokeWidth={3} />
                        </motion.div>
                      )}
                    </button>

                    <button
                      onClick={() => setDelivery('split')}
                      className={`relative p-8 rounded-2xl border-2 transition-all text-left ${
                        delivery === 'split'
                          ? 'border-orange-500 bg-orange-50 shadow-lg'
                          : 'border-neutral-200 hover:border-orange-300 hover:shadow-md'
                      }`}
                    >
                      <div className="text-4xl mb-4">📦📦</div>
                      <h4 className={`text-xl font-bold mb-2 ${delivery === 'split' ? 'text-orange-700' : 'text-neutral-900'}`}>
                        Freshness Plan
                      </h4>
                      <p className="text-sm text-neutral-600 mb-3">Split delivery for maximum freshness</p>
                      <p className="text-lg font-bold text-neutral-900">+$20</p>
                      {delivery === 'split' && (
                        <motion.div
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          className="absolute top-4 right-4 w-6 h-6 bg-orange-500 rounded-full flex items-center justify-center"
                        >
                          <Check className="w-4 h-4 text-white" strokeWidth={3} />
                        </motion.div>
                      )}
                    </button>
                  </div>
                </div>
              </motion.div>
            )}

            {/* Step 6: Add-Ons */}
            {currentStep === 6 && (
              <motion.div
                key="step6"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="flex-1 flex flex-col"
              >
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-pink-500 to-rose-500 flex items-center justify-center">
                      <Package className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="text-2xl font-bold text-neutral-900">Add premium extras?</h3>
                  </div>
                  
                  <div className="space-y-3 mt-8">
                    {[
                      { key: 'deliveryDropOff' as const, label: 'Delivery Drop-Off', price: '+$15', desc: 'Right to your door', icon: '🚚' },
                      { key: 'extraProtein' as const, label: 'Extra Protein', price: '+$30', desc: 'Boost protein across all meals', icon: '💪' },
                    ].map((addon) => (
                      <label
                        key={addon.key}
                        className={`flex flex-col sm:flex-row items-start sm:items-center justify-between p-4 sm:p-5 rounded-xl border-2 cursor-pointer transition-all ${
                          addOns[addon.key]
                            ? 'border-orange-500 bg-orange-50 shadow-md'
                            : 'border-neutral-200 hover:border-orange-300 hover:shadow-sm'
                        }`}
                      >
                        <div className="flex items-center gap-4 flex-1 w-full sm:w-auto">
                          <div className="text-3xl">{addon.icon}</div>
                          <div className="flex-1">
                            <div className={`font-bold text-sm sm:text-base ${addOns[addon.key] ? 'text-orange-700' : 'text-neutral-900'}`}>
                              {addon.label}
                            </div>
                            <div className="text-xs sm:text-sm text-neutral-500">{addon.desc}</div>
                          </div>
                        </div>
                        <div className="flex items-center gap-4 mt-3 sm:mt-0 ml-auto">
                          <span className="text-lg font-bold text-neutral-900">{addon.price}</span>
                          <input
                            type="checkbox"
                            checked={addOns[addon.key]}
                            onChange={(e) => setAddOns({ ...addOns, [addon.key]: e.target.checked })}
                            className="w-6 h-6 accent-orange-500 cursor-pointer"
                          />
                        </div>
                      </label>
                    ))}
                  </div>

                  {/* Summary */}
                  <div className="mt-8 p-6 bg-gradient-to-br from-orange-50 to-amber-50 rounded-2xl border-2 border-orange-200">
                    <h4 className="font-bold text-neutral-900 mb-4">Your Estimate</h4>
                    <div className="space-y-2 mb-4">
                      <div className="flex justify-between text-sm">
                        <span className="text-neutral-600">{getTotalMeals()} meals × ${varietyPrices[variety]}</span>
                        <span className="font-semibold">${getTotalMeals() * varietyPrices[variety]}</span>
                      </div>
                      {delivery === 'split' && (
                        <div className="flex justify-between text-sm">
                          <span className="text-neutral-600">Split delivery</span>
                          <span className="font-semibold">+$20</span>
                        </div>
                      )}
                      {Object.entries(addOns).map(([key, enabled]) => {
                        if (!enabled) return null;
                        const prices: Record<string, number> = {
                          deliveryDropOff: 15,
                          extraProtein: 30,
                          spiceLoverPack: 10,
                          packagingUpgrade: 8,
                        };
                        const labels: Record<string, string> = {
                          deliveryDropOff: 'Delivery',
                          extraProtein: 'Extra protein',
                          spiceLoverPack: 'Spice pack',
                          packagingUpgrade: 'Premium packaging',
                        };
                        return (
                          <div key={key} className="flex justify-between text-sm">
                            <span className="text-neutral-600">{labels[key]}</span>
                            <span className="font-semibold">+${prices[key]}</span>
                          </div>
                        );
                      })}
                    </div>
                    <div className="pt-4 border-t border-orange-300 flex justify-between items-baseline">
                      <span className="text-lg font-bold text-neutral-900">Total</span>
                      <span className="text-4xl font-bold text-orange-600">${calculateTotal()}</span>
                    </div>
                    <div className="mt-3 flex justify-between text-sm">
                      <span className="text-neutral-600">Deposit (20%)</span>
                      <span className="font-semibold text-neutral-900">${getDeposit()}</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Navigation Buttons */}
          <div className="flex items-center justify-between gap-4 mt-8 pt-6 border-t border-neutral-200">
            <button
              onClick={prevStep}
              disabled={currentStep === 1}
              className={`flex items-center gap-2 px-6 py-3 rounded-full border-2 font-semibold transition-all ${
                currentStep === 1
                  ? 'border-neutral-200 text-neutral-400 cursor-not-allowed'
                  : 'border-orange-500 text-orange-600 hover:bg-orange-50'
              }`}
            >
              <ChevronLeft className="w-5 h-5" />
              Back
            </button>

            {currentStep < totalSteps ? (
              <button
                onClick={nextStep}
                className="flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-orange-600 to-orange-500 text-white font-bold rounded-full hover:from-orange-700 hover:to-orange-600 transition-all shadow-lg"
              >
                Next Step
                <ChevronRight className="w-5 h-5" />
              </button>
            ) : (
              <button
                onClick={copyEstimate}
                className="flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-green-600 to-emerald-500 text-white font-bold rounded-full hover:from-green-700 hover:to-emerald-600 transition-all shadow-lg"
              >
                <Check className="w-5 h-5" />
                Copy Estimate
              </button>
            )}
          </div>
        </div>
      </div>

      <Toast 
        message="Estimate copied to clipboard!"
        isVisible={showToast}
        onClose={() => setShowToast(false)}
        type="success"
      />
    </section>
  );
}
