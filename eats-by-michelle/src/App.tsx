// Clean, component-based App.tsx with routing
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import Header from './components/ui/Header';
import Footer from './components/ui/Footer';
import Home from './pages/Home';
import MealPrep from './pages/MealPrep';
import EventCatering from './pages/EventCatering';

function AppContent() {
  const location = useLocation();

  return (
    <div className="min-h-screen bg-[#faf8f5]">
      <Header />
      
      <main className="relative overflow-hidden">
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<Home />} />
            <Route path="/meal-prep" element={<MealPrep />} />
            <Route path="/event-catering" element={<EventCatering />} />
          </Routes>
        </AnimatePresence>
      </main>

      <Footer />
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
