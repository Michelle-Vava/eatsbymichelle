import { motion } from 'framer-motion';
import { ShoppingBag, ClipboardList, Truck, BookOpen, DollarSign, Heart } from 'lucide-react';

export default function BudgetAssist() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-6 bg-linear-to-br from-orange-50 to-amber-50 overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-20 left-10 w-96 h-96 bg-orange-500 rounded-full blur-3xl" />
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-amber-500 rounded-full blur-3xl" />
        </div>

        <div className="max-w-4xl mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block px-4 py-2 bg-orange-100 text-orange-700 rounded-full text-sm font-semibold mb-6">
              Budget Assist Service
            </span>
            <h1 className="text-5xl md:text-6xl font-bold text-neutral-900 mb-6">
              You cook, I make it easy
            </h1>
            <p className="text-xl text-neutral-600 max-w-2xl mx-auto mb-8">
              For people who don't mind buying groceries themselves or want me to cook with ingredients they already have — but don't like cooking at all. Custom grocery lists, budget planning, and shopping service available.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a 
                href="#booking"
                className="px-8 py-4 bg-linear-to-r from-orange-600 to-orange-500 text-white font-bold rounded-full shadow-lg hover:shadow-xl transition-all"
              >
                Get Started
              </a>
              <a
                href="#pricing"
                className="px-8 py-4 bg-white border-2 border-orange-500 text-orange-600 font-bold rounded-full hover:bg-orange-50 transition-all"
              >
                See Pricing
              </a>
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
              Maybe you're happy to buy groceries yourself, or maybe you've already got ingredients at home and just want me to cook with what you have. This is for people who don't like cooking at all but want to eat well. I'll help you plan, shop, or cook with what you've got — whatever makes your life easier.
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
                <p className="text-neutral-600">You set the budget, I make it work. No surprises, no overspending. You\'ll know exactly what you\'re getting before I shop.</p>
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
                <p className="text-neutral-600">No more wandering aisles, comparing prices, or forgetting ingredients. I do it all and deliver to your door.</p>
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
            <p className="text-lg text-neutral-600">Simple shopping service for busy weeks</p>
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
                desc: 'I create a grocery list + budget breakdown. Review and approve before I shop'
              },
              {
                step: '03',
                icon: ShoppingBag,
                title: 'I Shop for You',
                desc: 'I get all your ingredients fresh, within budget, and check quality'
              },
              {
                step: '04',
                icon: Truck,
                title: 'Drop-Off at Your Door',
                desc: 'Ingredients delivered to your door, organized and ready to cook'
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
              { title: 'Custom Grocery List', desc: 'Organized by category, tailored to your budget and meals', emoji: '📝' },
              { title: 'Budget Breakdown', desc: 'See exactly where your money goes before I shop — no surprises', emoji: '💰' },
              { title: 'Fresh Ingredients', desc: 'I pick quality ingredients like I\'m cooking for myself', emoji: '🥕' },
              { title: 'Door Delivery', desc: 'Everything dropped off at your place, organized and ready', emoji: '🚪' },
              { title: 'Recipe Cards (Optional)', desc: 'Simple recipe cards if you want cooking guidance', emoji: '📖' },
              { title: 'Meal Prep Tips', desc: 'I\'ll share tips on how to prep efficiently for the week', emoji: '✨' },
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
            <p className="text-lg text-neutral-600">Anyone who wants to cook but hates grocery shopping</p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              { emoji: '⏰', title: 'Busy Professionals', desc: 'No time to shop but want to cook at home' },
              { emoji: '💪', title: 'Budget-Conscious', desc: 'Track exactly what you spend on groceries' },
              { emoji: '🎯', title: 'Meal Planners', desc: 'Need structure but enjoy the cooking process' },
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
                <div className="space-y-2 text-neutral-700">
                  <div className="flex justify-between">
                    <span>Proteins (chicken, beef, salmon)</span>
                    <span className="font-semibold">$45</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Fresh vegetables & fruits</span>
                    <span className="font-semibold">$30</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Pantry staples (rice, pasta, spices)</span>
                    <span className="font-semibold">$25</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Dairy & eggs</span>
                    <span className="font-semibold">$20</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Extras & condiments</span>
                    <span className="font-semibold">$15</span>
                  </div>
                  <div className="flex justify-between border-t border-neutral-200 pt-3 font-bold text-lg">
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
