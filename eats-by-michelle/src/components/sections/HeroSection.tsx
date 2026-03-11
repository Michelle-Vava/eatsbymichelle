import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

// Import optimized WebP images
import img1 from '../../assets/optimized/IMG_0840.webp';
import img2 from '../../assets/optimized/IMG_0849.webp';

interface HeroSectionProps {
  initialDelay?: number;
}

export default function HeroSection({ initialDelay = 0 }: HeroSectionProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  // GSAP Entrance & Interactions
  useGSAP(() => {
    // Scroll Parallax for Background Blobs
    gsap.to('.hero-blob-1', {
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top top',
        end: 'bottom top',
        scrub: 1
      },
      y: -100,
      ease: 'none'
    });

    gsap.to('.hero-blob-2', {
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top top',
        end: 'bottom top',
        scrub: 1.5
      },
      y: 100,
      ease: 'none'
    });

    // Image Stack Scroll Parallax
    gsap.to('.hero-image-stack', {
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top top',
        end: 'bottom top',
        scrub: 0.5
      },
      y: 150,
      ease: 'none'
    });

    // Main Entrance Timeline
    const tl = gsap.timeline({ delay: initialDelay }); // Sync with Splash

    // Text Content Entrance
    tl.from('.hero-badge', {
      y: 20,
      opacity: 0,
      duration: 1,
      ease: 'power3.out'
    })
    .from('.hero-heading', {
      y: 40,
      opacity: 0,
      duration: 1.2,
      ease: 'power3.out'
    }, '-=0.8')
    .from('.hero-intro', {
      y: 20,
      opacity: 0,
      duration: 1,
      ease: 'power3.out'
    }, '-=1')
    .from('.hero-btn', {
      y: 20,
      opacity: 0,
      stagger: 0.1,
      duration: 0.8,
      ease: 'power2.out'
    }, '-=0.8')
    .from('.hero-link', {
      opacity: 0,
      x: -20,
      stagger: 0.1,
      duration: 0.8
    }, '-=0.6');

    // Image Stack Entrance
    tl.from('.hero-img-back', {
      x: 100,
      opacity: 0,
      rotate: 15,
      scale: 0.9,
      duration: 1.5,
      ease: 'power3.out'
    }, '-=1.5')
    .from('.hero-img-front', {
      x: -100,
      opacity: 0,
      rotate: -15,
      scale: 0.9,
      duration: 1.5,
      ease: 'power3.out'
    }, '-=1.3');

    // Mouse Parallax for Hero Images
    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return;
      const { innerWidth, innerHeight } = window;
      const xPos = (e.clientX / innerWidth - 0.5) * 2; // -1 to 1
      const yPos = (e.clientY / innerHeight - 0.5) * 2; // -1 to 1

      // Subtle shift for image stack
      gsap.to('.hero-img-back', {
        x: xPos * 15,
        y: yPos * 15,
        rotate: 2 + (xPos * 2), // Gentle additional rotation
        duration: 1,
        ease: 'power2.out'
      });

      gsap.to('.hero-img-front', {
        x: -xPos * 20, // Move opposite to back image for depth
        y: -yPos * 20,
        rotate: -2 + (-xPos * 2),
        duration: 1,
        ease: 'power2.out'
      });
    };
    
    // Only add listener after entrance animation is likely done
    const timer = setTimeout(() => {
        window.addEventListener('mousemove', handleMouseMove);
    }, initialDelay * 1000 + 2000);

    // Hover Animations Setup
    const setupHover = (selector: string, enterVars: gsap.TweenVars, leaveVars: gsap.TweenVars) => {
      const elements = containerRef.current?.querySelectorAll(selector);
      elements?.forEach(el => {
        el.addEventListener('mouseenter', () => gsap.to(el, { duration: 0.3, ...enterVars }));
        el.addEventListener('mouseleave', () => gsap.to(el, { duration: 0.3, ...leaveVars }));
      });
    };

    // Button Hovers
    setupHover('.hero-btn-primary', { scale: 1.02, y: -4, ease: 'power1.out' }, { scale: 1, y: 0, ease: 'power1.out' });
    setupHover('.hero-btn-secondary', { scale: 1.02, y: -4, ease: 'power1.out' }, { scale: 1, y: 0, ease: 'power1.out' });
    
    // Image Hovers
    setupHover('.hero-img-back', { rotate: 0, scale: 1.02, ease: 'power2.out' }, { rotate: 2, scale: 1, ease: 'power2.out' }); // Reset to slight rotation? Or keep roughly where logic puts it. The mousemove will fight this a bit, but that's okay.
    // For images, we might primarily rely on mousemove, but a scale up is nice.
    
    const backImg = containerRef.current?.querySelector('.hero-img-back');
    const frontImg = containerRef.current?.querySelector('.hero-img-front');
    
    if (backImg) {
        backImg.addEventListener('mouseenter', () => gsap.to(backImg, { scale: 1.05, duration: 0.4, ease: 'power2.out' }));
        backImg.addEventListener('mouseleave', () => gsap.to(backImg, { scale: 1, duration: 0.4, ease: 'power2.out' }));
    }
    if (frontImg) {
        frontImg.addEventListener('mouseenter', () => gsap.to(frontImg, { scale: 1.05, zIndex: 20, duration: 0.4, ease: 'power2.out' })); // zIndex trick
        frontImg.addEventListener('mouseleave', () => gsap.to(frontImg, { scale: 1, zIndex: 1, duration: 0.4, ease: 'power2.out', delay: 0.1 }));
    }

    return () => {
        window.removeEventListener('mousemove', handleMouseMove);
        clearTimeout(timer);
    };

  }, { scope: containerRef, dependencies: [initialDelay] });

  // Helper for button shine effect
  const handleBtnHover = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const shine = e.currentTarget.querySelector('.btn-shine');
    if (shine) {
      gsap.fromTo(shine, { x: '-100%' }, { x: '100%', duration: 0.6, ease: 'power2.inOut' });
    }
  };

  return (
    <section ref={containerRef} className="relative min-h-[100dvh] flex items-center overflow-hidden pb-24 md:pb-0" style={{ scrollMarginTop: '80px' }}>
      {/* Blur blob backgrounds for depth - with parallax */}
      <div 
        className="hero-blob-1 absolute top-20 right-0 w-96 h-96 bg-amber-100/30 rounded-full blur-3xl" 
      />
      <div 
        className="hero-blob-2 absolute bottom-20 left-0 w-80 h-80 bg-orange-50/40 rounded-full blur-3xl" 
      />
      
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-32 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div>
            <div className="hero-badge inline-block px-4 py-1.5 bg-neutral-900/5 backdrop-blur-sm text-neutral-700 rounded-full text-xs font-medium mb-6 tracking-wide uppercase border border-neutral-200/50">
              Halifax Home Cook
            </div>
            
            <h1 className="hero-heading font-serif font-bold mb-8 text-neutral-900 leading-[1.1]" style={{ fontSize: 'clamp(2.5rem, 8vw, 6rem)', letterSpacing: '-0.03em' }}>
              Comfort food,
              <br />
              <span className="text-neutral-500">elevated.</span>
            </h1>
            
            <p className="hero-intro section-intro mb-10 max-w-xl">
              Chef-quality meals for your week, events, and special moments. Seasoned, satisfying, made with care.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 mb-10">
              <a 
                href="#booking" 
                className="hero-btn hero-btn-primary group w-full sm:w-auto text-center px-10 py-4 bg-gradient-to-r from-orange-600 to-orange-500 text-white font-medium rounded-full hover:from-orange-700 hover:to-orange-600 active:from-orange-800 active:to-orange-700 transition-all shadow-lg hover:shadow-2xl active:shadow-md relative overflow-hidden"
                onMouseEnter={handleBtnHover}
              >
                <div className="btn-shine absolute inset-0 bg-gradient-to-r from-white/20 to-transparent pointer-events-none" style={{ transform: 'translateX(-100%)' }} />
                <span className="relative z-10">Book Your Home Meal</span>
              </a>
              <a 
                href="#services" 
                className="hero-btn hero-btn-secondary w-full sm:w-auto text-center px-10 py-4 border-2 border-orange-300 text-neutral-900 font-medium rounded-full hover:border-orange-600 hover:bg-orange-50 active:border-orange-700 active:bg-orange-100 transition-all"
              >
                View Services
              </a>
            </div>

            <div className="flex flex-col gap-3 text-base text-neutral-600">
              <a 
                href="tel:9023188172" 
                className="hero-link flex items-center gap-3 hover:text-neutral-900 active:text-orange-600 transition-all group"
              >
                <span className="w-2 h-2 bg-neutral-400 rounded-full group-hover:bg-neutral-900 transition-colors group-hover:scale-150 duration-200" />
                <span className="font-medium">902-318-8172</span>
              </a>
              <a 
                href="https://www.instagram.com/eats.bymichelle/" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="hero-link flex items-center gap-3 hover:text-neutral-900 active:text-orange-600 transition-all group"
              >
                <span className="w-2 h-2 bg-neutral-400 rounded-full group-hover:bg-neutral-900 transition-colors group-hover:scale-150 duration-200" />
                <span className="font-medium">@eats.bymichelle</span>
              </a>
            </div>
          </div>

          {/* 3D Stacked Hero Images */}
          <div
            className="hero-image-stack relative w-full max-w-lg mx-auto lg:max-w-none"
            style={{ 
              aspectRatio: '4/3',
              maxHeight: 'min(600px, 50vh)'
            }}
          >
            {/* Background image with depth */}
            <div className="relative w-full h-full">
                <div
                className="hero-img-back absolute top-4 md:top-8 right-0 w-[85%] md:w-[85%] h-[85%] rounded-3xl overflow-hidden shadow-2xl origin-center"
                style={{
                    transform: 'rotate(2deg)'
                }}
                >
                <img 
                    src={img2} 
                    alt="Eats by Michelle dish" 
                    className="w-full h-full object-cover"
                />
                </div>
                
                {/* Front image with depth */}
                <div
                className="hero-img-front absolute bottom-0 left-0 w-[85%] h-[85%] rounded-3xl overflow-hidden shadow-2xl origin-center"
                style={{
                    transform: 'rotate(-2deg)'
                }}
                >
                <img 
                    src={img1} 
                    alt="Eats by Michelle meal prep" 
                    className="w-full h-full object-cover"
                />
                </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
