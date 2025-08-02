import React, { useState } from "react";
import { Route, BrowserRouter as Router, Routes } from "react-router-dom";

// Assuming your pages and components are in these paths
import { Home, About, Projects, Contact } from "./pages";
import Navbar from "./components/Navbar";
import ThemeToggle from "./components/ThemeToggle";
import BackToTop from "./components/BackToTop";

import ParticleAnimation from "./components/ParticleAnimation.jsx"; 

const App = () => {

  const [isLoading, setIsLoading] = useState(true);

  return (
    <Router>
      {isLoading ? (
        <ParticleAnimation
          text="Harsh"
          onAnimationComplete={() => setIsLoading(false)}
        />
      ) : (
        <main className="bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 dark:from-gray-900 dark:via-slate-900 dark:to-gray-800 min-h-screen transition-all duration-300">
          <ThemeToggle />
          <Navbar />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
          <BackToTop />
        </main>
      )}
    </Router>
  );
};

export default App;
