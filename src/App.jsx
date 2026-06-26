import React from 'react';
import { LanguageProvider } from './context/LanguageContext';
import CustomCursor from './components/CustomCursor';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Education from './components/Education';
import Contact from './components/Contact';
import Footer from './components/Footer';

/**
 * App — root component that wires the language provider, custom cursor,
 * and all page sections in a single-page scroll layout.
 */
export default function App() {
  return (
    <LanguageProvider>
      {/* Custom animated cursor (desktop only) */}
      <CustomCursor />

      {/* Sticky navigation */}
      <Navbar />

      {/* Main content */}
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Education />
        <Contact />
      </main>

      <Footer />
    </LanguageProvider>
  );
}
