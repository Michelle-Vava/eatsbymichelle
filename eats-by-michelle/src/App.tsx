// Clean, component-based App.tsx with routing
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import Header from './components/ui/Header';
import Footer from './components/ui/Footer';
import ScrollToTop from './components/ui/ScrollToTop';
import Home from './pages/Home';
import MealPrep from './pages/MealPrep';
import EventCatering from './pages/EventCatering';
import Book from './pages/Book';
import GalleryPage from './pages/Gallery';
import SplashScreen from './components/mobile/SplashScreen';
import PageTransition from './components/mobile/PageTransition';
import BottomNav from './components/mobile/BottomNav';

function AppContent() {
  const location = useLocation();

  return (
    <div className="min-h-screen bg-[#faf8f5]">
      <SplashScreen />
      <ScrollToTop />
      <Header />
      
      <main className="relative overflow-hidden pb-16 md:pb-0">
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={
              <PageTransition>
                <Home />
              </PageTransition>
            } />
            <Route path="/meal-prep" element={
              <PageTransition>
                <MealPrep />
              </PageTransition>
            } />
            <Route path="/event-catering" element={
              <PageTransition>
                <EventCatering />
              </PageTransition>
            } />
            <Route path="/book" element={
              <PageTransition>
                <Book />
              </PageTransition>
            } />
            <Route path="/gallery" element={
              <PageTransition>
                <GalleryPage />
              </PageTransition>
            } />
          </Routes>
        </AnimatePresence>
      </main>

      <Footer />
      <BottomNav />
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}
