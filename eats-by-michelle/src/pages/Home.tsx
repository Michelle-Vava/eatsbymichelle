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
      <HeroSection />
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
