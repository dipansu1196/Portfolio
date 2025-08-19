import React from 'react';
import { ThemeProvider, useTheme } from './contexts/ThemeContext';
import AnimatedBackground from './components/AnimatedBackground';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Certifications from './components/Certifications';
import Projects from './components/Projects';
import Contact from './components/Contact';

function AppContent() {
  const { isDark } = useTheme();
  
  return (
    <div className={`min-h-screen relative transition-colors duration-500 ${
      isDark 
        ? 'bg-gradient-to-br from-[#0a0118] via-[#1a0b2e] via-[#2d1b69] to-[#4c1d95]' 
        : 'bg-gradient-to-br from-slate-50 via-blue-50 via-indigo-50 to-purple-100'
    }`}>
      <AnimatedBackground />
      <div className="relative z-10">
        <Navbar />
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Certifications />
        <Projects />
        <Contact />
      </div>
    </div>
  );
}

function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
}

export default App;