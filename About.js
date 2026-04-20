import React from 'react';
import { motion } from 'framer-motion';

const stats = [
  { value: '3+', label: 'Projects Built' },
  { value: '2', label: 'Internships' },
  { value: '4', label: 'Certifications' },
  { value: '4', label: 'Languages Spoken' },
];

export default function About() {
  return (
    <section
      id="about"
      style={{
        padding: '8rem 5vw',
        position: 'relative',
        background: 'radial-gradient(ellipse at 80% 50%, rgba(124,58,237,0.08) 0%, transparent 60%)',
      }}
    >
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <span style={{ fontFamily: 'DM Mono, monospace', fontSize: '0.8rem', color: '#7c3aed', letterSpacing: '0.2em', textTransform: 'uppercase' }}>
            01 — About Me
          </span>
          <h2 style={{
            fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: 'clamp(2rem, 5vw, 3.5rem)',
            color: '#fff', margin: '0.5rem 0 2rem', letterSpacing: '-0.02em',
          }}>
            Building the Future<br />
            <span style={{ color: 'rgba(255,255,255,0.3)' }}>with Data & AI</span>
          </h2>
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'start' }}>
          {/* Left */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <p style={{ fontFamily: 'DM Mono, monospace', fontSize: '0.9rem', lineHeight: 2, color: 'rgba(255,255,255,0.65)', marginBottom: '1.5rem' }}>
              I'm an AI & Data Science student at <span style={{ color: '#00d4ff' }}>Sambhram Institute of Technology</span>, Bengaluru, with a passion for building intelligent systems that solve real-world problems.
            </p>
            <p style={{ fontFamily: 'DM Mono, monospace', fontSize: '0.9rem', lineHeight: 2, color: 'rgba(255,255,255,0.65)', marginBottom: '1.5rem' }}>
              From building a <span style={{ color: '#7c3aed' }}>radar-based fog detection system</span> using Arduino to developing AI-powered mental health chatbots, I love bridging the gap between cutting-edge technology and meaningful human impact.
            </p>
            <p style={{ fontFamily: 'DM Mono, monospace', fontSize: '0.9rem', lineHeight: 2, color: 'rgba(255,255,255,0.65)' }}>
              I thrive in hackathons, love learning new spoken languages, and am always chasing the next big problem to solve with data.
            </p>

            {/* Education block */}
            <div style={{ marginTop: '2.5rem', borderLeft: '2px solid rgba(0,212,255,0.3)', paddingLeft: '1.5rem' }}>
              <div style={{ marginBottom: '1.5rem' }}>
                <span style={{ fontFamily: 'DM Mono, monospace', fontSize: '0.7rem', color: '#00d4ff', letterSpacing: '0.1em' }}>2023 — 2027</span>
                <p style={{ fontFamily: 'Syne, sans-serif', fontWeight: 600, color: '#fff', margin: '0.3rem 0 0', fontSize: '1rem' }}>B.E. in AI & Data Science</p>
                <p style={{ fontFamily: 'DM Mono, monospace', fontSize: '0.8rem', color: 'rgba(255,255,255,0.4)', margin: 0 }}>Sambhram Institute of Technology</p>
              </div>
              <div style={{ marginBottom: '1.5rem' }}>
                <span style={{ fontFamily: 'DM Mono, monospace', fontSize: '0.7rem', color: '#7c3aed', letterSpacing: '0.1em' }}>2021 — 2023</span>
                <p style={{ fontFamily: 'Syne, sans-serif', fontWeight: 600, color: '#fff', margin: '0.3rem 0 0', fontSize: '1rem' }}>Pre-University (PCME)</p>
                <p style={{ fontFamily: 'DM Mono, monospace', fontSize: '0.8rem', color: 'rgba(255,255,255,0.4)', margin: 0 }}>BEL Comp PU College, Jalahalli</p>
              </div>
              <div>
                <span style={{ fontFamily: 'DM Mono, monospace', fontSize: '0.7rem', color: '#f59e0b', letterSpacing: '0.1em' }}>2018 — 2021</span>
                <p style={{ fontFamily: 'Syne, sans-serif', fontWeight: 600, color: '#fff', margin: '0.3rem 0 0', fontSize: '1rem' }}>Secondary Education (KSEEB)</p>
                <p style={{ fontFamily: 'DM Mono, monospace', fontSize: '0.8rem', color: 'rgba(255,255,255,0.4)', margin: 0 }}>Government Junior College</p>
              </div>
            </div>
          </motion.div>

          {/* Right — Stats */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.4 }}
          >
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
              {stats.map((s, i) => (
                <motion.div
                  key={s.label}
                  whileHover={{ scale: 1.04, borderColor: 'rgba(0,212,255,0.4)' }}
                  style={{
                    padding: '2rem 1.5rem',
                    border: '1px solid rgba(255,255,255,0.06)',
                    borderRadius: '8px',
                    background: 'rgba(255,255,255,0.02)',
                    transition: 'border-color 0.3s',
                  }}
                >
                  <div style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: '3rem', color: i % 2 === 0 ? '#00d4ff' : '#7c3aed', lineHeight: 1 }}>
                    {s.value}
                  </div>
                  <div style={{ fontFamily: 'DM Mono, monospace', fontSize: '0.75rem', color: 'rgba(255,255,255,0.4)', marginTop: '0.5rem', letterSpacing: '0.05em', textTransform: 'uppercase' }}>
                    {s.label}
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Languages */}
            <div style={{ marginTop: '2rem', padding: '1.5rem', border: '1px solid rgba(255,255,255,0.06)', borderRadius: '8px' }}>
              <p style={{ fontFamily: 'DM Mono, monospace', fontSize: '0.7rem', color: '#00d4ff', letterSpacing: '0.15em', textTransform: 'uppercase', margin: '0 0 1rem' }}>Languages</p>
              {[
                { lang: 'English', level: 'Fluent', w: 90 },
                { lang: 'Urdu', level: 'Native', w: 100 },
                { lang: 'Kannada', level: 'Highly Proficient', w: 85 },
                { lang: 'Hindi', level: 'Highly Proficient', w: 85 },
              ].map(({ lang, level, w }) => (
                <div key={lang} style={{ marginBottom: '0.8rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.3rem' }}>
                    <span style={{ fontFamily: 'Syne, sans-serif', fontWeight: 600, color: '#fff', fontSize: '0.85rem' }}>{lang}</span>
                    <span style={{ fontFamily: 'DM Mono, monospace', fontSize: '0.7rem', color: 'rgba(255,255,255,0.4)' }}>{level}</span>
                  </div>
                  <div style={{ height: 3, background: 'rgba(255,255,255,0.07)', borderRadius: 2, overflow: 'hidden' }}>
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${w}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: 0.2 }}
                      style={{ height: '100%', background: 'linear-gradient(90deg, #00d4ff, #7c3aed)', borderRadius: 2 }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
