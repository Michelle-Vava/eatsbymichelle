import { useState, useRef, useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import EstimatorWizard from '../components/sections/EstimatorWizard';
import StickyEstimateBar from '../components/ui/StickyEstimateBar';

gsap.registerPlugin(ScrollTrigger);

// Type for the custom estimate event
interface EstimateDetail {
  total: number;
  deposit: number;
  meals: number;
  variety: string;
}

export default function MealPrep() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Track estimate values for sticky bar
  const [estimateData, setEstimateData] = useState<EstimateDetail>({
    total: 0,
    deposit: 0,
    meals: 0,
    variety: 'Mixed Variety',
  });

  useGSAP(() => {
    // Mouse Parallax for Meal Prep Hero
    const handleMouseMove = (e: MouseEvent) => {
      const { innerWidth, innerHeight } = window;
      const xPos = (e.clientX / innerWidth - 0.5) * 2;
      const yPos = (e.clientY / innerHeight - 0.5) * 2;

      // Move background blobs
      gsap.to('.hero-blob', {
        x: xPos * 30,
        y: yPos * 30,
        duration: 2,
        ease: 'power2.out'
      });
      
      // Gentle shift for content
      gsap.to('.hero-content', {
        x: -xPos * 10,
        y: -yPos * 10,
        duration: 1.5,
        ease: 'power2.out'
      });
    };

    window.addEventListener('mousemove', handleMouseMove);

    // Hero Scroll Parallax
    gsap.to('.hero-blob-1', {
      y: -80,
      ease: 'none',
      scrollTrigger: {
        trigger: '.hero-section',
        start: 'top top',
        end: 'bottom top',
        scrub: true
      }
    });

    gsap.to('.hero-blob-2', {
      y: 80,
      ease: 'none',
      scrollTrigger: {
        trigger: '.hero-section',
        start: 'top top',
        end: 'bottom top',
        scrub: true
      }
    });

    // Hero Entrance
    const tl = gsap.timeline();
    tl.from('.hero-badge', { y: 20, opacity: 0, duration: 0.8, ease: 'power2.out' })
      .from('.hero-title', { y: 30, opacity: 0, duration: 1, ease: 'power3.out' }, '-=0.4')
      .from('.hero-desc', { y: 20, opacity: 0, duration: 0.8, ease: 'power2.out' }, '-=0.6');

    // Section Reveals
    const sections = gsap.utils.toArray('.reveal-section');
    sections.forEach((section: any) => {
      gsap.fromTo(section,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 80%',
            toggleActions: 'play none none reverse'
          }
        }
      );
    });

    // How It Works Stagger
    gsap.from('.step-item', {
      y: 30,
      opacity: 0,
      duration: 0.6,
      stagger: 0.15,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: '.steps-grid',
        start: 'top 80%'
      }
    });

    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, { scope: containerRef });

  // Listen for estimate updates from wizard
  useEffect(() => {
    const handleEstimateUpdate = (event: Event) => {
      const customEvent = event as CustomEvent<EstimateDetail>;
      setEstimateData(customEvent.detail);
    };

    window.addEventListener('estimateUpdated', handleEstimateUpdate);
    return () => window.removeEventListener('estimateUpdated', handleEstimateUpdate);
  }, []);

  return (
    <div ref={containerRef}>
      <Helmet>
        <title>Meal Prep — Eats by Michelle</title>
        <meta name="description" content="Weekly meal prep in Halifax. Pick your plan, customize your meals, and get chef-quality food delivered fresh." />
        <meta property="og:title" content="Meal Prep — Eats by Michelle" />
        <meta property="og:description" content="Weekly meal prep in Halifax. Pick your plan, customize your meals, and get chef-quality food delivered fresh." />
      </Helmet>
      {/* Hero Section */}
      <section className="hero-section relative pt-32 pb-20 px-6 bg-gradient-to-br from-orange-50 to-amber-50 overflow-hidden">
        <div className="absolute inset-0 opacity-5 pointer-events-none">
          <div 
            className="hero-blob hero-blob-1 absolute top-20 left-10 w-96 h-96 bg-orange-500 rounded-full blur-3xl" 
          />
          <div 
            className="hero-blob hero-blob-2 absolute bottom-20 right-10 w-96 h-96 bg-amber-500 rounded-full blur-3xl" 
          />
        </div>

        <div className="hero-content max-w-4xl mx-auto text-center relative z-10">
          <div>
            <span 
              className="hero-badge inline-block px-4 py-2 bg-orange-100 text-orange-700 rounded-full text-sm font-semibold mb-6"
            >
              Fresh Meal Prep
            </span>
            <h1 className="hero-title text-5xl md:text-6xl font-bold text-neutral-900 mb-6">
              Fresh meal prep for your week
            </h1>
            <p className="hero-desc text-xl text-neutral-600 max-w-2xl mx-auto mb-8">
              Fully prepped meals delivered fresh. Choose your plan, customize your preferences, and enjoy chef-quality food all week.
            </p>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="reveal-section text-center mb-16">
            <h2 className="text-4xl font-bold text-neutral-900 mb-4">How It Works</h2>
            <p className="text-lg text-neutral-600">Simple, straightforward, delicious</p>
          </div>

          <div className="steps-grid grid md:grid-cols-3 gap-8">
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
            ].map((item) => (
              <div
                key={item.step}
                className="step-item text-center"
                onMouseEnter={(e) => gsap.to(e.currentTarget, { y: -8, duration: 0.3, ease: 'power2.out' })}
                onMouseLeave={(e) => gsap.to(e.currentTarget, { y: 0, duration: 0.3, ease: 'power2.out' })}
              >
                <div 
                  className="text-6xl mb-4 inline-block hover:scale-110 hover:rotate-12 transition-transform duration-300"
                >{item.emoji}</div>
                <div className="text-sm font-bold text-orange-600 mb-2">STEP {item.step}</div>
                <h3 className="text-xl font-bold text-neutral-900 mb-3">{item.title}</h3>
                <p className="text-neutral-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Estimator Wizard */}
      <EstimatorWizard />

      {/* Sample Menu Preview */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="reveal-section text-center mb-12">
            <h2 className="text-4xl font-bold text-neutral-900 mb-4">What You'll Eat</h2>
            <p className="text-lg text-neutral-600">Just examples — your menu is tailored to your likes, dislikes, and allergies</p>
          </div>

          <div className="reveal-section grid md:grid-cols-3 gap-6">
            {[
              'Creamy chicken thigh pasta',
              'Butter chicken + basmati rice',
              'Teriyaki beef bowl',
              'Jollof rice + chicken thighs',
              'Garlic parmesan wings',
              'Stir-fry noodles + veggies',
            ].map((dish) => (
              <div key={dish} className="p-6 bg-neutral-50 rounded-xl border border-neutral-200 hover:border-orange-200 transition-colors">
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
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="reveal-section text-center mb-12">
            <h2 className="text-4xl font-bold text-neutral-900 mb-4">Simple Pricing</h2>
            <p className="text-lg text-neutral-600">No hidden fees. Just great food.</p>
          </div>

          <div className="reveal-section grid md:grid-cols-3 gap-6">
            {[
              { name: 'Repeat Meals', price: '$20/meal', desc: 'Same meals repeated' },
              { name: 'Mixed Variety', price: '$23/meal', desc: 'Balanced mix', badge: 'Most Popular' },
              { name: 'Full Variety', price: '$26/meal', desc: 'Minimal repeats' },
            ].map((tier) => (
              <div
                key={tier.name}
                className="relative p-6 bg-white rounded-2xl border-2 border-neutral-200 text-center hover:border-orange-400 transition-colors duration-300"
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
          
          <div className="mt-10 text-center text-neutral-600 max-w-2xl mx-auto">
             <p className="mb-2"><strong>All pricing includes taxes and service fees.</strong></p>
             <p className="text-sm">Delivery fees are calculated in the estimator based on your preference.</p>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-20 px-6">
        <div className="max-w-3xl mx-auto">
          <div className="reveal-section text-center mb-12">
            <h2 className="text-4xl font-bold text-neutral-900 mb-4">Common Questions</h2>
          </div>

          <div className="reveal-section space-y-6">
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
              <div key={faq.q} className="p-6 bg-neutral-50 rounded-xl hover:bg-orange-50 transition-colors duration-300">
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
    </div>
  );
}
