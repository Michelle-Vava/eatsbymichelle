import { useRef } from 'react';
import { Helmet } from 'react-helmet-async';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Heart, Star } from 'lucide-react';
import { perfectForItems, howItWorksSteps, whatsIncludedItems, sampleMenus, pricingTiers } from '../data/eventCatering';

gsap.registerPlugin(ScrollTrigger);

export default function EventCatering() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  useGSAP(() => {
     // Hero Mouse Parallax
     const handleMouseMove = (e: MouseEvent) => {
      const { innerWidth, innerHeight } = window;
      const xPos = (e.clientX / innerWidth - 0.5) * 2;
      const yPos = (e.clientY / innerHeight - 0.5) * 2;

      gsap.to('.hero-blob-catering', {
        x: xPos * 25,
        y: yPos * 25,
        duration: 1.8,
        ease: 'power2.out'
      });
      
      gsap.to('.hero-content-catering', {
        x: -xPos * 8,
        y: -yPos * 8,
        duration: 1.5,
        ease: 'power2.out'
      });
    };
    window.addEventListener('mousemove', handleMouseMove);

    // Hero Scroll Parallax (Scrub)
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
      .from('.hero-desc', { y: 20, opacity: 0, duration: 0.8, ease: 'power2.out' }, '-=0.6')
      .from('.hero-btn', { y: 20, opacity: 0, scale: 0.9, stagger: 0.1, duration: 0.6, ease: 'back.out(1.7)' }, '-=0.4');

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

    // Staggered Items
    // Why Choose Grid
    gsap.from('.why-item', {
        x: (i) => i % 2 === 0 ? -20 : 20,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
            trigger: '.why-grid',
            start: 'top 80%'
        }
    });

    // Perfect For Grid
    gsap.from('.perfect-item', {
        y: 30,
        opacity: 0,
        duration: 0.6,
        stagger: 0.1,
        ease: 'back.out(1.2)',
        scrollTrigger: {
            trigger: '.perfect-grid',
            start: 'top 85%'
        }
    });

    // How It Works Grid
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

    // What's Included Grid
    gsap.from('.included-item', {
        x: -20,
        opacity: 0,
        duration: 0.6,
        stagger: 0.1,
        ease: 'power2.out',
        scrollTrigger: {
            trigger: '.included-grid',
            start: 'top 85%'
        }
    });

    // Menu Grid
    gsap.fromTo('.menu-card',
      { y: 30, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.8,
        stagger: 0.2,
        ease: 'power2.out',
        scrollTrigger: {
            trigger: '.menu-grid',
            start: 'top 80%'
        }
    });

    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, { scope: containerRef });

  const handleBtnHover = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const shine = e.currentTarget.querySelector('.btn-shine');
    if (shine) {
      gsap.fromTo(shine, { x: '-100%' }, { x: '100%', duration: 0.6, ease: 'power2.inOut' });
    }
    gsap.to(e.currentTarget, { scale: 1.05, duration: 0.3, ease: 'back.out(1.7)' });
  };
  
  const handleBtnLeave = (e: React.MouseEvent<HTMLAnchorElement>) => {
      gsap.to(e.currentTarget, { scale: 1, duration: 0.3, ease: 'power2.out' });
  };

  return (
    <div ref={containerRef}>
      <Helmet>
        <title>Event Catering — Eats by Michelle</title>
        <meta name="description" content="Private chef and event catering in Halifax, NS. Custom menus for dinner parties, birthdays, and special occasions." />
        <meta property="og:title" content="Event Catering — Eats by Michelle" />
        <meta property="og:description" content="Private chef and event catering in Halifax, NS. Custom menus for dinner parties, birthdays, and special occasions." />
      </Helmet>
      {/* Hero Section */}
      <section className="hero-section relative pt-32 pb-20 px-6 bg-gradient-to-br from-orange-50 to-amber-50 overflow-hidden">
        <div className="absolute inset-0 opacity-5 pointer-events-none">
          <div 
            className="hero-blob-catering hero-blob-1 absolute top-20 left-10 w-96 h-96 bg-orange-500 rounded-full blur-3xl" 
          />
          <div 
            className="hero-blob-catering hero-blob-2 absolute bottom-20 right-10 w-96 h-96 bg-amber-500 rounded-full blur-3xl" 
          />
        </div>

        <div className="hero-content-catering max-w-4xl mx-auto text-center relative z-10">
          <div>
            <span 
              className="hero-badge inline-block px-4 py-2 bg-orange-100 text-orange-700 rounded-full text-sm font-semibold mb-6 shadow-sm"
            >
              Full-Service Event Catering
            </span>
            <h1 className="hero-title text-5xl md:text-6xl font-bold text-neutral-900 mb-6">
              I shop, I cook, you enjoy
            </h1>
            <p className="hero-desc text-xl text-neutral-600 max-w-2xl mx-auto mb-8">
              From intimate date nights to family celebrations — I handle everything from grocery shopping to cooking to plating. You just relax and enjoy the moment.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a 
                href="#booking"
                className="hero-btn group px-8 py-4 bg-gradient-to-r from-orange-600 to-orange-500 text-white font-bold rounded-full shadow-lg hover:shadow-xl transition-all relative overflow-hidden"
                onMouseEnter={handleBtnHover}
                onMouseLeave={handleBtnLeave}
              >
                <div 
                  className="btn-shine absolute inset-0 bg-gradient-to-r from-white/20 to-transparent pointer-events-none"
                  style={{ transform: 'translateX(-100%)' }}
                />
                <span className="relative z-10">Book Your Event</span>
              </a>
              <a
                href="#pricing"
                className="hero-btn px-8 py-4 bg-white border-2 border-orange-500 text-orange-600 font-bold rounded-full hover:bg-orange-50 transition-all block sm:inline-block"
                onMouseEnter={(e) => gsap.to(e.currentTarget, { scale: 1.05 })}
                onMouseLeave={(e) => gsap.to(e.currentTarget, { scale: 1 })}
              >
                See Pricing
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* The Story - Why Event Catering */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="reveal-section text-center mb-12">
            <h2 className="text-4xl font-bold text-neutral-900 mb-6">Why Choose Event Catering?</h2>
            <p className="text-lg text-neutral-600 leading-relaxed">
              Hosting shouldn't feel like work. Whether it's a romantic anniversary dinner, your best friend's birthday, or a family reunion, you deserve to be present. That's where I come in — I bring restaurant-quality food to your home, handle all the prep, and let you focus on making memories.
            </p>
          </div>

          <div className="why-grid grid md:grid-cols-2 gap-8 mt-12">
            <div className="why-item flex items-start gap-4">
              <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center flex-shrink-0">
                <Heart className="w-6 h-6 text-orange-600" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-neutral-900 mb-2">Personal Touch</h3>
                <p className="text-neutral-600">Every menu is custom. I work with you to create dishes that match your vibe, dietary needs, and the occasion.</p>
              </div>
            </div>

            <div className="why-item flex items-start gap-4">
              <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center flex-shrink-0">
                <Star className="w-6 h-6 text-orange-600" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-neutral-900 mb-2">No Stress, Just Flavor</h3>
                <p className="text-neutral-600">From grocery runs to cooking to cleanup — I handle it all. You get to enjoy the party, not work through it.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Perfect For */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="reveal-section text-center mb-16">
            <h2 className="text-4xl font-bold text-neutral-900 mb-4">Perfect For</h2>
            <p className="text-lg text-neutral-600">Any occasion where good food matters</p>
          </div>

          <div className="perfect-grid grid md:grid-cols-4 gap-6">
            {perfectForItems.map((item) => (
              <div
                key={item.title}
                className="perfect-item text-center p-6 bg-white rounded-2xl border border-neutral-200 shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="text-5xl mb-4">{item.emoji}</div>
                <h3 className="text-lg font-bold text-neutral-900 mb-2">{item.title}</h3>
                <p className="text-sm text-neutral-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="reveal-section text-center mb-16">
            <h2 className="text-4xl font-bold text-neutral-900 mb-4">How It Works</h2>
            <p className="text-lg text-neutral-600">Four simple steps to stress-free hosting</p>
          </div>

          <div className="steps-grid grid md:grid-cols-4 gap-8">
            {howItWorksSteps.map((item) => (
              <div
                key={item.step}
                className="step-item text-center"
              >
                <div className="w-16 h-16 bg-orange-100 rounded-2xl flex items-center justify-center mx-auto mb-4 hover:scale-110 transition-transform duration-300">
                  <item.icon className="w-8 h-8 text-orange-600" />
                </div>
                <div className="text-sm font-bold text-orange-600 mb-2">STEP {item.step}</div>
                <h3 className="text-xl font-bold text-neutral-900 mb-3">{item.title}</h3>
                <p className="text-neutral-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What's Included */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="reveal-section text-center mb-16">
            <h2 className="text-4xl font-bold text-neutral-900 mb-4">What's Included</h2>
            <p className="text-lg text-neutral-600">Full-service, start to finish</p>
          </div>

          <div className="included-grid grid md:grid-cols-2 gap-6">
            {whatsIncludedItems.map((item) => (
              <div
                key={item.title}
                className="included-item flex items-start gap-4 p-6 bg-white rounded-2xl border border-neutral-200"
              >
                <div className="flex-shrink-0 w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center">
                  <item.icon className="w-6 h-6 text-orange-600" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-neutral-900 mb-2">{item.title}</h3>
                  <p className="text-neutral-600">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sample Event Menus */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="reveal-section text-center mb-16">
            <h2 className="text-4xl font-bold text-neutral-900 mb-4">Sample Event Menus</h2>
            <p className="text-lg text-neutral-600">Just examples — every menu is tailored to your likes, dislikes, and allergies</p>
          </div>

          <div className="menu-grid grid md:grid-cols-2 gap-8">
            {sampleMenus.map((menu) => (
              <div
                key={menu.title}
                className="menu-card p-8 bg-white rounded-2xl border-2 border-orange-200"
                onMouseEnter={(e) => {
                  gsap.to(e.currentTarget, { 
                    y: -8, 
                    borderColor: '#f97316', // orange-500
                    boxShadow: '0 20px 40px -10px rgba(234, 88, 12, 0.15)',
                    scale: 1.02,
                    duration: 0.4, 
                    ease: 'power3.out' 
                  });
                }}
                onMouseLeave={(e) => {
                  gsap.to(e.currentTarget, { 
                    y: 0, 
                    borderColor: '#fed7aa', // orange-200
                    boxShadow: 'none', 
                    scale: 1,
                    duration: 0.4, 
                    ease: 'power3.out' 
                  });
                }}
              >
                <h3 className="text-2xl font-bold text-neutral-900 mb-2">{menu.title}</h3>
                <p className="text-sm text-neutral-600 mb-6">{menu.serves}</p>
                <ul className="space-y-3">
                  {menu.items.map((item, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <span className="text-orange-500 mt-1">✓</span>
                      <span className="text-neutral-700">
                        {'label' in item && <strong>{item.label}: </strong>}
                        {item.desc}
                      </span>
                    </li>
                  ))}
                </ul>
                <div className="mt-6 pt-6 border-t border-neutral-200">
                  <p className="text-2xl font-bold text-orange-600">{menu.price}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="reveal-section mt-8 text-center">
            <p className="text-neutral-600">
              <strong>Note:</strong> These are just examples. Every customer gets a menu completely tailored to their preferences, dietary restrictions, and allergies.
            </p>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <div className="reveal-section">
            <h2 className="text-4xl font-bold text-neutral-900 mb-6">Flexible Pricing</h2>
            <div className="inline-block p-8 bg-gradient-to-br from-orange-50 to-amber-50 rounded-3xl border-2 border-orange-200 mb-6">
              <div className="text-lg text-neutral-600 mb-2">Starting at</div>
              <div className="text-6xl font-bold text-orange-600 mb-4">$225</div>
              <div className="text-neutral-600">for 2 people</div>
            </div>
            <div className="max-w-2xl mx-auto space-y-4 text-left">
              {pricingTiers.map((tier) => (
                <div key={tier.label} className="flex items-start gap-3">
                  <span className="text-orange-500 mt-1 flex-shrink-0">✓</span>
                  <div className="text-sm sm:text-base text-neutral-600">
                    <strong className="block sm:inline">{tier.label}:</strong>
                    <span className="block sm:inline sm:ml-1">{tier.price}</span>
                  </div>
                </div>
              ))}
            </div>
            <p className="mt-8 text-neutral-600">
              Final pricing depends on guest count, menu complexity, and service type. Prices include taxes and service fees. <strong>Event setup/delivery available as an add-on.</strong>
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section id="booking" className="py-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <div className="reveal-section">
            <h2 className="text-4xl font-bold text-neutral-900 mb-6">Ready to Book Your Event?</h2>
            <p className="text-lg text-neutral-600 mb-8 max-w-2xl mx-auto">
              Let's chat about your event, create a custom menu, and make it unforgettable. I'll walk you through everything.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/book"
                className="px-8 py-4 bg-gradient-to-r from-orange-600 to-orange-500 text-white font-bold rounded-full shadow-lg hover:shadow-xl transition-all transform hover:scale-105"
              >
                Book Online
              </a>
              <a
                href="sms:9023188172"
                className="px-8 py-4 bg-white border-2 border-orange-500 text-orange-600 font-bold rounded-full hover:bg-orange-50 transition-all transform hover:scale-105"
              >
                Text Me
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
