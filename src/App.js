import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// Components
import Header from './components/Header';
import Footer from './components/Footer';
import BloodBuddy from './components/BloodBuddy';

// Pages
import Home from './pages/Home';
import HowItWorks from './pages/HowItWorks';
import UpcomingDrives from './pages/UpcomingDrives';
import Blog from './pages/Blog';
import Contact from './pages/Contact';
import RegisterDonor from './pages/RegisterDonor';

/**
 * Main App Component
 * Blood donation website with React Router, Tailwind CSS, and Framer Motion animations
 */
function App() {
  return (
    <Router>
      <div className="flex flex-col min-h-screen">
        <Header />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/how-it-works" element={<HowItWorks />} />
            <Route path="/drives" element={<UpcomingDrives />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/register" element={<RegisterDonor />} />
          </Routes>
        </main>
        <Footer />
        
        {/* AI Chat Assistant - Available on all pages */}
        <BloodBuddy />
      </div>
    </Router>
  );
}

export default App;
