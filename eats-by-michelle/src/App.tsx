// Clean, component-based App.tsx with routing
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/ui/Header';
import Footer from './components/ui/Footer';
import MobileCTA from './components/ui/MobileCTA';
import Home from './pages/Home';
import MealPrep from './pages/MealPrep';
import EventCatering from './pages/EventCatering';
import BudgetAssist from './pages/BudgetAssist';

export default function App() {
  return (
    <Router>
      <div className="min-h-screen bg-[#faf8f5]">
        <Header />
        
        <main className="relative">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/meal-prep" element={<MealPrep />} />
            <Route path="/event-catering" element={<EventCatering />} />
            <Route path="/budget-assist" element={<BudgetAssist />} />
          </Routes>
        </main>

        <Footer />
        <MobileCTA />
      </div>
    </Router>
  );
}
