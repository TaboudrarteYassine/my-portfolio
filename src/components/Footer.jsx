import React from 'react';
import { Mail } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { useLanguage } from '../context/LanguageContext';

const SOCIALS = [
  { icon: FaGithub, href: 'https://github.com/TaboudrarteYassine', label: 'GitHub' },
  { icon: FaLinkedin, href: 'https://www.linkedin.com/in/yassine-taboudrarte-1851322b0', label: 'LinkedIn' },
  { icon: Mail, href: 'mailto:taboudrartyassine2@gmail.com', label: 'Email' },
];

/**
 * Footer — simple dark footer with socials, copyright, and tech attribution.
 */
export default function Footer() {
  const { t } = useLanguage();
  const year = new Date().getFullYear();

  return (
    <footer style={{
      borderTop: '1px solid rgba(255, 255, 255, 0.05)',
      backgroundColor: '#07070d',
      padding: '4rem 2rem 2rem 2rem',
      position: 'relative',
      zIndex: 10,
    }}>
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        display: 'flex',
        flexDirection: 'column',
        gap: '2.5rem',
      }}>
        {/* Top Section */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '2rem',
        }}>
          <div>
            <div style={{
              fontFamily: 'Poppins, sans-serif',
              fontWeight: 800,
              fontSize: '1.1rem',
              background: 'linear-gradient(135deg, #a855f7, #06b6d4)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              marginBottom: '0.25rem',
            }}>
              &lt;Yassine.T /&gt;
            </div>
            <p style={{ color: '#475569', fontSize: '0.8rem' }}>
              Full-Stack Web Developer · Mohammedia, Morocco
            </p>
          </div>

          {/* Social Icons */}
          <div style={{ display: 'flex', gap: '0.75rem' }}>
            {SOCIALS.map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target={label !== 'Email' ? '_blank' : undefined}
                rel="noopener noreferrer"
                aria-label={label}
                style={{
                  width: 38,
                  height: 38,
                  borderRadius: 10,
                  background: 'rgba(255,255,255,0.05)',
                  border: '1px solid rgba(255,255,255,0.08)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#94a3b8',
                  textDecoration: 'none',
                  transition: 'all 0.2s',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = '#a855f7';
                  e.currentTarget.style.borderColor = 'rgba(168,85,247,0.4)';
                  e.currentTarget.style.background = 'rgba(168,85,247,0.1)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = '#94a3b8';
                  e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)';
                  e.currentTarget.style.background = 'rgba(255,255,255,0.05)';
                }}
              >
                <Icon size={16} />
              </a>
            ))}
          </div>
        </div>

        {/* Copyright */}
        <div style={{
          color: '#475569',
          fontSize: '0.82rem',
          display: 'flex',
          alignItems: 'center',
          gap: '0.3rem',
          flexWrap: 'wrap',
          justifyContent: 'center',
        }}>
          <span>© {year} Yassine Taboudrarte —</span>
          <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
            {t.footer.made}
          </span>
          <span>· {t.footer.rights}</span>
        </div>

        {/* Social Icons */}
        <div style={{ display: 'flex', gap: '0.75rem' }}>
          {SOCIALS.map(({ icon: Icon, href, label }) => (
            <a
              key={label}
              href={href}
              target={label !== 'Email' ? '_blank' : undefined}
              rel="noopener noreferrer"
              aria-label={label}
              style={{
                width: 38,
                height: 38,
                borderRadius: 10,
                background: 'rgba(255,255,255,0.05)',
                border: '1px solid rgba(255,255,255,0.08)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#94a3b8',
                textDecoration: 'none',
                transition: 'all 0.2s',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = '#a855f7';
                e.currentTarget.style.borderColor = 'rgba(168,85,247,0.4)';
                e.currentTarget.style.background = 'rgba(168,85,247,0.1)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = '#94a3b8';
                e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)';
                e.currentTarget.style.background = 'rgba(255,255,255,0.05)';
              }}
            >
              <Icon size={16} />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
