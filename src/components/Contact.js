import React, { useState } from 'react';
import { motion } from 'framer-motion';

export default function Contact() {
  const [copied, setCopied] = useState('');

  const copy = (text, label) => {
    navigator.clipboard.writeText(text);
    setCopied(label);
    setTimeout(() => setCopied(''), 2000);
  };

  const contacts = [
    { label: 'Email', value: 'sohrabahmadahmad60@gmail.com', color: '#00d4ff', href: 'mailto:sohrabahmadahmad60@gmail.com', copyable: true },
    { label: 'Phone', value: '+91 8310267805', color: '#7c3aed', href: 'tel:8310267805', copyable: true },
    { label: 'LinkedIn', value: 'linkedin.com/in/soharabahamad786', color: '#f59e0b', href: 'https://linkedin.com/in/soharabahamad786', copyable: false },
    { label: 'GitHub', value: 'github.com/SoharabAhamad786', color: '#10b981', href: 'https://github.com/SoharabAhamad786', copyable: false },
  ];

  return (
    <section
      id="contact"
      style={{
        padding: '8rem 5vw 6rem',
        background: 'radial-gradient(ellipse at 50% 80%, rgba(124,58,237,0.12) 0%, transparent 70%)',
        position: 'relative',
      }}
    >
      {/* Decorative grid */}
      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none',
        backgroundImage: 'linear-gradient(rgba(0,212,255,0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(0,212,255,0.02) 1px, transparent 1px)',
        backgroundSize: '80px 80px',
      }} />

      <div style={{ maxWidth: 900, margin: '0 auto', position: 'relative', textAlign: 'center' }}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span style={{ fontFamily: 'DM Mono, monospace', fontSize: '0.8rem', color: '#7c3aed', letterSpacing: '0.2em', textTransform: 'uppercase' }}>
            05 — Contact
          </span>
          <h2 style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: 'clamp(2.5rem, 6vw, 4.5rem)', color: '#fff', margin: '0.5rem 0 1rem', letterSpacing: '-0.03em', lineHeight: 1 }}>
            Let's Build<br />
            <span style={{ background: 'linear-gradient(135deg, #00d4ff, #7c3aed)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
              Something Great
            </span>
          </h2>
          <p style={{ fontFamily: 'DM Mono, monospace', fontSize: '0.9rem', color: 'rgba(255,255,255,0.5)', lineHeight: 1.8, maxWidth: 500, margin: '0 auto 3rem' }}>
            I'm actively looking for opportunities to apply my AI & Data Science skills. Whether it's a project, internship, or just a conversation — reach out!
          </p>
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem', marginBottom: '4rem' }}>
          {contacts.map((c, i) => (
            <motion.div
              key={c.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <motion.a
                href={c.href}
                target={c.href.startsWith('http') ? '_blank' : undefined}
                rel="noreferrer"
                whileHover={{ scale: 1.04, y: -4 }}
                style={{
                  display: 'block', padding: '1.5rem 1.2rem', textDecoration: 'none',
                  border: `1px solid rgba(255,255,255,0.07)`, borderRadius: '10px',
                  background: 'rgba(255,255,255,0.02)', transition: 'border-color 0.3s',
                  textAlign: 'left',
                }}
                onMouseEnter={e => e.currentTarget.style.borderColor = c.color + '40'}
                onMouseLeave={e => e.currentTarget.style.borderColor = 'rgba(255,255,255,0.07)'}
              >
                <p style={{ fontFamily: 'DM Mono, monospace', fontSize: '0.65rem', color: c.color, letterSpacing: '0.15em', textTransform: 'uppercase', margin: '0 0 0.5rem' }}>{c.label}</p>
                <p style={{ fontFamily: 'Syne, sans-serif', fontWeight: 600, color: '#fff', margin: 0, fontSize: '0.85rem', wordBreak: 'break-all' }}>{c.value}</p>
              </motion.a>
              {c.copyable && (
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => copy(c.value, c.label)}
                  style={{
                    marginTop: '0.4rem', width: '100%', padding: '0.5rem',
                    background: 'none', border: `1px solid rgba(255,255,255,0.06)`,
                    borderRadius: '6px', cursor: 'pointer', color: copied === c.label ? c.color : 'rgba(255,255,255,0.3)',
                    fontFamily: 'DM Mono, monospace', fontSize: '0.7rem', letterSpacing: '0.1em', transition: 'color 0.2s',
                  }}
                >
                  {copied === c.label ? '✓ Copied!' : 'Copy'}
                </motion.button>
              )}
            </motion.div>
          ))}
        </div>

        {/* Interests */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
        >
          <p style={{ fontFamily: 'DM Mono, monospace', fontSize: '0.7rem', color: 'rgba(255,255,255,0.2)', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: '0.8rem' }}>
            Interests
          </p>
          <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: '0.7rem' }}>
            {['Data Storytelling', 'Open-source Contributions', 'New Languages', 'Photo Editing', 'Hackathons', 'AI Research'].map((interest) => (
              <span key={interest} style={{
                fontFamily: 'DM Mono, monospace', fontSize: '0.75rem', padding: '0.4rem 0.9rem',
                border: '1px solid rgba(255,255,255,0.07)', borderRadius: '100px',
                color: 'rgba(255,255,255,0.4)', background: 'rgba(255,255,255,0.01)',
              }}>
                {interest}
              </span>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Footer */}
      <div style={{ textAlign: 'center', marginTop: '6rem', paddingTop: '2rem', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
        <p style={{ fontFamily: 'DM Mono, monospace', fontSize: '0.75rem', color: 'rgba(255,255,255,0.2)' }}>
          © 2025 Soharab Ahamad — Built with React & Three.js
        </p>
      </div>
    </section>
  );
}
