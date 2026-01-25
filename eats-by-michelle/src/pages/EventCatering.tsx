import { motion, useScroll, useTransform } from 'framer-motion';
import { ShoppingCart, Clock, MapPin, CheckCircle, Users, Star, Heart, Calendar } from 'lucide-react';
import { easings } from '../styles/designTokens';

export default function EventCatering() {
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
              Full-Service Event Catering
            </motion.span>
            <h1 className="text-5xl md:text-6xl font-bold text-neutral-900 mb-6">
              I shop, I cook, you enjoy
            </h1>
            <p className="text-xl text-neutral-600 max-w-2xl mx-auto mb-8">
              From intimate date nights to family celebrations — I handle everything from grocery shopping to cooking to plating. You just relax and enjoy the moment.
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
                <span className="relative z-10">Book Your Event</span>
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

      {/* The Story - Why Event Catering */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold text-neutral-900 mb-6">Why Choose Event Catering?</h2>
            <p className="text-lg text-neutral-600 leading-relaxed">
              Hosting shouldn't feel like work. Whether it's a romantic anniversary dinner, your best friend's birthday, or a family reunion, you deserve to be present. That's where I come in — I bring restaurant-quality food to your home, handle all the prep, and let you focus on making memories.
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
                <Heart className="w-6 h-6 text-orange-600" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-neutral-900 mb-2">Personal Touch</h3>
                <p className="text-neutral-600">Every menu is custom. I work with you to create dishes that match your vibe, dietary needs, and the occasion.</p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="flex items-start gap-4"
            >
              <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center flex-shrink-0">
                <Star className="w-6 h-6 text-orange-600" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-neutral-900 mb-2">No Stress, Just Flavor</h3>
                <p className="text-neutral-600">From grocery runs to cooking to cleanup — I handle it all. You get to enjoy the party, not work through it.</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Perfect For */}
      <section className="py-20 px-6 bg-neutral-50">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-neutral-900 mb-4">Perfect For</h2>
            <p className="text-lg text-neutral-600">Any occasion where good food matters</p>
          </motion.div>

          <div className="grid md:grid-cols-4 gap-6">
            {[
              { emoji: '❤️', title: 'Date Nights', desc: 'Romantic dinners at home without the cleanup' },
              { emoji: '🎂', title: 'Birthdays', desc: 'Celebrate with custom menus they\'ll love' },
              { emoji: '🏡', title: 'Hosting Guests', desc: 'Impress friends and family effortlessly' },
              { emoji: '🎉', title: 'Family Gatherings', desc: 'Feed everyone without the stress' },
            ].map((item) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-center p-6 bg-white rounded-2xl border border-neutral-200"
              >
                <div className="text-5xl mb-4">{item.emoji}</div>
                <h3 className="text-lg font-bold text-neutral-900 mb-2">{item.title}</h3>
                <p className="text-sm text-neutral-600">{item.desc}</p>
              </motion.div>
            ))}
          </div>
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
            <p className="text-lg text-neutral-600">Four simple steps to stress-free hosting</p>
          </motion.div>

          <div className="grid md:grid-cols-4 gap-8">
            {[
              {
                step: '01',
                icon: Calendar,
                title: 'Tell Me About Your Event',
                desc: 'Share the date, guest count, occasion, and any dietary needs'
              },
              {
                step: '02',
                icon: ShoppingCart,
                title: 'I Plan Your Menu',
                desc: 'Custom menu created just for you — we\'ll collaborate until it\'s perfect'
              },
              {
                step: '03',
                icon: Clock,
                title: 'I Shop & Cook',
                desc: 'I source ingredients and prepare everything fresh on or before your event'
              },
              {
                step: '04',
                icon: CheckCircle,
                title: 'You Enjoy',
                desc: 'Food is plated, served, and ready. I handle light cleanup too'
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

      {/* What's Included */}
      <section className="py-20 px-6 bg-neutral-50">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-neutral-900 mb-4">What's Included</h2>
            <p className="text-lg text-neutral-600">Full-service, start to finish</p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-6">
            {[
              { icon: Users, title: 'Custom Menu Planning', desc: 'Work with me to create the perfect menu for your event and guests' },
              { icon: ShoppingCart, title: 'All Grocery Shopping', desc: 'I source all ingredients — fresh, quality, and ready to cook' },
              { icon: Clock, title: 'Cooking (On-Site or Drop-Off)', desc: 'Cook at your place for a live experience, or deliver ready-to-serve' },
              { icon: CheckCircle, title: 'Plating & Presentation', desc: 'Food beautifully plated and presented, ready to impress' },
              { icon: MapPin, title: 'Light Setup & Cleanup', desc: 'I set up the spread and handle light cleanup afterward' },
              { icon: Heart, title: 'Flexible Service Options', desc: 'Choose between on-site cooking or convenient drop-off delivery' },
            ].map((item) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="flex items-start gap-4 p-6 bg-white rounded-2xl border border-neutral-200"
              >
                <div className="flex-shrink-0 w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center">
                  <item.icon className="w-6 h-6 text-orange-600" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-neutral-900 mb-2">{item.title}</h3>
                  <p className="text-neutral-600">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Sample Event Menus */}
      <section className="py-20 px-6 bg-neutral-50">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-neutral-900 mb-4">Sample Event Menus</h2>
            <p className="text-lg text-neutral-600">Just examples — every menu is tailored to your likes, dislikes, and allergies</p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="p-8 bg-white rounded-2xl border-2 border-orange-200"
            >
              <h3 className="text-2xl font-bold text-neutral-900 mb-2">Intimate 3-Course Dinner</h3>
              <p className="text-sm text-neutral-600 mb-6">Serves 2 people</p>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <span className="text-orange-500 mt-1">✓</span>
                  <span className="text-neutral-700"><strong>Appetizer:</strong> Garlic butter shrimp with herb crostini</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-orange-500 mt-1">✓</span>
                  <span className="text-neutral-700"><strong>Main:</strong> Pan-seared salmon, creamy garlic parmesan pasta, roasted vegetables</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-orange-500 mt-1">✓</span>
                  <span className="text-neutral-700"><strong>Dessert:</strong> Seasonal fruit platter or custom sweet</span>
                </li>
              </ul>
              <div className="mt-6 pt-6 border-t border-neutral-200">
                <p className="text-2xl font-bold text-orange-600">From $225</p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="p-8 bg-white rounded-2xl border-2 border-orange-200"
            >
              <h3 className="text-2xl font-bold text-neutral-900 mb-2">Family-Style Celebration</h3>
              <p className="text-sm text-neutral-600 mb-6">Serves 4+ people</p>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <span className="text-orange-500 mt-1">✓</span>
                  <span className="text-neutral-700">Jollof rice party platter + grilled proteins</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-orange-500 mt-1">✓</span>
                  <span className="text-neutral-700">Honey garlic chicken thighs or BBQ beef</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-orange-500 mt-1">✓</span>
                  <span className="text-neutral-700">Mac & cheese + fried plantain + mixed salad</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-orange-500 mt-1">✓</span>
                  <span className="text-neutral-700">Buffet or plated service, setup included</span>
                </li>
              </ul>
              <div className="mt-6 pt-6 border-t border-neutral-200">
                <p className="text-2xl font-bold text-orange-600">From $350</p>
              </div>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-8 text-center"
          >
            <p className="text-neutral-600">
              <strong>Note:</strong> These are just examples. Every customer gets a menu completely tailored to their preferences, dietary restrictions, and allergies.
            </p>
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
            <h2 className="text-4xl font-bold text-neutral-900 mb-6">Flexible Pricing</h2>
            <div className="inline-block p-8 bg-linear-to-br from-orange-50 to-amber-50 rounded-3xl border-2 border-orange-200 mb-6">
              <div className="text-lg text-neutral-600 mb-2">Starting at</div>
              <div className="text-6xl font-bold text-orange-600 mb-4">$225</div>
              <div className="text-neutral-600">for 2 people</div>
            </div>
            <div className="max-w-2xl mx-auto space-y-4 text-left">
              <div className="flex items-start gap-3">
                <span className="text-orange-500 mt-1 flex-shrink-0">✓</span>
                <div className="text-sm sm:text-base text-neutral-600">
                  <strong className="block sm:inline">Small gatherings (2-4):</strong>
                  <span className="block sm:inline sm:ml-1">$225-$350</span>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-orange-500 mt-1 flex-shrink-0">✓</span>
                <div className="text-sm sm:text-base text-neutral-600">
                  <strong className="block sm:inline">Medium events (6-10):</strong>
                  <span className="block sm:inline sm:ml-1">$400-$550</span>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-orange-500 mt-1 flex-shrink-0">✓</span>
                <div className="text-sm sm:text-base text-neutral-600">
                  <strong className="block sm:inline">Large celebrations (12+):</strong>
                  <span className="block sm:inline sm:ml-1">Custom quote</span>
                </div>
              </div>
            </div>
            <p className="mt-8 text-neutral-600">
              Final pricing depends on guest count, menu complexity, and service type. <strong>Event setup available as an add-on.</strong> Choose on-site catering or delivery to your venue.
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
            <h2 className="text-4xl font-bold text-neutral-900 mb-6">Ready to Book Your Event?</h2>
            <p className="text-lg text-neutral-600 mb-8 max-w-2xl mx-auto">
              Let\'s chat about your event, create a custom menu, and make it unforgettable. I\'ll walk you through everything.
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
