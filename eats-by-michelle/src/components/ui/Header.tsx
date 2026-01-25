import { useState, useEffect } from 'react';
import { motion, useScroll, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import logo from '../../assets/Logo élégant de Eats by Michelle.png';

export default function Header() {
  const { scrollYProgress } = useScroll();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  
  const handleNavClick = () => {
    setMobileMenuOpen(false);
    // Scroll to top when navigating
    setTimeout(() => {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }, 100);
  };

  return (
    <>
      {/* Progress bar - hidden on mobile for performance */}
      <motion.div 
        className="hidden md:block fixed top-0 left-0 right-0 h-0.5 bg-neutral-900 origin-left z-50"
        style={{ scaleX: scrollYProgress }}
      />

      {/* Header - Transparent → Solid on Scroll */}
      <motion.header 
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled 
            ? 'backdrop-blur-xl bg-[#faf8f5]/95 shadow-lg border-b border-neutral-200' 
            : 'bg-transparent'
        }`}
        initial={false}
        animate={{ y: 0 }}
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
            
            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-8">
              <Link to="/meal-prep" className="text-sm text-neutral-600 hover:text-neutral-900 transition-colors font-medium">
                Meal Prep
              </Link>
              <Link to="/event-catering" className="text-sm text-neutral-600 hover:text-neutral-900 transition-colors font-medium">
                Event Catering
              </Link>
              <Link to="/#gallery" className="text-sm text-neutral-600 hover:text-neutral-900 transition-colors font-medium">
                Gallery
              </Link>
              <a 
                href="#booking" 
                className="px-6 py-2.5 bg-linear-to-r from-orange-600 to-orange-500 text-white text-sm font-medium rounded-full hover:from-orange-700 hover:to-orange-600 transition-all shadow-sm"
              >
                Book Now
              </a>
            </nav>
            
            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 text-neutral-900"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
          
          {/* Mobile Navigation */}
          <AnimatePresence>
            {mobileMenuOpen && (
              <motion.nav
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.3 }}
                className="md:hidden overflow-hidden bg-white rounded-b-2xl shadow-lg"
              >
                <div className="flex flex-col gap-1 py-4 px-2 border-t border-neutral-200">
                  <Link 
                    to="/meal-prep"
                    onClick={handleNavClick}
                    className="text-base text-neutral-700 hover:text-orange-600 hover:bg-orange-50 active:bg-orange-100 transition-all font-medium py-4 px-4 rounded-lg"
                  >
                    Meal Prep
                  </Link>
                  <Link 
                    to="/event-catering"
                    onClick={handleNavClick}
                    className="text-base text-neutral-700 hover:text-orange-600 hover:bg-orange-50 active:bg-orange-100 transition-all font-medium py-4 px-4 rounded-lg"
                  >
                    Event Catering
                  </Link>
                  <Link 
                    to="/#gallery" 
                    onClick={handleNavClick}
                    className="text-base text-neutral-700 hover:text-orange-600 hover:bg-orange-50 active:bg-orange-100 transition-all font-medium py-4 px-4 rounded-lg"
                  >
                    Gallery
                  </Link>
                  <div className="my-3 border-t border-neutral-200"></div>
                  <a 
                    href="#booking" 
                    onClick={handleNavClick}
                    className="w-full py-4 bg-gradient-to-r from-orange-600 to-orange-500 text-white text-center font-semibold rounded-xl hover:from-orange-700 hover:to-orange-600 active:scale-98 transition-all shadow-md"
                  >
                    Book Now
                  </a>
                </div>
              </motion.nav>
            )}
          </AnimatePresence>
        </div>
      </motion.header>
    </>
  );
}
