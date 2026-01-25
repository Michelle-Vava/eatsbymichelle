// Clean, component-based App.tsx with routing
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import Header from './components/ui/Header';
import Footer from './components/ui/Footer';
import BottomNav from './components/mobile/BottomNav';
import FloatingActionButton from './components/mobile/FloatingActionButton';
import SplashScreen from './components/mobile/SplashScreen';
import PageTransition from './components/mobile/PageTransition';
import Home from './pages/Home';
import MealPrep from './pages/MealPrep';
import EventCatering from './pages/EventCatering';
import MobileServices from './pages/MobileServices';

function AppContent() {
  const location = useLocation();

  return (
    <div className="min-h-screen bg-[#faf8f5] pb-20 md:pb-0">
      <Header />
      
      <main className="relative overflow-hidden">
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<PageTransition><Home /></PageTransition>} />
            <Route path="/meal-prep" element={<PageTransition><MealPrep /></PageTransition>} />
            <Route path="/event-catering" element={<PageTransition><EventCatering /></PageTransition>} />
            <Route path="/mobile-services" element={<PageTransition><MobileServices /></PageTransition>} />
          </Routes>
        </AnimatePresence>
      </main>

      <Footer />
      
      {/* Mobile-only components */}
      <BottomNav />
      <FloatingActionButton />
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <SplashScreen />
      <AppContent />
    </Router>
  );
}
