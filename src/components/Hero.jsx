import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { TypeAnimation } from 'react-type-animation';
import { ArrowDown, Download } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

/**
 * ParticleCanvas — draws animated floating orbs/shapes on a canvas
 * to create a dynamic, live background for the Hero section.
 */
function ParticleCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let animId;

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    // Create particles
    const COLORS = ['rgba(168,85,247,', 'rgba(6,182,212,', 'rgba(249,115,22,', 'rgba(236,72,153,'];
    const particles = Array.from({ length: 40 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 120 + 30,
      vx: (Math.random() - 0.5) * 0.3,
      vy: (Math.random() - 0.5) * 0.3,
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
      alpha: Math.random() * 0.06 + 0.02,
    }));

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particles.forEach((p) => {
        // Move
        p.x += p.vx;
        p.y += p.vy;

        // Bounce off edges
        if (p.x < -p.r) p.x = canvas.width + p.r;
        if (p.x > canvas.width + p.r) p.x = -p.r;
        if (p.y < -p.r) p.y = canvas.height + p.r;
        if (p.y > canvas.height + p.r) p.y = -p.r;

        // Draw gradient orb
        const grd = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r);
        grd.addColorStop(0, p.color + p.alpha + ')');
        grd.addColorStop(1, p.color + '0)');
        ctx.fillStyle = grd;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      });

      animId = requestAnimationFrame(draw);
    };

    draw();
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 0,
      }}
    />
  );
}

/**
 * Hero — the first section visitors see.
 * Features: animated greeting, typewriter role cycle, CTA buttons, particle canvas.
 */
export default function Hero() {
  const { t, lang } = useLanguage();

  const scrollToWork = () => {
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
  };

  // Build typewriter sequence from locale
  const typeSequence = t.hero.roles.flatMap((role) => [role, 2500]);

  return (
    <section
      id="hero"
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
        overflow: 'hidden',
        padding: '6rem 1.5rem 4rem',
        textAlign: 'center',
        background: 'var(--bg-primary)',
      }}
    >
      {/* Animated particle background */}
      <ParticleCanvas />

      {/* Grid overlay for depth */}
      <div style={{
        position: 'absolute',
        inset: 0,
        backgroundImage: `
          linear-gradient(rgba(168,85,247,0.03) 1px, transparent 1px),
          linear-gradient(90deg, rgba(168,85,247,0.03) 1px, transparent 1px)
        `,
        backgroundSize: '60px 60px',
        pointerEvents: 'none',
        zIndex: 0,
      }} />

      {/* Content */}
      <div style={{ position: 'relative', zIndex: 1, maxWidth: '800px', width: '100%' }}>

        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.5rem',
            padding: '0.4rem 1rem',
            borderRadius: '50px',
            background: 'rgba(168,85,247,0.1)',
            border: '1px solid rgba(168,85,247,0.3)',
            color: '#a855f7',
            fontFamily: 'Poppins, sans-serif',
            fontWeight: 600,
            fontSize: '0.8rem',
            letterSpacing: '0.05em',
            marginBottom: '1.5rem',
          }}>
            <span style={{
              width: 8, height: 8, borderRadius: '50%',
              background: '#a855f7',
              animation: 'pulse 2s infinite',
            }} />
            Available for opportunities
          </span>
        </motion.div>

        {/* Greeting */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          style={{
            fontFamily: 'Poppins, sans-serif',
            fontWeight: 900,
            fontSize: 'clamp(2.5rem, 7vw, 5rem)',
            lineHeight: 1.1,
            marginBottom: '1rem',
            color: '#f8fafc',
            letterSpacing: '-0.02em',
          }}
        >
          {t.hero.greeting}
        </motion.h1>

        {/* Typewriter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          style={{
            fontFamily: 'Poppins, sans-serif',
            fontWeight: 700,
            fontSize: 'clamp(1.4rem, 4vw, 2.2rem)',
            marginBottom: '1.5rem',
            minHeight: '3rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '0.5rem',
          }}
        >
          <span style={{ color: '#94a3b8' }}>I am</span>
          <span style={{
            background: 'linear-gradient(135deg, #a855f7, #06b6d4)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
          }}>
            <TypeAnimation
              key={lang}
              sequence={typeSequence}
              repeat={Infinity}
              speed={50}
              deletingSpeed={65}
            />
          </span>
        </motion.div>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          style={{
            color: '#94a3b8',
            fontSize: 'clamp(1rem, 2.5vw, 1.15rem)',
            maxWidth: '560px',
            margin: '0 auto 2.5rem',
            lineHeight: 1.7,
          }}
        >
          {t.hero.tagline}
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}
        >
          <button onClick={scrollToWork} className="btn-primary">
            {t.hero.viewWork}
            <ArrowDown size={16} />
          </button>
          <a href="/assets/cv.pdf" download="Yassine_Taboudrarte_CV.pdf" className="btn-outline">
            <Download size={16} />
            {t.hero.downloadCV}
          </a>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          style={{ marginTop: '4rem' }}
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            style={{
              display: 'inline-flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '0.25rem',
              color: '#475569',
              fontSize: '0.75rem',
              fontFamily: 'Poppins, sans-serif',
              letterSpacing: '0.1em',
            }}
          >
            <div style={{
              width: 24,
              height: 40,
              border: '1.5px solid rgba(255,255,255,0.15)',
              borderRadius: 12,
              position: 'relative',
              display: 'flex',
              justifyContent: 'center',
              paddingTop: 6,
            }}>
              <motion.div
                animate={{ y: [0, 10, 0], opacity: [1, 0, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                style={{
                  width: 3,
                  height: 8,
                  background: 'linear-gradient(180deg, #a855f7, #06b6d4)',
                  borderRadius: 2,
                }}
              />
            </div>
          </motion.div>
        </motion.div>
      </div>

      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.5; transform: scale(1.2); }
        }
      `}</style>
    </section>
  );
}
