import React, { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import {
  SiHtml5, SiCss, SiTailwindcss, SiBootstrap, SiJavascript, SiJquery, SiReact,
  SiPhp, SiLaravel, SiMysql,
  SiGit, SiGithub, SiPostman,
} from 'react-icons/si';
import { useLanguage } from '../context/LanguageContext';

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: i * 0.08, ease: 'easeOut' },
  }),
};

const SKILL_DATA = {
  frontend: [
    { name: 'HTML5', icon: SiHtml5, color: '#e34f26', level: 95 },
    { name: 'CSS3', icon: SiCss, color: '#1572b6', level: 90 },
    { name: 'Tailwind CSS', icon: SiTailwindcss, color: '#38bdf8', level: 85 },
    { name: 'Bootstrap', icon: SiBootstrap, color: '#7952b3', level: 80 },
    { name: 'JavaScript', icon: SiJavascript, color: '#f7df1e', level: 85 },
    { name: 'jQuery', icon: SiJquery, color: '#0769ad', level: 80 },
    { name: 'React.js', icon: SiReact, color: '#61dafb', level: 75 },
  ],
  backend: [
    { name: 'PHP', icon: SiPhp, color: '#8892be', level: 90 },
    { name: 'Laravel 11', icon: SiLaravel, color: '#ff2d20', level: 88 },
    { name: 'MySQL', icon: SiMysql, color: '#4479a1', level: 85 },
  ],
  tools: [
    { name: 'Git', icon: SiGit, color: '#f05032', level: 85 },
    { name: 'GitHub', icon: SiGithub, color: '#f8fafc', level: 85 },
    { name: 'VS Code', icon: null, emoji: '💻', color: '#007acc', level: 95 },
    { name: 'Postman', icon: SiPostman, color: '#ff6c37', level: 80 },
  ],
  other: [
    { name: 'REST APIs', icon: null, emoji: '🔌', color: '#a855f7', level: 85 },
    { name: 'AJAX', icon: null, emoji: '⚡', color: '#06b6d4', level: 85 },
    { name: 'CMI Payment', icon: null, emoji: '💳', color: '#f97316', level: 70 },
    { name: 'TCPDF', icon: null, emoji: '📄', color: '#ec4899', level: 75 },
  ],
};

/** Animated bar that fills when in view */
function SkillBar({ name, level, color, icon: Icon, emoji, index }) {
  const [hovered, setHovered] = useState(false);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });

  return (
    <motion.div
      ref={ref}
      custom={index}
      initial="hidden"
      animate={inView ? 'visible' : 'hidden'}
      variants={fadeUp}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        padding: '1rem 1.25rem',
        borderRadius: 12,
        background: hovered ? `${color}12` : 'rgba(255,255,255,0.04)',
        border: `1px solid ${hovered ? color + '40' : 'rgba(255,255,255,0.08)'}`,
        transition: 'background 0.3s, border-color 0.3s',
        cursor: 'default',
      }}
    >
      {/* Icon + Name row */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.6rem' }}>
        {Icon
          ? <Icon size={20} color={color} />
          : <span style={{ fontSize: '1.1rem' }}>{emoji}</span>
        }
        <span style={{
          fontFamily: 'Poppins, sans-serif',
          fontWeight: 600,
          fontSize: '0.9rem',
          color: '#f8fafc',
        }}>
          {name}
        </span>
        <span style={{
          marginLeft: 'auto',
          fontFamily: 'Poppins, sans-serif',
          fontWeight: 700,
          fontSize: '0.8rem',
          color,
        }}>
          {level}%
        </span>
      </div>

      {/* Progress bar */}
      <div style={{
        height: 5,
        borderRadius: 3,
        background: 'rgba(255,255,255,0.08)',
        overflow: 'hidden',
      }}>
        <motion.div
          initial={{ width: 0 }}
          animate={inView ? { width: `${level}%` } : { width: 0 }}
          transition={{ duration: 1, delay: index * 0.05, ease: 'easeOut' }}
          style={{
            height: '100%',
            borderRadius: 3,
            background: `linear-gradient(90deg, ${color}, ${color}99)`,
          }}
        />
      </div>
    </motion.div>
  );
}

/**
 * Skills — categorized skills with animated progress bars and icon tooltips.
 */
export default function Skills() {
  const { t } = useLanguage();
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const [activeTab, setActiveTab] = useState('frontend');

  const categories = ['frontend', 'backend', 'tools', 'other'];
  const tabColors = {
    frontend: '#06b6d4',
    backend: '#ff2d20',
    tools: '#f97316',
    other: '#a855f7',
  };

  return (
    <section
      id="skills"
      ref={ref}
      style={{
        padding: '6rem 1.5rem',
        background: 'rgba(255,255,255,0.01)',
        borderTop: '1px solid rgba(255,255,255,0.05)',
        borderBottom: '1px solid rgba(255,255,255,0.05)',
      }}
    >
      <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
        <motion.div
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          variants={fadeUp}
          style={{ marginBottom: '3rem', textAlign: 'center' }}
        >
          <div className="section-divider" style={{ margin: '0 auto 1rem' }} />
          <h2 className="section-title gradient-text">{t.skills.title}</h2>
          <p className="section-subtitle">{t.skills.subtitle}</p>
        </motion.div>

        {/* Category tabs */}
        <motion.div
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          variants={fadeUp}
          custom={1}
          style={{
            display: 'flex',
            gap: '0.5rem',
            flexWrap: 'wrap',
            justifyContent: 'center',
            marginBottom: '2.5rem',
          }}
        >
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveTab(cat)}
              style={{
                padding: '0.5rem 1.25rem',
                borderRadius: '50px',
                border: `1px solid ${activeTab === cat ? tabColors[cat] + '80' : 'rgba(255,255,255,0.1)'}`,
                background: activeTab === cat ? `${tabColors[cat]}18` : 'transparent',
                color: activeTab === cat ? tabColors[cat] : '#94a3b8',
                fontFamily: 'Poppins, sans-serif',
                fontWeight: 600,
                fontSize: '0.85rem',
                cursor: 'pointer',
                transition: 'all 0.2s',
                textTransform: 'capitalize',
              }}
            >
              {t.skills.categories[cat]}
            </button>
          ))}
        </motion.div>

        {/* Skills grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: '0.85rem',
        }}>
          {SKILL_DATA[activeTab].map((skill, i) => (
            <SkillBar
              key={skill.name}
              {...skill}
              index={i}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
