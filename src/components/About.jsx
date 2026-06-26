import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Code2, Layers, Clock } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

/** Slide-up animation variant used across sections */
const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.1, ease: 'easeOut' },
  }),
};

const stats = [
  { icon: Code2, count: '3+', key: 'projects', color: '#a855f7' },
  { icon: Layers, count: '15+', key: 'technologies', color: '#06b6d4' },
  { icon: Clock, count: '2+', key: 'years', color: '#f97316' },
];

/**
 * About — bio, key stats, and a fun personal touch.
 */
export default function About() {
  const { t } = useLanguage();
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section
      id="about"
      ref={ref}
      style={{
        padding: '6rem 1.5rem',
        maxWidth: '1200px',
        margin: '0 auto',
      }}
    >
      <motion.div
        initial="hidden"
        animate={inView ? 'visible' : 'hidden'}
        variants={fadeUp}
        style={{ marginBottom: '1rem' }}
      >
        <div className="section-divider" />
        <h2 className="section-title gradient-text">{t.about.title}</h2>
      </motion.div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
        gap: '3rem',
        alignItems: 'center',
      }}>
        {/* Profile photo */}
        <motion.div
          custom={1}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          variants={fadeUp}
          style={{ display: 'flex', justifyContent: 'center' }}
        >
          <div style={{ position: 'relative' }}>
            {/* Glow ring */}
            <div style={{
              position: 'absolute',
              inset: -4,
              borderRadius: '50%',
              background: 'linear-gradient(135deg, #a855f7, #06b6d4, #f97316)',
              zIndex: 0,
              filter: 'blur(2px)',
            }} />
            {/* Avatar */}
            <div style={{
              width: 240,
              height: 240,
              borderRadius: '50%',
              background: 'linear-gradient(135deg, #1e1e2e, #13131f)',
              border: '4px solid var(--bg-primary)',
              position: 'relative',
              zIndex: 1,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              overflow: 'hidden',
              fontSize: '5rem',
            }}>
              {/* Replace src with your photo */}
              <img
                src="/assets/profile.jpg"
                alt="Yassine Taboudrarte — Full-Stack Developer"
                style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '50%' }}
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                  e.currentTarget.parentElement.innerHTML = '<span style="font-size:5rem">👨‍💻</span>';
                }}
              />
            </div>

            {/* Floating badge */}
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
              style={{
                position: 'absolute',
                bottom: 8,
                right: -12,
                background: 'rgba(15,15,26,0.9)',
                border: '1px solid rgba(168,85,247,0.4)',
                borderRadius: 12,
                padding: '0.4rem 0.8rem',
                fontSize: '0.75rem',
                fontFamily: 'Poppins, sans-serif',
                fontWeight: 600,
                color: '#a855f7',
                zIndex: 2,
                backdropFilter: 'blur(10px)',
                whiteSpace: 'nowrap',
              }}
            >
              🇲🇦 Mohammedia
            </motion.div>
          </div>
        </motion.div>

        {/* Text content */}
        <div>
          <motion.p
            custom={2}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
            variants={fadeUp}
            style={{
              color: '#94a3b8',
              fontSize: '1.05rem',
              lineHeight: 1.8,
              marginBottom: '2rem',
            }}
          >
            {t.about.bio}
          </motion.p>

          {/* Stats */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: '1rem',
            marginBottom: '1.5rem',
          }}>
            {stats.map((stat, i) => (
              <motion.div
                key={stat.key}
                custom={i + 3}
                initial="hidden"
                animate={inView ? 'visible' : 'hidden'}
                variants={fadeUp}
                className="glass-card"
                style={{
                  padding: '1.25rem 1rem',
                  textAlign: 'center',
                  borderColor: `${stat.color}30`,
                }}
              >
                <stat.icon size={20} color={stat.color} style={{ margin: '0 auto 0.5rem' }} />
                <div style={{
                  fontFamily: 'Poppins, sans-serif',
                  fontWeight: 800,
                  fontSize: '1.6rem',
                  color: stat.color,
                  lineHeight: 1,
                  marginBottom: '0.25rem',
                }}>
                  {stat.count}
                </div>
                <div style={{ color: '#94a3b8', fontSize: '0.75rem', fontFamily: 'Poppins, sans-serif' }}>
                  {t.about.stats[stat.key]}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Fun fact */}
          <motion.div
            custom={6}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
            variants={fadeUp}
            style={{
              padding: '1rem 1.25rem',
              borderRadius: 12,
              background: 'rgba(168,85,247,0.08)',
              border: '1px solid rgba(168,85,247,0.2)',
              color: '#94a3b8',
              fontSize: '0.9rem',
              lineHeight: 1.6,
            }}
          >
            {t.about.fun}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
