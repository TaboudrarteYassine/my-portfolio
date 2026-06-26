import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Download, Menu, X, Globe } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const NAV_ITEMS = ['about', 'skills', 'projects', 'education', 'contact'];

/**
 * Navbar — sticky, blurs on scroll, highlights active section,
 * has a CV download button and language toggle.
 */
export default function Navbar() {
  const { t, lang, toggleLang } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  // Blur navbar on scroll
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Track active section via IntersectionObserver
  useEffect(() => {
    const observers = [];
    NAV_ITEMS.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(
        ([entry]) => { if (entry.isIntersecting) setActiveSection(id); },
        { rootMargin: '-40% 0px -55% 0px' }
      );
      obs.observe(el);
      observers.push(obs);
    });
    return () => observers.forEach((o) => o.disconnect());
  }, []);

  const scrollTo = (id) => {
    setMobileOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 1000,
          padding: '0 1.5rem',
          transition: 'background 0.3s, box-shadow 0.3s',
          background: scrolled
            ? 'rgba(15,15,26,0.85)'
            : 'transparent',
          backdropFilter: scrolled ? 'blur(20px)' : 'none',
          WebkitBackdropFilter: scrolled ? 'blur(20px)' : 'none',
          borderBottom: scrolled ? '1px solid rgba(255,255,255,0.06)' : 'none',
          boxShadow: scrolled ? '0 4px 30px rgba(0,0,0,0.3)' : 'none',
        }}
      >
        <nav style={{
          maxWidth: '1200px',
          margin: '0 auto',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          height: '70px',
        }}>
          {/* Logo */}
          <a
            href="#"
            onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
            style={{
              fontFamily: 'Poppins, sans-serif',
              fontWeight: 800,
              fontSize: '1.4rem',
              textDecoration: 'none',
              background: 'linear-gradient(135deg, #a855f7, #06b6d4)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              letterSpacing: '-0.5px',
            }}
          >
            &lt;Yassine.T /&gt;
          </a>

          {/* Desktop Nav */}
          <ul style={{
            display: 'flex',
            listStyle: 'none',
            gap: '0.25rem',
            alignItems: 'center',
          }} className="desktop-nav">
            {NAV_ITEMS.map((id) => (
              <li key={id}>
                <button
                  onClick={() => scrollTo(id)}
                  style={{
                    background: 'none',
                    border: 'none',
                    color: activeSection === id ? '#a855f7' : '#94a3b8',
                    fontFamily: 'Poppins, sans-serif',
                    fontWeight: 500,
                    fontSize: '0.9rem',
                    cursor: 'pointer',
                    padding: '0.5rem 0.85rem',
                    borderRadius: '8px',
                    transition: 'color 0.2s, background 0.2s',
                    position: 'relative',
                    textTransform: 'capitalize',
                  }}
                  onMouseEnter={(e) => {
                    if (activeSection !== id) e.currentTarget.style.color = '#f8fafc';
                    e.currentTarget.style.background = 'rgba(255,255,255,0.05)';
                  }}
                  onMouseLeave={(e) => {
                    if (activeSection !== id) e.currentTarget.style.color = '#94a3b8';
                    e.currentTarget.style.background = 'none';
                  }}
                >
                  {t.nav[id]}
                  {activeSection === id && (
                    <motion.div
                      layoutId="nav-indicator"
                      style={{
                        position: 'absolute',
                        bottom: 4,
                        left: '50%',
                        transform: 'translateX(-50%)',
                        width: 4,
                        height: 4,
                        borderRadius: '50%',
                        background: 'linear-gradient(135deg, #a855f7, #06b6d4)',
                      }}
                    />
                  )}
                </button>
              </li>
            ))}
          </ul>

          {/* Right side actions */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            {/* Language Toggle */}
            <button
              onClick={toggleLang}
              title="Toggle language"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.4rem',
                background: 'rgba(255,255,255,0.06)',
                border: '1px solid rgba(255,255,255,0.1)',
                color: '#94a3b8',
                fontFamily: 'Poppins, sans-serif',
                fontWeight: 600,
                fontSize: '0.8rem',
                cursor: 'pointer',
                padding: '0.4rem 0.75rem',
                borderRadius: '50px',
                transition: 'all 0.2s',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = '#a855f7';
                e.currentTarget.style.borderColor = 'rgba(168,85,247,0.4)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = '#94a3b8';
                e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)';
              }}
            >
              <Globe size={14} />
              {lang === 'en' ? 'FR' : 'EN'}
            </button>

            {/* CV Download */}
            <a
              href="/assets/cv.pdf"
              download="Yassine_Taboudrarte_CV.pdf"
              className="btn-primary"
              style={{ fontSize: '0.85rem', padding: '0.5rem 1.1rem' }}
            >
              <Download size={14} />
              {t.nav.downloadCV}
            </a>

            {/* Mobile hamburger */}
            <button
              onClick={() => setMobileOpen((o) => !o)}
              style={{
                display: 'none',
                background: 'none',
                border: 'none',
                color: '#f8fafc',
                cursor: 'pointer',
                padding: '0.25rem',
              }}
              className="mobile-menu-btn"
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </nav>
      </motion.header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            style={{
              position: 'fixed',
              top: '70px',
              left: 0,
              right: 0,
              zIndex: 999,
              background: 'rgba(15,15,26,0.97)',
              backdropFilter: 'blur(20px)',
              borderBottom: '1px solid rgba(255,255,255,0.06)',
              padding: '1.5rem',
            }}
          >
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              {NAV_ITEMS.map((id) => (
                <li key={id}>
                  <button
                    onClick={() => scrollTo(id)}
                    style={{
                      width: '100%',
                      background: 'none',
                      border: 'none',
                      color: activeSection === id ? '#a855f7' : '#f8fafc',
                      fontFamily: 'Poppins, sans-serif',
                      fontWeight: 500,
                      fontSize: '1.1rem',
                      cursor: 'pointer',
                      padding: '0.85rem 1rem',
                      borderRadius: '10px',
                      textAlign: 'left',
                      background: activeSection === id ? 'rgba(168,85,247,0.1)' : 'transparent',
                      textTransform: 'capitalize',
                    }}
                  >
                    {t.nav[id]}
                  </button>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Responsive CSS injected as style tag */}
      <style>{`
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .mobile-menu-btn { display: flex !important; }
        }
        @media (min-width: 769px) {
          .mobile-menu-btn { display: none !important; }
        }
      `}</style>
    </>
  );
}
