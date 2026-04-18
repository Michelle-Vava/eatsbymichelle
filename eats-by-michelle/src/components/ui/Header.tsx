import { useState, useEffect } from 'react';
import { motion, useScroll } from 'framer-motion';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import logo from '../../assets/Logo élégant de Eats by Michelle.png';

export default function Header() {
  const { scrollYProgress } = useScroll();
  const [isScrolled, setIsScrolled] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  // Calculate delay for initial header reveal based on session
  const isInitialSession = typeof sessionStorage !== 'undefined' && !sessionStorage.getItem('splashShown');
  // Delay: Splash wait (2.8s) + slight buffer if splash is actually showing
  const headerDelay = isInitialSession ? 3 : 0;

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  
  return (
    <>
      {/* Progress bar */}
      <motion.div 
        className="fixed top-0 left-0 right-0 h-0.5 bg-neutral-900 origin-left z-50"
        style={{ scaleX: scrollYProgress }}
      />

      {/* Header - Transparent → Solid on Scroll */}
      <motion.header 
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled 
            ? 'backdrop-blur-xl bg-[#faf8f5]/95 shadow-lg border-b border-neutral-200' 
            : 'bg-transparent'
        }`}
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ 
          delay: headerDelay, 
          duration: 0.8, 
          ease: [0.22, 1, 0.36, 1] // Elegant easing
        }}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4 sm:py-5">
            <Link 
              to="/" 
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="flex items-center"
            >
              <img 
                src={logo} 
                alt="Eats by Michelle" 
                className="h-12 sm:h-14 w-auto"
              />
            </Link>
            
            {/* Navigation - responsive */}
            <nav className="hidden sm:flex items-center gap-4 lg:gap-8">
              <Link to="/meal-prep" className="text-sm text-neutral-600 hover:text-neutral-900 transition-colors font-medium">
                Meal Prep
              </Link>
              <Link to="/event-catering" className="text-sm text-neutral-600 hover:text-neutral-900 transition-colors font-medium">
                Event Catering
              </Link>
              <button
                onClick={() => {
                  if (location.pathname === '/') {
                    document.getElementById('gallery')?.scrollIntoView({ behavior: 'smooth' });
                  } else {
                    navigate('/#gallery');
                  }
                }}
                className="text-sm text-neutral-600 hover:text-neutral-900 transition-colors font-medium"
              >
                Gallery
              </button>
              <Link
                to="/book"
                className="px-4 lg:px-6 py-2.5 bg-gradient-to-r from-orange-600 to-orange-500 text-white text-sm font-medium rounded-full hover:from-orange-700 hover:to-orange-600 transition-all shadow-sm"
              >
                Book Now
              </Link>
            </nav>
            
            {/* Mobile Placeholder (keep logo centered/balanced if needed, or just let it be) */}
            <div className="sm:hidden w-8"></div> 
          </div>
        </div>
      </motion.header>
    </>
  );
}
