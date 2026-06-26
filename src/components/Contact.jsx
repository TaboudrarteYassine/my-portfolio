import React, { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Send, Mail, MapPin, CheckCircle, AlertCircle } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { useLanguage } from '../context/LanguageContext';

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.1, ease: 'easeOut' },
  }),
};

const SOCIAL_LINKS = [
  {
    icon: Mail,
    label: 'Email',
    href: 'mailto:taboudrartyassine2@gmail.com',
    value: 'taboudrartyassine2@gmail.com',
    color: '#a855f7',
  },
  {
    icon: FaGithub,
    label: 'GitHub',
    href: 'https://github.com/TaboudrarteYassine',
    value: 'github.com/TaboudrarteYassine',
    color: '#f8fafc',
  },
  {
    icon: FaLinkedin,
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/yassine-taboudrarte-1851322b0',
    value: 'linkedin.com/in/yassine-taboudrarte-1851322b0',
    color: '#0077b5',
  },
];

/**
 * Contact — form with validation, social links, and location info.
 */
export default function Contact() {
  const { t } = useLanguage();
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState(null); // 'success' | 'error' | 'sending'

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Name is required.';
    if (!form.email.trim() || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(form.email)) e.email = 'Valid email is required.';
    if (!form.message.trim() || form.message.length < 10) e.message = 'Message must be at least 10 characters.';
    return e;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
    if (errors[name]) setErrors((err) => ({ ...err, [name]: '' }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }

    setStatus('sending');
    // Simulate sending (replace with EmailJS integration)
    await new Promise((r) => setTimeout(r, 1500));
    setStatus('success');
    setForm({ name: '', email: '', message: '' });
    setTimeout(() => setStatus(null), 5000);
  };

  const inputStyle = (field) => ({
    width: '100%',
    padding: '0.85rem 1rem',
    borderRadius: 10,
    background: 'rgba(255,255,255,0.05)',
    border: `1px solid ${errors[field] ? '#ef4444' : 'rgba(255,255,255,0.1)'}`,
    color: '#f8fafc',
    fontSize: '0.95rem',
    fontFamily: 'Inter, sans-serif',
    outline: 'none',
    transition: 'border-color 0.2s',
    resize: field === 'message' ? 'vertical' : 'none',
  });

  return (
    <section
      id="contact"
      ref={ref}
      style={{ padding: '6rem 1.5rem', maxWidth: '1000px', margin: '0 auto' }}
    >
      <motion.div
        initial="hidden"
        animate={inView ? 'visible' : 'hidden'}
        variants={fadeUp}
        style={{ textAlign: 'center', marginBottom: '3.5rem' }}
      >
        <div className="section-divider" style={{ margin: '0 auto 1rem' }} />
        <h2 className="section-title gradient-text">{t.contact.title}</h2>
        <p className="section-subtitle">{t.contact.subtitle}</p>
      </motion.div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
        gap: '3rem',
      }}>
        {/* Contact form */}
        <motion.form
          custom={1}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          variants={fadeUp}
          onSubmit={handleSubmit}
          noValidate
          className="glass-card"
          style={{ padding: '2rem' }}
        >
          {/* Name */}
          <div style={{ marginBottom: '1.25rem' }}>
            <label style={{
              display: 'block',
              fontFamily: 'Poppins, sans-serif',
              fontWeight: 500,
              fontSize: '0.85rem',
              color: '#94a3b8',
              marginBottom: '0.4rem',
            }}>
              {t.contact.name}
            </label>
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder={t.contact.name}
              style={inputStyle('name')}
              onFocus={(e) => e.target.style.borderColor = '#a855f7'}
              onBlur={(e) => e.target.style.borderColor = errors.name ? '#ef4444' : 'rgba(255,255,255,0.1)'}
            />
            {errors.name && (
              <span style={{ color: '#ef4444', fontSize: '0.75rem', marginTop: '0.25rem', display: 'block' }}>
                {errors.name}
              </span>
            )}
          </div>

          {/* Email */}
          <div style={{ marginBottom: '1.25rem' }}>
            <label style={{
              display: 'block',
              fontFamily: 'Poppins, sans-serif',
              fontWeight: 500,
              fontSize: '0.85rem',
              color: '#94a3b8',
              marginBottom: '0.4rem',
            }}>
              {t.contact.email}
            </label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder={t.contact.email}
              style={inputStyle('email')}
              onFocus={(e) => e.target.style.borderColor = '#a855f7'}
              onBlur={(e) => e.target.style.borderColor = errors.email ? '#ef4444' : 'rgba(255,255,255,0.1)'}
            />
            {errors.email && (
              <span style={{ color: '#ef4444', fontSize: '0.75rem', marginTop: '0.25rem', display: 'block' }}>
                {errors.email}
              </span>
            )}
          </div>

          {/* Message */}
          <div style={{ marginBottom: '1.5rem' }}>
            <label style={{
              display: 'block',
              fontFamily: 'Poppins, sans-serif',
              fontWeight: 500,
              fontSize: '0.85rem',
              color: '#94a3b8',
              marginBottom: '0.4rem',
            }}>
              {t.contact.message}
            </label>
            <textarea
              name="message"
              value={form.message}
              onChange={handleChange}
              placeholder={t.contact.message}
              rows={5}
              style={inputStyle('message')}
              onFocus={(e) => e.target.style.borderColor = '#a855f7'}
              onBlur={(e) => e.target.style.borderColor = errors.message ? '#ef4444' : 'rgba(255,255,255,0.1)'}
            />
            {errors.message && (
              <span style={{ color: '#ef4444', fontSize: '0.75rem', marginTop: '0.25rem', display: 'block' }}>
                {errors.message}
              </span>
            )}
          </div>

          {/* Submit button */}
          <button
            type="submit"
            disabled={status === 'sending' || status === 'success'}
            className="btn-primary"
            style={{ width: '100%', justifyContent: 'center' }}
          >
            {status === 'sending' ? (
              <>
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 0.8, repeat: Infinity, ease: 'linear' }}
                  style={{ width: 16, height: 16, border: '2px solid rgba(255,255,255,0.3)', borderTopColor: 'white', borderRadius: '50%' }}
                />
                {t.contact.sending}
              </>
            ) : (
              <>
                <Send size={16} />
                {t.contact.send}
              </>
            )}
          </button>

          {/* Status messages */}
          {status === 'success' && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              style={{
                marginTop: '1rem',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                padding: '0.75rem 1rem',
                borderRadius: 8,
                background: 'rgba(34,197,94,0.1)',
                border: '1px solid rgba(34,197,94,0.3)',
                color: '#4ade80',
                fontSize: '0.85rem',
              }}
            >
              <CheckCircle size={16} /> {t.contact.success}
            </motion.div>
          )}
          {status === 'error' && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              style={{
                marginTop: '1rem',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                padding: '0.75rem 1rem',
                borderRadius: 8,
                background: 'rgba(239,68,68,0.1)',
                border: '1px solid rgba(239,68,68,0.3)',
                color: '#f87171',
                fontSize: '0.85rem',
              }}
            >
              <AlertCircle size={16} /> {t.contact.error}
            </motion.div>
          )}
        </motion.form>

        {/* Contact info sidebar */}
        <motion.div
          custom={2}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          variants={fadeUp}
          style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}
        >
          {/* Location */}
          <div className="glass-card" style={{ padding: '1.5rem' }}>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.75rem',
              color: '#f8fafc',
              fontFamily: 'Poppins, sans-serif',
              fontWeight: 600,
            }}>
              <MapPin size={18} color="#06b6d4" />
              {t.contact.location}
            </div>
          </div>

          {/* Social links */}
          {SOCIAL_LINKS.map((link, i) => (
            <motion.a
              key={link.label}
              href={link.href}
              target={link.label !== 'Email' ? '_blank' : undefined}
              rel="noopener noreferrer"
              className="glass-card"
              custom={i + 3}
              initial="hidden"
              animate={inView ? 'visible' : 'hidden'}
              variants={fadeUp}
              style={{
                padding: '1.25rem 1.5rem',
                display: 'flex',
                alignItems: 'center',
                gap: '1rem',
                textDecoration: 'none',
                transition: 'border-color 0.2s, transform 0.2s',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = link.color + '50';
                e.currentTarget.style.transform = 'translateX(4px)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)';
                e.currentTarget.style.transform = 'translateX(0)';
              }}
            >
              <div style={{
                width: 44,
                height: 44,
                borderRadius: 10,
                background: `${link.color}15`,
                border: `1px solid ${link.color}30`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}>
                <link.icon size={20} color={link.color} />
              </div>
              <div>
                <div style={{
                  fontFamily: 'Poppins, sans-serif',
                  fontWeight: 600,
                  fontSize: '0.9rem',
                  color: '#f8fafc',
                  marginBottom: '0.15rem',
                }}>
                  {link.label}
                </div>
                <div style={{ color: '#94a3b8', fontSize: '0.8rem' }}>
                  {link.value}
                </div>
              </div>
            </motion.a>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
