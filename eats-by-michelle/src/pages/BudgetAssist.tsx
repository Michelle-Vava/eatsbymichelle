import { motion, useScroll, useTransform } from 'framer-motion';
import { ShoppingBag, ClipboardList, Truck, BookOpen, DollarSign, Heart } from 'lucide-react';
import { easings } from '../styles/designTokens';

export default function BudgetAssist() {
  const { scrollY } = useScroll();
  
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
              Budget Assist Service
            </motion.span>
            <h1 className="text-5xl md:text-6xl font-bold text-neutral-900 mb-6">
              You Cook, I Guide
            </h1>
            <p className="text-xl text-neutral-600 max-w-2xl mx-auto mb-8">
              For people who enjoy cooking but need help with meal planning, budget tracking, and recipes. Get custom grocery lists and meal plans designed for your budget — you shop and cook with my expert guidance.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.a 
                href="#booking"
                className="px-8 py-4 bg-linear-to-r from-orange-600 to-orange-500 text-white font-bold rounded-full shadow-lg hover:shadow-xl transition-all relative overflow-hidden"
                whileHover={{ scale: 1.02, y: -4, transition: { duration: 0.3, ease: easings.spring } }}
                whileTap={{ scale: 0.98 }}
              >
                <motion.span 
                  className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent"
                  initial={{ x: '-100%' }}
                  whileHover={{ x: '100%' }}
                  transition={{ duration: 0.6, ease: easings.smooth }}
                />
                <span className="relative z-10">Get Started</span>
              </motion.a>
              <motion.a
                href="#pricing"
                className="px-8 py-4 bg-white border-2 border-orange-500 text-orange-600 font-bold rounded-full hover:bg-orange-50 transition-all"
                whileHover={{ scale: 1.02, y: -4, transition: { duration: 0.3, ease: easings.spring } }}
                whileTap={{ scale: 0.98 }}
              >
                See Pricing
              </motion.a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* The Story - Why Budget Assist */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold text-neutral-900 mb-6">Why Budget Assist?</h2>
            <p className="text-lg text-neutral-600 leading-relaxed">
              You enjoy cooking but want professional guidance to maximize your grocery budget. Get expertly crafted meal plans, detailed shopping lists, and recipes that help you cook delicious meals at home while staying within budget.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8 mt-12">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="flex items-start gap-4"
            >
              <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center flex-shrink-0">
                <DollarSign className="w-6 h-6 text-orange-600" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-neutral-900 mb-2">Budget Control</h3>
                <p className="text-neutral-600">You set the budget, I create meal plans that fit. Track exactly what you spend with detailed grocery lists and cost breakdowns.</p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="flex items-start gap-4"
            >
              <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center flex-shrink-0">
                <Heart className="w-6 h-6 text-orange-600" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-neutral-900 mb-2">Save Time</h3>
                <p className="text-neutral-600">Skip the meal planning stress. Get organized shopping lists and weekly meal plans delivered digitally so you can shop efficiently and cook with confidence.</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 px-6 bg-neutral-50">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-neutral-900 mb-4">How It Works</h2>
            <p className="text-lg text-neutral-600">Simple meal planning guidance for better home cooking</p>
          </motion.div>

          <div className="grid md:grid-cols-4 gap-8">
            {[
              {
                step: '01',
                icon: ClipboardList,
                title: 'Share Your Needs',
                desc: 'Tell me your budget, dietary preferences, and what you want to cook this week'
              },
              {
                step: '02',
                icon: BookOpen,
                title: 'Get Your Custom Plan',
                desc: 'Receive detailed meal plans, recipes, and organized grocery lists for the week'
              },
              {
                step: '03',
                icon: ShoppingBag,
                title: 'Shop With Confidence',
                desc: 'Use your organized list to shop efficiently, knowing exactly what to buy'
              },
              {
                step: '04',
                icon: Truck,
                title: 'Cook At Home',
                desc: 'Follow simple recipes and cook delicious meals with your ingredients'
              },
            ].map((item) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="w-16 h-16 bg-orange-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <item.icon className="w-8 h-8 text-orange-600" />
                </div>
                <div className="text-sm font-bold text-orange-600 mb-2">STEP {item.step}</div>
                <h3 className="text-xl font-bold text-neutral-900 mb-3">{item.title}</h3>
                <p className="text-neutral-600">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* What You Get */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-neutral-900 mb-4">What You Get</h2>
            <p className="text-lg text-neutral-600">Everything you need to cook with confidence</p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-6">
            {[
              { title: 'Custom Grocery Lists', desc: 'Organized by category, tailored to your budget with exact quantities', emoji: '📝' },
              { title: 'Budget Breakdown', desc: 'Estimated costs for each ingredient so you stay on track', emoji: '💰' },
              { title: 'Weekly Meal Plans', desc: 'Complete 5-7 day meal plans that use ingredients efficiently', emoji: '📅' },
              { title: 'Simple Recipes', desc: 'Easy-to-follow recipes with cook times and step-by-step instructions', emoji: '📖' },
              { title: 'Meal Prep Tips', desc: 'Expert tips on how to prep and store for the week ahead', emoji: '✨' },
              { title: 'Digital Delivery', desc: 'Plans delivered via email/PDF, ready to take shopping', emoji: '📧' },
            ].map((item) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="flex items-start gap-4 p-6 bg-neutral-50 rounded-2xl border border-neutral-200"
              >
                <div className="text-4xl flex-shrink-0">{item.emoji}</div>
                <div>
                  <h3 className="text-lg font-bold text-neutral-900 mb-2">{item.title}</h3>
                  <p className="text-neutral-600">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Who It's For */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-neutral-900 mb-4">Perfect For</h2>
            <p className="text-lg text-neutral-600">Anyone who wants to cook better meals at home on a budget</p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              { emoji: '⏰', title: 'Busy Professionals', desc: 'Want to cook at home but need organized meal plans' },
              { emoji: '💪', title: 'Budget-Conscious', desc: 'Control grocery spending with smart meal planning' },
              { emoji: '🎯', title: 'Home Cooks', desc: 'Enjoy cooking and want professional guidance & recipes' },
            ].map((item) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-center p-8 bg-neutral-50 rounded-2xl border border-neutral-200"
              >
                <div className="text-6xl mb-4">{item.emoji}</div>
                <h3 className="text-xl font-bold text-neutral-900 mb-3">{item.title}</h3>
                <p className="text-neutral-600">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Sample Shopping Plan */}
      <section className="py-20 px-6 bg-neutral-50">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold text-neutral-900 mb-4">Sample Shopping Plan</h2>
            <p className="text-lg text-neutral-600">Here\'s what a typical week looks like</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="p-8 bg-white rounded-2xl border-2 border-orange-200"
          >
            <h3 className="text-2xl font-bold text-neutral-900 mb-2">Week of Home Cooking</h3>
            <p className="text-sm text-neutral-600 mb-6">Budget: $150 | Serves: 2 adults | Meals: 5 dinners</p>
            
            <div className="space-y-6">
              <div>
                <h4 className="font-bold text-neutral-900 mb-3">Your Menu</h4>
                <ul className="space-y-2">
                  <li className="flex items-start gap-3">
                    <span className="text-orange-500 mt-1">✓</span>
                    <span className="text-neutral-700">Chicken stir-fry with rice (Monday)</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-orange-500 mt-1">✓</span>
                    <span className="text-neutral-700">Spaghetti with meat sauce (Tuesday)</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-orange-500 mt-1">✓</span>
                    <span className="text-neutral-700">Tacos with all the toppings (Wednesday)</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-orange-500 mt-1">✓</span>
                    <span className="text-neutral-700">Baked salmon with roasted veggies (Thursday)</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-orange-500 mt-1">✓</span>
                    <span className="text-neutral-700">Homemade pizza night (Friday)</span>
                  </li>
                </ul>
              </div>

              <div className="border-t border-neutral-200 pt-6">
                <h4 className="font-bold text-neutral-900 mb-3">Budget Breakdown</h4>
                <div className="space-y-2 text-sm sm:text-base text-neutral-700">
                  <div className="flex justify-between gap-2">
                    <span className="flex-1 min-w-0">Proteins <span className="hidden sm:inline">(chicken, beef, salmon)</span></span>
                    <span className="font-semibold whitespace-nowrap">$45</span>
                  </div>
                  <div className="flex justify-between gap-2">
                    <span className="flex-1 min-w-0">Fresh vegetables <span className="hidden sm:inline">& fruits</span></span>
                    <span className="font-semibold whitespace-nowrap">$30</span>
                  </div>
                  <div className="flex justify-between gap-2">
                    <span className="flex-1 min-w-0">Pantry staples <span className="hidden sm:inline">(rice, pasta, spices)</span></span>
                    <span className="font-semibold whitespace-nowrap">$25</span>
                  </div>
                  <div className="flex justify-between gap-2">
                    <span className="flex-1 min-w-0">Dairy & eggs</span>
                    <span className="font-semibold whitespace-nowrap">$20</span>
                  </div>
                  <div className="flex justify-between gap-2">
                    <span className="flex-1 min-w-0">Extras <span className="hidden sm:inline">& condiments</span></span>
                    <span className="font-semibold whitespace-nowrap">$15</span>
                  </div>
                  <div className="flex justify-between gap-2 border-t border-neutral-200 pt-3 font-bold text-base sm:text-lg">
                    <span>Total</span>
                    <span className="text-orange-600">$135</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Under budget</span>
                    <span className="text-green-600 font-semibold">+$15 saved</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-20 px-6 bg-white">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold text-neutral-900 mb-6">Simple Pricing</h2>
            <div className="inline-block p-8 bg-linear-to-br from-orange-50 to-amber-50 rounded-3xl border-2 border-orange-200 mb-6">
              <div className="text-lg text-neutral-600 mb-2">Service fee</div>
              <div className="text-6xl font-bold text-orange-600 mb-4">$80</div>
              <div className="text-neutral-600">per shopping trip</div>
            </div>
            <p className="mt-8 text-neutral-600 max-w-2xl mx-auto">
              Includes custom grocery list, budget planning, shopping, and delivery. You pay for your groceries separately (I provide receipts). Final service cost may vary based on complexity and trip distance.
            </p>
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section id="booking" className="py-20 px-6 bg-neutral-50">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold text-neutral-900 mb-6">Ready to Simplify Your Week?</h2>
            <p className="text-lg text-neutral-600 mb-8 max-w-2xl mx-auto">
              Let me handle the shopping so you can focus on cooking and enjoying your meals. Get started today!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="sms:9023188172"
                className="px-8 py-4 bg-linear-to-r from-orange-600 to-orange-500 text-white font-bold rounded-full shadow-lg hover:shadow-xl transition-all"
              >
                Text Me
              </a>
              <a
                href="mailto:mimivava26@gmail.com"
                className="px-8 py-4 bg-white border-2 border-orange-500 text-orange-600 font-bold rounded-full hover:bg-orange-50 transition-all"
              >
                Email Me
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
