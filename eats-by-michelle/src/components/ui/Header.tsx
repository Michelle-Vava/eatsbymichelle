import { useState, useEffect } from 'react';
import { motion, useScroll } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { Link } from 'react-router-dom';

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
  };

  return (
    <>
      {/* Progress bar */}
      <motion.div 
        className="fixed top-0 left-0 right-0 h-0.5 bg-neutral-900 origin-left z-50"
        style={{ scaleX: scrollYProgress }}
      />

      {/* Header - Transparent → Solid on Scroll */}
      <motion.header 
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
          isScrolled 
            ? 'backdrop-blur-xl bg-[#faf8f5]/95 shadow-lg border-b border-neutral-200' 
            : 'bg-transparent'
        }`}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4 sm:py-5">
            <Link 
              to="/" 
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="text-xl sm:text-2xl font-serif font-bold text-neutral-900 tracking-tight"
            >
              Eats by Michelle
            </Link>
            
            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-8">
              <Link to="/meal-prep" className="text-sm text-neutral-600 hover:text-neutral-900 transition-colors font-medium">
                Meal Prep
              </Link>
              <Link to="/event-catering" className="text-sm text-neutral-600 hover:text-neutral-900 transition-colors font-medium">
                Event Catering
              </Link>
              <Link to="/budget-assist" className="text-sm text-neutral-600 hover:text-neutral-900 transition-colors font-medium">
                Budget Assist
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
          {mobileMenuOpen && (
            <motion.nav
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="md:hidden py-4 border-t border-neutral-200"
            >
              <div className="flex flex-col gap-4">
                <Link 
                  to="/meal-prep"
                  onClick={handleNavClick}
                  className="text-base text-neutral-600 hover:text-neutral-900 transition-colors font-medium py-2"
                >
                  Meal Prep
                </Link>
                <Link 
                  to="/event-catering"
                  onClick={handleNavClick}
                  className="text-base text-neutral-600 hover:text-neutral-900 transition-colors font-medium py-2"
                >
                  Event Catering
                </Link>
                <Link 
                  to="/budget-assist"
                  onClick={handleNavClick}
                  className="text-base text-neutral-600 hover:text-neutral-900 transition-colors font-medium py-2"
                >
                  Budget Assist
                </Link>
                <Link 
                  to="/#gallery" 
                  onClick={handleNavClick}
                  className="text-base text-neutral-600 hover:text-neutral-900 transition-colors font-medium py-2"
                >
                  Gallery
                </Link>
                <a 
                  href="#menu" 
                  onClick={handleNavClick}
                  className="text-base text-neutral-600 hover:text-neutral-900 transition-colors font-medium py-2"
                >
                  Menu
                </a>
                <a 
                  href="#booking" 
                  onClick={handleNavClick}
                  className="w-full py-3 bg-gradient-to-r from-orange-600 to-orange-500 text-white text-center font-medium rounded-full hover:from-orange-700 hover:to-orange-600 transition-all"
                >
                  Book Now
                </a>
              </div>
            </motion.nav>
          )}
        </div>
      </motion.header>
    </>
  );
}
