import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Contact from './components/Contact';

const globalStyles = `
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  html { scroll-behavior: smooth; }

  body {
    background: #040814;
    color: #fff;
    overflow-x: hidden;
    cursor: default;
  }

  ::-webkit-scrollbar { width: 4px; }
  ::-webkit-scrollbar-track { background: #040814; }
  ::-webkit-scrollbar-thumb { background: linear-gradient(#00d4ff, #7c3aed); border-radius: 2px; }

  @keyframes blink {
    0%, 100% { opacity: 1; }
    50% { opacity: 0; }
  }

  @media (max-width: 768px) {
    .desktop-nav { display: none !important; }
    .mobile-menu-btn { display: block !important; }
  }

  section {
    min-height: fit-content;
  }

  /* Custom cursor glow */
  * { cursor: none !important; }
`;

function CustomCursor() {
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [trail, setTrail] = useState({ x: 0, y: 0 });
  const [clicking, setClicking] = useState(false);

  useEffect(() => {
    const move = (e) => setPos({ x: e.clientX, y: e.clientY });
    window.addEventListener('mousemove', move);
    return () => window.removeEventListener('mousemove', move);
  }, []);

  useEffect(() => {
    let frameId;
    const animate = () => {
      setTrail(prev => ({
        x: prev.x + (pos.x - prev.x) * 0.12,
        y: prev.y + (pos.y - prev.y) * 0.12,
      }));
      frameId = requestAnimationFrame(animate);
    };
    frameId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frameId);
  }, [pos]);

  useEffect(() => {
    const down = () => setClicking(true);
    const up = () => setClicking(false);
    window.addEventListener('mousedown', down);
    window.addEventListener('mouseup', up);
    return () => { window.removeEventListener('mousedown', down); window.removeEventListener('mouseup', up); };
  }, []);

  return (
    <>
      {/* Main dot */}
      <div style={{
        position: 'fixed', zIndex: 99999, pointerEvents: 'none',
        left: pos.x - 5, top: pos.y - 5,
        width: 10, height: 10, borderRadius: '50%',
        background: clicking ? '#7c3aed' : '#00d4ff',
        boxShadow: `0 0 ${clicking ? 20 : 10}px ${clicking ? '#7c3aed' : '#00d4ff'}`,
        transform: `scale(${clicking ? 1.5 : 1})`,
        transition: 'background 0.15s, box-shadow 0.15s, transform 0.15s',
      }} />
      {/* Trail ring */}
      <div style={{
        position: 'fixed', zIndex: 99998, pointerEvents: 'none',
        left: trail.x - 18, top: trail.y - 18,
        width: 36, height: 36, borderRadius: '50%',
        border: '1px solid rgba(0,212,255,0.5)',
        transform: `scale(${clicking ? 0.8 : 1})`,
        transition: 'transform 0.15s',
      }} />
    </>
  );
}

export default function App() {
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const sections = ['home', 'about', 'skills', 'projects', 'experience', 'contact'];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { threshold: 0.3 }
    );
    sections.forEach(id => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <style>{globalStyles}</style>
      <CustomCursor />
      <Navbar activeSection={activeSection} setActiveSection={setActiveSection} />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Contact />
      </main>
    </>
  );
}
