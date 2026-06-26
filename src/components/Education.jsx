import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { GraduationCap, MapPin, Calendar } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.1, ease: 'easeOut' },
  }),
};

/**
 * Education — vertical timeline with animated entries and certifications.
 */
export default function Education() {
  const { t } = useLanguage();
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section
      id="education"
      ref={ref}
      style={{
        padding: '6rem 1.5rem',
        background: 'rgba(255,255,255,0.01)',
        borderTop: '1px solid rgba(255,255,255,0.05)',
        borderBottom: '1px solid rgba(255,255,255,0.05)',
      }}
    >
      <div style={{ maxWidth: '800px', margin: '0 auto' }}>
        <motion.div
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          variants={fadeUp}
          style={{ marginBottom: '3.5rem', textAlign: 'center' }}
        >
          <div className="section-divider" style={{ margin: '0 auto 1rem' }} />
          <h2 className="section-title gradient-text">{t.education.title}</h2>
          <p className="section-subtitle">{t.education.subtitle}</p>
        </motion.div>

        {/* Timeline */}
        <div style={{ position: 'relative' }}>
          {/* Vertical line */}
          <div style={{
            position: 'absolute',
            left: 24,
            top: 0,
            bottom: 0,
            width: 2,
            background: 'linear-gradient(180deg, #a855f7, #06b6d4, rgba(6,182,212,0))',
            borderRadius: 1,
          }} />

          {t.education.items.map((item, idx) => (
            <motion.div
              key={idx}
              custom={idx + 1}
              initial="hidden"
              animate={inView ? 'visible' : 'hidden'}
              variants={fadeUp}
              style={{
                display: 'flex',
                gap: '1.5rem',
                marginBottom: '2.5rem',
                position: 'relative',
              }}
            >
              {/* Timeline dot */}
              <div style={{
                flexShrink: 0,
                width: 48,
                height: 48,
                borderRadius: '50%',
                background: item.current
                  ? 'linear-gradient(135deg, #a855f7, #06b6d4)'
                  : 'rgba(255,255,255,0.06)',
                border: `2px solid ${item.current ? 'transparent' : 'rgba(255,255,255,0.1)'}`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                zIndex: 1,
                flexShrink: 0,
                boxShadow: item.current ? '0 0 20px rgba(168,85,247,0.4)' : 'none',
              }}>
                <GraduationCap size={20} color="#f8fafc" />
              </div>

              {/* Content card */}
              <div
                className="glass-card"
                style={{
                  flex: 1,
                  padding: '1.5rem',
                  borderColor: item.current ? 'rgba(168,85,247,0.2)' : 'rgba(255,255,255,0.08)',
                }}
              >
                {item.current && (
                  <span style={{
                    display: 'inline-block',
                    padding: '0.2rem 0.65rem',
                    borderRadius: '50px',
                    background: 'rgba(168,85,247,0.15)',
                    border: '1px solid rgba(168,85,247,0.3)',
                    color: '#a855f7',
                    fontSize: '0.7rem',
                    fontFamily: 'Poppins, sans-serif',
                    fontWeight: 700,
                    letterSpacing: '0.05em',
                    marginBottom: '0.75rem',
                    textTransform: 'uppercase',
                  }}>
                    ● Current
                  </span>
                )}

                <h3 style={{
                  fontFamily: 'Poppins, sans-serif',
                  fontWeight: 700,
                  fontSize: '1.1rem',
                  color: '#f8fafc',
                  marginBottom: '0.5rem',
                }}>
                  {item.degree}
                </h3>

                <div style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: '1rem',
                  marginBottom: '0.75rem',
                }}>
                  <span style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.3rem',
                    color: '#94a3b8',
                    fontSize: '0.85rem',
                  }}>
                    <GraduationCap size={13} color="#a855f7" />
                    {item.school}
                  </span>
                  <span style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.3rem',
                    color: '#94a3b8',
                    fontSize: '0.85rem',
                  }}>
                    <MapPin size={13} color="#06b6d4" />
                    {item.location}
                  </span>
                  <span style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.3rem',
                    color: '#94a3b8',
                    fontSize: '0.85rem',
                  }}>
                    <Calendar size={13} color="#f97316" />
                    {item.period}
                  </span>
                </div>

                <p style={{ color: '#94a3b8', fontSize: '0.9rem', lineHeight: 1.7 }}>
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>


      </div>
    </section>
  );
}
