import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import HeroSection from '../components/sections/HeroSection';
import AboutBrand from '../components/sections/AboutBrand';
import Experience from '../components/sections/Experience';
import WhyChoose from '../components/sections/WhyChoose';
import SwipeableServices from '../components/sections/SwipeableServices';
import Menu from '../components/sections/Menu';
import CustomMenuPromiseSection from '../components/sections/CustomMenuPromiseSection';
import Gallery from '../components/sections/Gallery';
import PaymentInfo from '../components/sections/PaymentInfo';
import Booking from '../components/sections/Booking';

export default function Home() {
  const location = useLocation();
  
  // Calculate delay based on time since page load AND splash screen history
  // Only delay if it's the very first load of the session (Splash Screen showing)
  const isInitialSession = typeof sessionStorage !== 'undefined' && !sessionStorage.getItem('splashShown');
  
  // If splash is showing, delay hero. Otherwise show immediately.
  const heroDelay = isInitialSession ? 2.2 : 0;

  useEffect(() => {
    // Handle hash navigation when component mounts
    if (location.hash) {
      const element = document.querySelector(location.hash);
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 100);
      }
    }
  }, [location]);

  return (
    <>
      <HeroSection initialDelay={heroDelay} />
      <AboutBrand />
      <Experience />
      <WhyChoose />
      <SwipeableServices />
      <Menu />
      <CustomMenuPromiseSection />
      <Gallery />
      <PaymentInfo />
      <Booking />
    </>
  );
}
