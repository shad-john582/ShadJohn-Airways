import { useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { AirlineProvider } from './hooks/AirlineProvider';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { SignInModal } from './components/SignInModal';
import { LegalModal } from './components/LegalModal';
import { HomePage } from './pages/HomePage';
import { FlightResultsPage } from './pages/FlightResultsPage';
import { ManageBookingPage } from './pages/ManageBookingPage';
import { FlightStatusPage } from './pages/FlightStatusPage';
import { DestinationsPage } from './pages/DestinationsPage';
import { ExperiencePage } from './pages/ExperiencePage';
import { AboutPage } from './pages/AboutPage';

function ScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.replace('#', ''));
      if (target) {
        setTimeout(() => target.scrollIntoView({ behavior: 'smooth' }), 60);
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname, hash]);

  return null;
}

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <AirlineProvider>
        <BrowserRouter>
          <ScrollManager />
          <div className="flex min-h-screen flex-col bg-[#050C1B] text-[#F8FAFC]">
            <Navbar />
            <div className="flex-1">
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/flights" element={<FlightResultsPage />} />
                <Route path="/manage-booking" element={<ManageBookingPage />} />
                <Route path="/flight-status" element={<FlightStatusPage />} />
                <Route path="/destinations" element={<DestinationsPage />} />
                <Route path="/experience" element={<ExperiencePage />} />
                <Route path="/about" element={<AboutPage />} />
                <Route path="*" element={<HomePage />} />
              </Routes>
            </div>
            <Footer />
            <SignInModal />
            <LegalModal />
          </div>
        </BrowserRouter>
      </AirlineProvider>
    </MotionConfig>
  );
}

export default App;
