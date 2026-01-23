// Clean, component-based App.tsx
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import Experience from './components/Experience';
import WhyChoose from './components/WhyChoose';
import Services from './components/Services';
import Gallery from './components/Gallery';
import Menu from './components/Menu';
import Booking from './components/Booking';
import MobileCTA from './components/MobileCTA';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-[#faf8f5]">
      <Header />
      
      <main className="relative">
        <HeroSection />
        <Experience />
        <WhyChoose />
        <Services />
        <Gallery />
        <Menu />
        <Booking />
      </main>

      <MobileCTA />
      <Footer />
    </div>
  );
}
