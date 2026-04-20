import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const links = ['Home', 'About', 'Skills', 'Projects', 'Experience', 'Contact'];

export default function Navbar({ activeSection, setActiveSection }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id) => {
    const el = document.getElementById(id.toLowerCase());
    if (el) el.scrollIntoView({ behavior: 'smooth' });
    setMenuOpen(false);
  };

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: 'easeOut' }}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 1000,
        padding: '1rem 2rem',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        background: scrolled ? 'rgba(4,8,20,0.92)' : 'transparent',
        backdropFilter: scrolled ? 'blur(20px)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(0,212,255,0.1)' : 'none',
        transition: 'all 0.4s ease',
      }}
    >
      <motion.div
        whileHover={{ scale: 1.05 }}
        style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: '1.3rem', color: '#00d4ff', cursor: 'pointer', letterSpacing: '0.05em' }}
        onClick={() => scrollTo('home')}
      >
        SA<span style={{ color: '#7c3aed' }}>.</span>
      </motion.div>

      {/* Desktop links */}
      <div style={{ display: 'flex', gap: '2rem' }} className="desktop-nav">
        {links.map((link) => (
          <motion.button
            key={link}
            onClick={() => scrollTo(link)}
            whileHover={{ color: '#00d4ff', y: -2 }}
            style={{
              background: 'none',
              border: 'none',
              color: activeSection === link.toLowerCase() ? '#00d4ff' : 'rgba(255,255,255,0.7)',
              fontFamily: 'DM Mono, monospace',
              fontSize: '0.8rem',
              cursor: 'pointer',
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              transition: 'color 0.2s',
              padding: '0.3rem 0',
              borderBottom: activeSection === link.toLowerCase() ? '1px solid #00d4ff' : '1px solid transparent',
            }}
          >
            {link}
          </motion.button>
        ))}
      </div>

      {/* Mobile hamburger */}
      <button
        className="mobile-menu-btn"
        onClick={() => setMenuOpen(!menuOpen)}
        style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '0.5rem', display: 'none' }}
      >
        <div style={{ width: 24, height: 2, background: '#00d4ff', marginBottom: 5, transition: 'all 0.3s' }} />
        <div style={{ width: 24, height: 2, background: '#00d4ff', marginBottom: 5 }} />
        <div style={{ width: 24, height: 2, background: '#00d4ff' }} />
      </button>

      {/* Mobile menu */}
      {menuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          style={{
            position: 'absolute', top: '100%', left: 0, right: 0,
            background: 'rgba(4,8,20,0.98)', backdropFilter: 'blur(20px)',
            padding: '1rem', display: 'flex', flexDirection: 'column', gap: '1rem',
            borderBottom: '1px solid rgba(0,212,255,0.2)',
          }}
        >
          {links.map((link) => (
            <button
              key={link}
              onClick={() => scrollTo(link)}
              style={{
                background: 'none', border: 'none',
                color: 'rgba(255,255,255,0.8)', fontFamily: 'DM Mono, monospace',
                fontSize: '0.9rem', cursor: 'pointer', textAlign: 'left',
                letterSpacing: '0.1em', textTransform: 'uppercase', padding: '0.5rem 1rem',
              }}
            >
              {link}
            </button>
          ))}
        </motion.div>
      )}
    </motion.nav>
  );
}
