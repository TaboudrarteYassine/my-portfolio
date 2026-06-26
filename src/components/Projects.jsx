import React, { useRef, useState } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { ExternalLink } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';
import { useLanguage } from '../context/LanguageContext';

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.12, ease: 'easeOut' },
  }),
};

const PROJECT_META = [
  {
    key: 'syndicate',
    gradient: 'linear-gradient(135deg, #10b981, #059669)',
    emoji: '🏢',
    github: 'https://github.com/TaboudrarteYassine/syndicate',
    demo: null,
    tags: ['Laravel', 'PHP', 'MySQL', 'Tailwind CSS', 'JavaScript', 'AJAX', 'Git'],
    filter: ['Laravel', 'PHP'],
  },
  {
    key: 'influencerhub',
    gradient: 'linear-gradient(135deg, #f43f5e, #ec4899)',
    emoji: '📢',
    github: 'https://github.com/TaboudrarteYassine/influencerhub',
    demo: null,
    tags: ['Laravel', 'PHP', 'MySQL', 'Tailwind CSS', 'JavaScript', 'REST API', 'Git', 'React'],
    filter: ['Laravel', 'PHP', 'React'],
  },
  {
    key: 'gcsg',
    gradient: 'linear-gradient(135deg, #3b82f6, #1e40af)',
    emoji: '🪪',
    github: 'https://github.com/TaboudrarteYassine/GCSG',
    demo: null,
    tags: ['Laravel', 'PHP', 'MySQL', 'Tailwind CSS', 'JavaScript', 'Blade', 'Git'],
    filter: ['Laravel', 'PHP'],
  },
  {
    key: 'maqam',
    gradient: 'linear-gradient(135deg, #ff2d20, #a855f7)',
    emoji: '🛍️',
    github: 'https://github.com/TaboudrarteYassine/maqam',
    demo: null,
    tags: ['Laravel 11', 'Tailwind CSS', 'AJAX', 'MySQL', 'CMI Payment'],
    filter: ['Laravel', 'PHP'],
  },
  {
    key: 'parkease',
    gradient: 'linear-gradient(135deg, #06b6d4, #6366f1)',
    emoji: '🅿️',
    github: 'https://github.com/TaboudrarteYassine/parkease',
    demo: null,
    tags: ['PHP 8.1', 'MySQL', 'Chart.js', 'TCPDF', 'PHPMailer'],
    filter: ['PHP'],
  },
];

const ALL_FILTERS = ['All', 'Laravel', 'PHP', 'React'];

