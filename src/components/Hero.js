import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import Scene3D from './Scene3D';

const roles = ['Aspiring Data Scientist', 'AI & DS Student', 'Python Developer', 'Problem Solver', 'Hackathon Enthusiast'];

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayed, setDisplayed] = useState('');
  const [typing, setTyping] = useState(true);

  useEffect(() => {
    const current = roles[roleIndex];
    if (typing) {
      if (displayed.length < current.length) {
        const t = setTimeout(() => setDisplayed(current.slice(0, displayed.length + 1)), 80);
        return () => clearTimeout(t);
      } else {
        const t = setTimeout(() => setTyping(false), 1800);
        return () => clearTimeout(t);
      }
    } else {
      if (displayed.length > 0) {
        const t = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 40);
        return () => clearTimeout(t);
      } else {
        setRoleIndex((i) => (i + 1) % roles.length);
        setTyping(true);
      }
    }
  }, [displayed, typing, roleIndex]);

  return (
    <section
      id="home"
      style={{
        position: 'relative',
        height: '100vh',
        display: 'flex',
        alignItems: 'center',
        overflow: 'hidden',
        background: 'radial-gradient(ellipse at 30% 50%, rgba(124,58,237,0.15) 0%, transparent 60%), radial-gradient(ellipse at 70% 30%, rgba(0,212,255,0.1) 0%, transparent 60%)',
      }}
    >
      <Scene3D />

      {/* Grid overlay */}
      <div style={{
        position: 'absolute', inset: 0,
        backgroundImage: 'linear-gradient(rgba(0,212,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(0,212,255,0.03) 1px, transparent 1px)',
        backgroundSize: '60px 60px',
        pointerEvents: 'none',
      }} />

      <div style={{ position: 'relative', zIndex: 10, padding: '0 5vw', maxWidth: 700 }}>
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <span style={{
            fontFamily: 'DM Mono, monospace', fontSize: '0.85rem', color: '#00d4ff',
            letterSpacing: '0.2em', textTransform: 'uppercase', display: 'block', marginBottom: '1rem',
          }}>
            &gt; Hello World —
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          style={{
            fontFamily: 'Syne, sans-serif', fontWeight: 800,
            fontSize: 'clamp(2.8rem, 7vw, 5.5rem)',
            lineHeight: 1.05, color: '#ffffff', margin: 0,
            letterSpacing: '-0.02em',
          }}
        >
          Soharab
          <br />
          <span style={{
            background: 'linear-gradient(135deg, #00d4ff, #7c3aed)',
            WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
          }}>
            Ahamad
          </span>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.0 }}
          style={{
            fontFamily: 'DM Mono, monospace', fontSize: 'clamp(1rem, 2.5vw, 1.4rem)',
            color: '#00d4ff', margin: '1.2rem 0',
            minHeight: '2em',
          }}
        >
          {displayed}
          <span style={{ animation: 'blink 1s step-end infinite', color: '#7c3aed' }}>|</span>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.3, duration: 0.6 }}
          style={{
            fontFamily: 'DM Mono, monospace', fontSize: '0.9rem', lineHeight: 1.8,
            color: 'rgba(255,255,255,0.6)', maxWidth: 520, marginBottom: '2.5rem',
          }}
        >
          3rd year AI & DS student at Sambhram Institute of Technology. Built 7+
          end-to-end projects in LLM pipelines, MLOps, computer vision, and healthcare AI
          using Python, SQL, FastAPI, Airflow, Streamlit, and Docker.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5 }}
          style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}
        >
          <motion.a
            href="mailto:sohrabahmadahmad60@gmail.com"
            whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(0,212,255,0.4)' }}
            whileTap={{ scale: 0.97 }}
            style={{
              padding: '0.85rem 2.2rem',
              background: 'linear-gradient(135deg, #00d4ff, #0099bb)',
              color: '#040814', fontFamily: 'Syne, sans-serif', fontWeight: 700,
              fontSize: '0.85rem', letterSpacing: '0.08em', textTransform: 'uppercase',
              border: 'none', borderRadius: '4px', cursor: 'pointer', textDecoration: 'none',
              display: 'inline-block',
            }}
          >
            Get In Touch
          </motion.a>
          <motion.a
            href="/Soharab_Ahamad_Resume_v22.pdf"
            target="_blank"
            rel="noreferrer"
            download
            whileHover={{ scale: 1.05, borderColor: '#7c3aed', color: '#7c3aed' }}
            whileTap={{ scale: 0.97 }}
            style={{
              padding: '0.85rem 2.2rem',
              background: 'transparent',
              color: 'rgba(255,255,255,0.8)',
              fontFamily: 'Syne, sans-serif', fontWeight: 700,
              fontSize: '0.85rem', letterSpacing: '0.08em', textTransform: 'uppercase',
              border: '1px solid rgba(255,255,255,0.2)', borderRadius: '4px',
              cursor: 'pointer', textDecoration: 'none', display: 'inline-block',
              transition: 'all 0.2s',
            }}
          >
            Resume
          </motion.a>
          <motion.a
            href="https://github.com/SoharabAhamad786"
            target="_blank"
            rel="noreferrer"
            whileHover={{ scale: 1.05, borderColor: '#00d4ff', color: '#00d4ff' }}
            whileTap={{ scale: 0.97 }}
            style={{
              padding: '0.85rem 2.2rem',
              background: 'transparent',
              color: 'rgba(255,255,255,0.8)',
              fontFamily: 'Syne, sans-serif', fontWeight: 700,
              fontSize: '0.85rem', letterSpacing: '0.08em', textTransform: 'uppercase',
              border: '1px solid rgba(255,255,255,0.2)', borderRadius: '4px',
              cursor: 'pointer', textDecoration: 'none', display: 'inline-block',
              transition: 'all 0.2s',
            }}
          >
            GitHub →
          </motion.a>
        </motion.div>

        {/* Social row */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.8 }}
          style={{ display: 'flex', gap: '1.5rem', marginTop: '2rem', alignItems: 'center' }}
        >
          <span style={{ fontFamily: 'DM Mono, monospace', fontSize: '0.7rem', color: 'rgba(255,255,255,0.3)', letterSpacing: '0.1em' }}>CONNECT</span>
          <div style={{ flex: 1, height: 1, background: 'rgba(255,255,255,0.08)' }} />
          <a href="https://linkedin.com/in/soharabahamad786" target="_blank" rel="noreferrer"
            style={{ fontFamily: 'DM Mono, monospace', fontSize: '0.75rem', color: '#00d4ff', textDecoration: 'none', letterSpacing: '0.05em' }}>
            LinkedIn
          </a>
          <a href="tel:8310267805"
            style={{ fontFamily: 'DM Mono, monospace', fontSize: '0.75rem', color: 'rgba(255,255,255,0.4)', textDecoration: 'none' }}>
            +91 8310267805
          </a>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.2 }}
        style={{
          position: 'absolute', bottom: '2rem', left: '50%', transform: 'translateX(-50%)',
          display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem',
        }}
      >
        <span style={{ fontFamily: 'DM Mono, monospace', fontSize: '0.65rem', color: 'rgba(255,255,255,0.3)', letterSpacing: '0.2em', textTransform: 'uppercase' }}>Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
          style={{ width: 1, height: 40, background: 'linear-gradient(to bottom, rgba(0,212,255,0.6), transparent)' }}
        />
      </motion.div>
    </section>
  );
}
