import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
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
      <Helmet>
        <title>Eats by Michelle — Halifax Home Cook</title>
        <meta name="description" content="Chef-quality meal prep and event catering in Halifax, NS. Seasoned, satisfying, made with care." />
        <meta property="og:title" content="Eats by Michelle — Halifax Home Cook" />
        <meta property="og:description" content="Chef-quality meal prep and event catering in Halifax, NS." />
      </Helmet>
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