/** Single project card with hover overlay */
function ProjectCard({ meta, t, index }) {
  const [hovered, setHovered] = useState(false);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });
  const proj = t.projects[meta.key];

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
        borderRadius: 16,
        overflow: 'hidden',
        background: 'rgba(255,255,255,0.04)',
        border: '1px solid rgba(255,255,255,0.08)',
        position: 'relative',
        transition: 'transform 0.3s, box-shadow 0.3s, border-color 0.3s',
        transform: hovered ? 'translateY(-6px)' : 'translateY(0)',
        boxShadow: hovered ? '0 20px 60px rgba(0,0,0,0.4)' : 'none',
        borderColor: hovered ? 'rgba(168,85,247,0.3)' : 'rgba(255,255,255,0.08)',
      }}
    >
      {/* Thumbnail */}
      <div style={{
        height: 160,
        background: meta.gradient,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: '4rem',
        position: 'relative',
        overflow: 'hidden',
      }}>
        <span style={{ fontSize: '4rem', filter: 'drop-shadow(0 4px 12px rgba(0,0,0,0.4))' }}>
          {meta.emoji}
        </span>
        {/* Hover overlay */}
        <AnimatePresence>
          {hovered && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              style={{
                position: 'absolute',
                inset: 0,
                background: 'rgba(15,15,26,0.85)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '1rem',
              }}
            >
              <a
                href={meta.github}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.4rem',
                  padding: '0.5rem 1rem',
                  borderRadius: '50px',
                  background: 'rgba(255,255,255,0.1)',
                  border: '1px solid rgba(255,255,255,0.2)',
                  color: '#f8fafc',
                  textDecoration: 'none',
                  fontSize: '0.85rem',
                  fontFamily: 'Poppins, sans-serif',
                  fontWeight: 600,
                  transition: 'background 0.2s',
                }}
              >
                <FaGithub size={14} /> {t.projects.FaGithub}
              </a>
              {meta.demo && (
                <a
                  href={meta.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.4rem',
                    padding: '0.5rem 1rem',
                    borderRadius: '50px',
                    background: 'rgba(168,85,247,0.2)',
                    border: '1px solid rgba(168,85,247,0.4)',
                    color: '#a855f7',
                    textDecoration: 'none',
                    fontSize: '0.85rem',
                    fontFamily: 'Poppins, sans-serif',
                    fontWeight: 600,
                  }}
                >
                  <ExternalLink size={14} /> {t.projects.demo}
                </a>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Card body */}
      <div style={{ padding: '1.25rem' }}>
        <h3 style={{
          fontFamily: 'Poppins, sans-serif',
          fontWeight: 700,
          fontSize: '1.15rem',
          color: '#f8fafc',
          marginBottom: '0.5rem',
        }}>
          {proj.title}
        </h3>
        <p style={{
          color: '#94a3b8',
          fontSize: '0.875rem',
          lineHeight: 1.7,
          marginBottom: '1rem',
        }}>
          {proj.description}
        </p>

        {/* Tech badges */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
          {meta.tags.map((tag) => (
            <span key={tag} className="tech-badge">{tag}</span>
          ))}
        </div>

        {/* Bottom links */}
        <div style={{
          display: 'flex',
          gap: '0.75rem',
          marginTop: '1.25rem',
          paddingTop: '1rem',
          borderTop: '1px solid rgba(255,255,255,0.06)',
        }}>
          <a
            href={meta.github}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.3rem',
              color: '#94a3b8',
              textDecoration: 'none',
              fontSize: '0.8rem',
              fontFamily: 'Poppins, sans-serif',
              fontWeight: 500,
              transition: 'color 0.2s',
            }}
            onMouseEnter={(e) => e.currentTarget.style.color = '#a855f7'}
            onMouseLeave={(e) => e.currentTarget.style.color = '#94a3b8'}
          >
            <FaGithub size={14} /> {t.projects.FaGithub}
          </a>
          {meta.demo && (
            <a
              href={meta.demo}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.3rem',
                color: '#94a3b8',
                textDecoration: 'none',
                fontSize: '0.8rem',
                fontFamily: 'Poppins, sans-serif',
                fontWeight: 500,
                transition: 'color 0.2s',
              }}
              onMouseEnter={(e) => e.currentTarget.style.color = '#06b6d4'}
              onMouseLeave={(e) => e.currentTarget.style.color = '#94a3b8'}
            >
              <ExternalLink size={14} /> {t.projects.demo}
            </a>
          )}
        </div>
      </div>
    </motion.div>
  );
}

/**
 * Projects — card grid with filter buttons and animated hover overlays.
 */
export default function Projects() {
  const { t } = useLanguage();
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const [activeFilter, setActiveFilter] = useState('All');

  const filtered = activeFilter === 'All'
    ? PROJECT_META
    : PROJECT_META.filter((p) => p.filter.includes(activeFilter));

  return (
    <section
      id="projects"
      ref={ref}
      style={{ padding: '6rem 1.5rem', maxWidth: '1200px', margin: '0 auto' }}
    >
      <motion.div
        initial="hidden"
        animate={inView ? 'visible' : 'hidden'}
        variants={fadeUp}
        style={{ marginBottom: '3rem', textAlign: 'center' }}
      >
        <div className="section-divider" style={{ margin: '0 auto 1rem' }} />
        <h2 className="section-title gradient-text">{t.projects.title}</h2>
        <p className="section-subtitle">{t.projects.subtitle}</p>

        {/* Filter buttons */}
        <div style={{
          display: 'flex',
          gap: '0.5rem',
          justifyContent: 'center',
          flexWrap: 'wrap',
          marginTop: '1rem',
        }}>
          <span style={{ color: '#94a3b8', fontSize: '0.85rem', alignSelf: 'center' }}>
            {t.projects.filter}
          </span>
          {ALL_FILTERS.map((f) => (
            <button
              key={f}
              onClick={() => setActiveFilter(f)}
              style={{
                padding: '0.35rem 1rem',
                borderRadius: '50px',
                border: `1px solid ${activeFilter === f ? 'rgba(168,85,247,0.6)' : 'rgba(255,255,255,0.1)'}`,
                background: activeFilter === f ? 'rgba(168,85,247,0.15)' : 'transparent',
                color: activeFilter === f ? '#a855f7' : '#94a3b8',
                fontFamily: 'Poppins, sans-serif',
                fontWeight: 600,
                fontSize: '0.8rem',
                cursor: 'pointer',
                transition: 'all 0.2s',
              }}
            >
              {f === 'All' ? t.projects.all : f}
            </button>
          ))}
        </div>
      </motion.div>

      <AnimatePresence mode="wait">
        <motion.div
          key={activeFilter}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.3 }}
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '1.5rem',
          }}
        >
          {filtered.map((meta, i) => (
            <ProjectCard key={meta.key} meta={meta} t={t} index={i} />
          ))}
        </motion.div>
      </AnimatePresence>
    </section>
  );
}
