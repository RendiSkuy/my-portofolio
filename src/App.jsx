import React, { useState, useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';

import Sidebar from './components/Sidebar';
import Footer from './components/Footer';
import SplashScreen from './components/SplashScreen';
import SpaceBackground from './components/SpaceBackground';

import Home from './sections/Home';
import About from './sections/About';
import Dashboard from './sections/Dashboard';
import Achievements from './sections/Achievements';
import Projects from './sections/Projects';
import Resume from './sections/Resume';
import Links from './sections/Links';
import Guestbook from './sections/Guestbook';
import Contact from './sections/Contact';

function App() {
  const [isLoading, setIsLoading] = useState(true);
  const location = useLocation();

  // Scroll to top on route change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location]);

  return (
    <div className="min-h-screen text-gray-900 dark:text-[#f5f5f5] font-sans selection:bg-blue-500/20 selection:text-blue-500 flex flex-col overflow-x-hidden relative transition-colors duration-300">
      <SpaceBackground />

      {/* Splash Screen while loading */}
      {isLoading && <SplashScreen finishLoading={() => setIsLoading(false)} />}

      {!isLoading && (
        <div className="relative z-10 min-h-screen flex flex-col">
          <Sidebar />

          <main className="md:ml-[280px] pt-16 md:pt-0 flex-grow flex flex-col">
            <div className="w-full max-w-[900px] mx-auto px-4 sm:px-6 md:px-10 py-8 md:py-12 flex-grow">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<About />} />
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/achievements" element={<Achievements />} />
                <Route path="/projects" element={<Projects />} />
                <Route path="/resume" element={<Resume />} />
                <Route path="/links" element={<Links />} />
                <Route path="/guestbook" element={<Guestbook />} />
                <Route path="/contact" element={<Contact />} />
              </Routes>
            </div>
            <Footer />
          </main>
        </div>
      )}
    </div>
  );
}

export default App;
