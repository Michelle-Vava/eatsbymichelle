import { useState, useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import logo from '../../assets/Logo élégant de Eats by Michelle.png';

export default function SplashScreen() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [shouldRender, setShouldRender] = useState(() => {
    // DEV MODE: Always show splash screen for testing
    // const hasShown = typeof sessionStorage !== 'undefined' ? sessionStorage.getItem('splashShown') : null;
    // return !hasShown;
    return true;
  });

  useGSAP(() => {
    if (!shouldRender) return;

    const tl = gsap.timeline({
      onComplete: () => {
        setShouldRender(false);
        sessionStorage.setItem('splashShown', 'true');
      }
    });

    // Initial setup
    tl.set('.splash-card', { rotateX: 45, y: 100, opacity: 0, scale: 0.9 })
      .set('.splash-logo', { scale: 0, opacity: 0, rotate: -15 })
      .set('.splash-text span', { y: 100, opacity: 0 })
      .set('.splash-line', { scaleX: 0, opacity: 0 });

    // Entrance Sequence
    tl.to('.splash-card', {
      duration: 1.2,
      rotateX: 0,
      y: 0,
      opacity: 1,
      scale: 1,
      ease: 'power3.out',
    })
    .to('.splash-logo', {
      duration: 1.5,
      scale: 1,
      opacity: 1,
      rotate: 0,
      ease: 'power4.out',
    }, '-=0.8')
    .to('.splash-text span', {
      duration: 0.8,
      y: 0,
      opacity: 1,
      stagger: 0.05,
      ease: 'power2.out',
    }, '-=1')
    .to('.splash-line', {
      duration: 0.8,
      scaleX: 1,
      opacity: 1,
      ease: 'power2.out',
    }, '-=0.6');

    // Float/Hover Effect (Looping)
    gsap.to('.splash-logo', {
      y: -15,
      duration: 2,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut',
      delay: 1.5 // Start after entrance
    });

    // Exit Sequence (The "Curtain Up")
    tl.to(containerRef.current, {
      duration: 0.8,
      y: '-100%',
      ease: 'power4.in',
      delay: 1.5, // How long to stay on screen
    });

    // Mouse Parallax Interaction
    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return;
      const { innerWidth, innerHeight } = window;
      const xPos = (e.clientX / innerWidth - 0.5) * 2; // -1 to 1
      const yPos = (e.clientY / innerHeight - 0.5) * 2; // -1 to 1

      // Subtle 3D tilt for the card
      gsap.to('.splash-card', {
        rotateY: xPos * 10,
        rotateX: -yPos * 10,
        duration: 0.5,
        ease: 'power2.out'
      });

      // Opposite movement for background blobs
      gsap.to('.splash-blob-1', {
        x: -xPos * 40,
        y: -yPos * 40,
        duration: 1
      });
      
      gsap.to('.splash-blob-2', {
        x: -xPos * 30,
        y: -yPos * 30,
        duration: 1.2
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);

  }, { scope: containerRef, dependencies: [shouldRender] });

  if (!shouldRender) return null;

  // Split text for individual character animation
  const tagline = "Experience the Taste";
  const letters = tagline.split('').map((char, index) => (
    <span key={index} className="inline-block min-w-[0.3em] origin-bottom">
      {char === ' ' ? '\u00A0' : char}
    </span>
  ));

  return (
    <div 
      ref={containerRef}
      className="fixed inset-0 z-[9999] flex items-center justify-center overflow-hidden bg-[#faf8f5]"
      style={{ perspective: '1200px' }}
    >
      {/* Dynamic Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="splash-blob-1 absolute -top-[20%] -right-[20%] w-[70vh] h-[70vh] rounded-full bg-gradient-to-br from-orange-200/40 to-amber-200/40 blur-[100px] animate-pulse-slow" />
        <div className="splash-blob-2 absolute -bottom-[20%] -left-[20%] w-[60vh] h-[60vh] rounded-full bg-gradient-to-tr from-amber-200/40 to-orange-200/40 blur-[100px] animate-pulse-slow" style={{ animationDelay: '1s' }} />
      </div>

      {/* Main Card Container */}
      <div className="splash-card relative z-10 p-12 flex flex-col items-center">
        {/* Glass Effect Background */}
        <div className="absolute inset-0 bg-white/40 backdrop-blur-2xl rounded-[3rem] border border-white/60 shadow-[0_20px_50px_rgba(234,88,12,0.15)]" />

        {/* Content */}
        <div className="relative z-20 flex flex-col items-center">
          
          {/* Logo with 3D Z-index lift */}
          <div className="splash-logo relative mb-8" style={{ transformStyle: 'preserve-3d', transform: 'translateZ(50px)' }}>
            <div className="absolute inset-0 bg-orange-500/20 blur-3xl rounded-full scale-110" />
            <img 
              src={logo} 
              alt="Eats by Michelle" 
              className="w-56 sm:w-72 h-auto relative drop-shadow-2xl"
            />
          </div>

          {/* Text Container */}
          <div className="splash-text flex overflow-hidden h-10 sm:h-12 mb-6">
            <div className="font-serif text-lg sm:text-2xl tracking-[0.2em] text-neutral-800 uppercase font-bold flex">
              {letters}
            </div>
          </div>

          {/* Decorative Line */}
          <div className="splash-line h-1 w-20 bg-gradient-to-r from-orange-500 to-amber-500 rounded-full" />
        </div>
      </div>
    </div>
  );
}
