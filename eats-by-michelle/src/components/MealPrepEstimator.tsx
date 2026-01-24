import { motion } from 'framer-motion';
import { useState } from 'react';
import { Users, Calendar, Sparkles, Truck, Package, Copy, MessageCircle, Mail, Instagram } from 'lucide-react';

export default function MealPrepEstimator() {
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

  const varietyPrices = {
    repeat: 20,
    mixed: 23,
    full: 26,
  };

  const getVarietyDescription = () => {
    const totalMeals = getTotalMeals();
    
    if (variety === 'repeat') {
      if (totalMeals <= 7) {
        return '1-2 different dishes repeated throughout the week. Example: Chicken pasta Mon-Thu, Jollof rice Fri-Sun.';
      } else if (totalMeals <= 14) {
        return '2-3 different dishes repeated across both weeks. Most affordable option.';
      } else {
        return '3-4 different dishes repeated throughout the month. Great for favorites.';
      }
    } else if (variety === 'mixed') {
      if (totalMeals <= 7) {
        return '3-4 different dishes. Example: Pasta, Jollof, Teriyaki bowl, Butter chicken.';
      } else if (totalMeals <= 14) {
        return '5-6 different dishes rotated across 2 weeks. Most popular choice.';
      } else {
        return '8-10 different dishes rotated throughout the month. Good variety.';
      }
    } else {
      if (totalMeals <= 7) {
        return 'Every meal can be different (up to 7 unique dishes). Premium variety.';
      } else if (totalMeals <= 14) {
        return 'Up to 14 unique dishes across 2 weeks. Maximum variety.';
      } else {
        return 'Up to 28 unique dishes. Every meal different if you want!';
      }
    }
  };

  const getTotalMeals = () => days * mealsPerDay;
  
  const calculateTotal = () => {
    const totalMeals = getTotalMeals();
    let mealPrice = varietyPrices[variety];
    let total = totalMeals * mealPrice;

    // Add-ons (per plan)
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

  const copyEstimate = () => {
    const totalMeals = getTotalMeals();
    const message = `Hi Michelle! I'd like to book Eats by Michelle.

Service: Meal Prep Program
Total meals: ${totalMeals} (${days} days × ${mealsPerDay} meal${mealsPerDay > 1 ? 's' : ''}/day)
For: ${people} ${people === 1 ? 'person' : 'people'}
Variety tier: ${varietyLabels[variety]} ($${varietyPrices[variety]}/meal)
Delivery: ${delivery === 'single' ? '1 pickup/drop-off (included)' : 'Split plan (2 pickups for freshness) +$20'}
Add-ons: ${Object.entries(addOns).filter(([_, v]) => v).map(([k]) => k.replace(/([A-Z])/g, ' $1').trim()).join(', ') || 'None'}

Total: $${calculateTotal()}
Deposit (20%): $${getDeposit()}
Balance due on delivery: $${getBalance()}

Preferences:
• Spice level: 
• Allergies: 
• Foods to avoid: 
• Preferred proteins: 

Preferred start date: 
Thank you!`;

    navigator.clipboard.writeText(message);
    alert('Estimate copied! Send it to me via text, IG, or email.');
  };

  return (
    <section id="estimate" className="py-24 px-6 bg-cream relative overflow-hidden scroll-mt-20">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-10 left-10 w-96 h-96 bg-orange-500 rounded-full blur-3xl" />
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-amber-500 rounded-full blur-3xl" />
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Build Your Meal Plan Estimate</h2>
          <p className="text-lg text-neutral-600 max-w-2xl mx-auto">
            Choose your preferences and get an instant estimate. Once you book, we'll finalize a custom menu together.
          </p>
          <div className="w-16 h-1 bg-linear-to-r from-orange-600 to-orange-500 rounded mx-auto mt-6" />
        </motion.div>

        {/* 2-Column Layout */}
        <div className="grid lg:grid-cols-2 gap-8">
          {/* LEFT COLUMN - Selections */}
          <div className="bg-white rounded-3xl shadow-xl p-8 md:p-12 border border-neutral-100">
            {/* Step 1: People Count */}
            <div className="mb-8">
            <label className="flex items-center gap-2 text-sm font-bold text-neutral-900 mb-4">
              <Users className="w-5 h-5 text-orange-500" />
              People Count
            </label>
            <div className="grid grid-cols-3 gap-3">
              {[
                { value: 1, label: '1 person' },
                { value: 2, label: '2 people' },
                { value: 4, label: 'Family (3-4)' },
              ].map((option) => (
                <button
                  key={option.value}
                  onClick={() => setPeople(option.value)}
                  className={`py-3 px-4 rounded-xl border-2 font-medium transition-all ${
                    people === option.value
                      ? 'border-orange-500 bg-orange-50 text-orange-700'
                      : 'border-neutral-200 hover:border-orange-300 text-neutral-700'
                  }`}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </div>

          {/* Step 2: Plan Length (Days) */}
          <div className="mb-8">
            <label className="flex items-center gap-2 text-sm font-bold text-neutral-900 mb-4">
              <Calendar className="w-5 h-5 text-orange-500" />
              Plan Length
            </label>
            <div className="grid grid-cols-3 gap-3">
              {[
                { value: 7, label: '7 days', tag: '1 week' },
                { value: 14, label: '14 days', tag: '2 weeks - Most Common' },
                { value: 28, label: '28 days', tag: '4 weeks' },
              ].map((option) => (
                <button
                  key={option.value}
                  onClick={() => setDays(option.value)}
                  className={`relative py-3 px-4 rounded-xl border-2 font-medium transition-all ${
                    days === option.value
                      ? 'border-orange-500 bg-orange-50 text-orange-700'
                      : 'border-neutral-200 hover:border-orange-300 text-neutral-700'
                  }`}
                >
                  <div className="font-bold">{option.label}</div>
                  <div className="text-xs opacity-70 mt-1">{option.tag}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Step 3: Meals Per Day */}
          <div className="mb-8">
            <label className="flex items-center gap-2 text-sm font-bold text-neutral-900 mb-4">
              <Sparkles className="w-5 h-5 text-orange-500" />
              Meals Per Day
            </label>
            <div className="grid grid-cols-3 gap-3">
              {[1, 2, 3].map((count) => (
                <button
                  key={count}
                  onClick={() => setMealsPerDay(count)}
                  className={`py-3 px-4 rounded-xl border-2 font-medium transition-all ${
                    mealsPerDay === count
                      ? 'border-orange-500 bg-orange-50 text-orange-700'
                      : 'border-neutral-200 hover:border-orange-300 text-neutral-700'
                  }`}
                >
                  {count} meal{count > 1 ? 's' : ''}/day
                </button>
              ))}
            </div>
          </div>

          {/* Step 4: Variety Tier - Premium Slider */}
          <div className="mb-8">
            <label className="flex items-center gap-2 text-sm font-bold text-neutral-900 mb-4">
              <Sparkles className="w-5 h-5 text-orange-500" />
              Variety Tier
            </label>
            
            {/* Slider Container */}
            <div className="bg-neutral-50 rounded-2xl p-6 border border-neutral-200">
              {/* Labels */}
              <div className="flex justify-between items-center mb-4">
                <div className="text-left">
                  <div className="text-xs text-neutral-500 uppercase tracking-wide">Repeat Meals</div>
                  <div className="text-sm font-bold text-neutral-700">Most Affordable</div>
                </div>
                <div className="text-center">
                  <div className="text-xs text-neutral-500 uppercase tracking-wide">Mixed Variety</div>
                  <div className="text-sm font-bold text-orange-600">Most Popular</div>
                </div>
                <div className="text-right">
                  <div className="text-xs text-neutral-500 uppercase tracking-wide">Full Variety</div>
                  <div className="text-sm font-bold text-neutral-700">Premium</div>
                </div>
              </div>

              {/* Slider */}
              <input
                type="range"
                min="0"
                max="2"
                step="1"
                value={variety === 'repeat' ? 0 : variety === 'mixed' ? 1 : 2}
                onChange={(e) => {
                  const val = parseInt(e.target.value);
                  setVariety(val === 0 ? 'repeat' : val === 1 ? 'mixed' : 'full');
                }}
                aria-label="Variety tier selector"
                className="w-full h-2 bg-linear-to-r from-green-400 via-orange-400 to-amber-500 rounded-full appearance-none cursor-pointer slider"
              />

              {/* Price Display */}
              <motion.div
                key={varietyPrices[variety]}
                initial={{ scale: 1.2, color: '#f97316' }}
                animate={{ scale: 1, color: '#171717' }}
                transition={{ duration: 0.3 }}
                className="text-center mt-6"
              >
                <div className="text-3xl font-bold text-neutral-900">
                  ${varietyPrices[variety]}
                  <span className="text-lg text-neutral-500">/meal</span>
                </div>
                <div className="text-sm font-semibold text-neutral-700 mt-2">
                  {varietyLabels[variety]}
                </div>
                <div className="text-xs text-neutral-600 mt-3 leading-relaxed max-w-md mx-auto bg-white/50 p-3 rounded-lg">
                  {getVarietyDescription()}
                </div>
              </motion.div>
            </div>

            {/* Note about variety */}
            <div className="mt-4 p-4 bg-orange-50 rounded-xl border border-orange-100">
              <p className="text-xs text-neutral-600 leading-relaxed">
                <strong>Note:</strong> Meals can repeat based on your preference — some clients prefer repeats for convenience and budget savings, others prefer full variety for more excitement.
              </p>
            </div>
          </div>

          {/* Step 5: Pickup/Delivery */}
          <div className="mb-8">
            <label className="flex items-center gap-2 text-sm font-bold text-neutral-900 mb-4">
              <Truck className="w-5 h-5 text-orange-500" />
              Delivery Plan
            </label>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <button
                onClick={() => setDelivery('single')}
                className={`py-3 px-4 rounded-xl border-2 font-medium transition-all ${
                  delivery === 'single'
                    ? 'border-orange-500 bg-orange-50 text-orange-700'
                    : 'border-neutral-200 hover:border-orange-300 text-neutral-700'
                }`}
              >
                <div className="font-bold">One drop-off</div>
                <div className="text-xs opacity-70 mt-1">All meals at start (included)</div>
              </button>
              <button
                onClick={() => setDelivery('split')}
                className={`py-3 px-4 rounded-xl border-2 font-medium transition-all ${
                  delivery === 'split'
                    ? 'border-orange-500 bg-orange-50 text-orange-700'
                    : 'border-neutral-200 hover:border-orange-300 text-neutral-700'
                }`}
              >
                <div className="font-bold">Freshness Plan</div>
                <div className="text-xs opacity-70 mt-1">Split delivery for freshness +$20</div>
              </button>
            </div>
          </div>

          {/* Step 6: Add-Ons */}
          <div className="mb-8">
            <label className="flex items-center gap-2 text-sm font-bold text-neutral-900 mb-4">
              <Package className="w-5 h-5 text-orange-500" />
              Premium Add-Ons
            </label>
            <div className="space-y-2">
              {[
                { key: 'deliveryDropOff' as const, label: 'Delivery drop-off', price: '+$15', desc: 'Right to your door' },
                { key: 'extraProtein' as const, label: 'Extra protein', price: '+$30', desc: 'Boost protein across all meals' },
                { key: 'spiceLoverPack' as const, label: 'Spice lover pack', price: '+$10', desc: 'Hot sauce + extras' },
                { key: 'packagingUpgrade' as const, label: 'Premium packaging', price: '+$8', desc: 'Microwave-safe + labels' },
              ].map((addon) => (
                <label
                  key={addon.key}
                  className="flex items-center justify-between p-4 rounded-xl border-2 border-neutral-200 hover:border-orange-300 cursor-pointer transition-all"
                >
                  <div className="flex items-center gap-3">
                    <input
                      type="checkbox"
                      checked={addOns[addon.key]}
                      onChange={(e) => setAddOns({ ...addOns, [addon.key]: e.target.checked })}
                      className="w-5 h-5 accent-orange-500"
                    />
                    <div>
                      <div className="text-sm font-medium text-neutral-700">{addon.label}</div>
                      <div className="text-xs text-neutral-500">{addon.desc}</div>
                    </div>
                  </div>
                  <span className="text-sm font-bold text-neutral-900">{addon.price}</span>
                </label>
              ))}
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-8">
            <button
              onClick={copyEstimate}
              className="flex items-center justify-center gap-2 py-4 bg-white border-2 border-orange-500 text-orange-600 font-bold rounded-full hover:bg-orange-50 transition-all"
            >
              <Copy className="w-5 h-5" />
              Copy Estimate
            </button>
            <button
              onClick={copyEstimate}
              className="flex items-center justify-center gap-2 py-4 bg-linear-to-r from-orange-600 to-orange-500 text-white font-bold rounded-full hover:from-orange-700 hover:to-orange-600 transition-all shadow-lg hover:shadow-xl"
            >
              Book Now
            </button>
          </div>

          {/* Contact Options */}
          <div className="mt-6 pt-6 border-t border-neutral-200">
            <div className="text-sm text-neutral-600 text-center mb-3">Send your estimate to:</div>
            <div className="flex justify-center gap-4 flex-wrap">
              <a
                href="sms:9023188172"
                className="flex items-center gap-2 text-sm text-neutral-700 hover:text-orange-600 transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                Text Me
              </a>
              <a
                href="https://instagram.com/eats.bymichelle"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm text-neutral-700 hover:text-orange-600 transition-colors"
              >
                <Instagram className="w-4 h-4" />
                DM on Instagram
              </a>
              <a
                href="mailto:mimivava26@gmail.com"
                className="flex items-center gap-2 text-sm text-neutral-700 hover:text-orange-600 transition-colors"
              >
                <Mail className="w-4 h-4" />
                Email Me
              </a>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN - Sticky Summary */}
        <div className="lg:sticky lg:top-24 lg:self-start">
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-linear-to-br from-orange-50 to-amber-50 rounded-2xl p-8 border-2 border-orange-200 shadow-xl"
          >
            <div className="text-sm font-bold text-neutral-600 mb-4">YOUR PLAN</div>
            
            {/* Animated Total */}
            <div className="mb-6">
              <div className="text-sm text-neutral-600 mb-2">Estimated Total</div>
              <motion.div
                key={calculateTotal()}
                initial={{ scale: 1.1, color: '#ea580c' }}
                animate={{ scale: 1, color: '#0a0a0a' }}
                className="text-5xl font-bold text-neutral-900"
              >
                ${calculateTotal()}
              </motion.div>
            </div>

            {/* Breakdown */}
            <div className="space-y-3 mb-6 pb-6 border-b border-orange-200">
              <div className="flex justify-between text-sm">
                <span className="text-neutral-600">Total Meals</span>
                <span className="font-semibold text-neutral-900">{getTotalMeals()} meals</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-neutral-600">People</span>
                <span className="font-semibold text-neutral-900">{people}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-neutral-600">Plan Length</span>
                <span className="font-semibold text-neutral-900">{days} days</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-neutral-600">Meals per Day</span>
                <span className="font-semibold text-neutral-900">{mealsPerDay}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-neutral-600">Variety</span>
                <span className="font-semibold text-neutral-900">{varietyLabels[variety].split(' (')[0]}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-neutral-600">Price per meal</span>
                <span className="font-semibold text-neutral-900">${varietyPrices[variety]}</span>
              </div>
            </div>

            {/* Calculation breakdown */}
            <div className="mb-6 p-4 bg-white/50 rounded-xl">
              <div className="text-xs text-neutral-500 mb-2">Calculation:</div>
              <div className="text-xs text-neutral-700 font-medium space-y-1">
                <div>{getTotalMeals()} meals × ${varietyPrices[variety]} = ${getTotalMeals() * varietyPrices[variety]}</div>
                {delivery === 'split' && (
                  <div>Split delivery: +$20</div>
                )}
                {addOns.deliveryDropOff && (
                  <div>Delivery drop-off: +$15</div>
                )}
                {addOns.extraProtein && (
                  <div>Extra protein: +$30</div>
                )}
                {addOns.spiceLoverPack && (
                  <div>Spice lover pack: +$10</div>
                )}
                {addOns.packagingUpgrade && (
                  <div>Premium packaging: +$8</div>
                )}
              </div>
            </div>

            {/* Deposit Estimate */}
            <div className="bg-white rounded-xl p-4 mb-6">
              <div className="flex justify-between items-center">
                <div>
                  <div className="text-xs text-neutral-500">Deposit (20%)</div>
                  <div className="text-2xl font-bold text-neutral-900">${getDeposit()}</div>
                </div>
                <div className="text-right">
                  <div className="text-xs text-neutral-500">Balance</div>
                  <div className="text-2xl font-bold text-neutral-900">${getBalance()}</div>
                </div>
              </div>
            </div>

            {/* Quick Summary */}
            <div className="text-xs text-neutral-600 leading-relaxed">
              <strong>Includes:</strong> {getTotalMeals()} meals for {people} {people === 1 ? 'person' : 'people'}, {varietyLabels[variety].toLowerCase()}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
    </section>
  );
}
