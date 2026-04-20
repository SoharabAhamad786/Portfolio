import React from 'react';
import { motion } from 'framer-motion';

const experiences = [
  {
    role: 'Data Science Intern',
    company: 'Skillcraft Technology',
    period: '2025',
    color: '#00d4ff',
    type: 'Internship',
    project: 'Weather & Road Condition Impact Study on Accidents',
    bullets: [
      'Conducted EDA on 10,000+ traffic accident records and engineered 8 time-based and weather-based features',
      'Identified peak accident windows and top 3 road-condition factors driving risk in low-visibility scenarios',
      'Built Power BI visualizations and presented actionable recommendations to a 5-member technical team',
    ],
  },
  {
    role: 'Innovation & Design Thinking',
    company: 'Comed Kares Innovation Hub',
    period: '2024',
    color: '#7c3aed',
    type: 'Program',
    project: 'Fog Detection & Obstacle Alert System',
    bullets: [
      'Prototyped the system across 4 design sprints using human-centered design principles',
      'Refined sensor placement and alert thresholds for practical low-visibility road safety use cases',
      'Presented a working hardware prototype to 8 industry mentors and received commendation for real-world applicability',
    ],
  },
];

export default function Experience() {
  return (
    <section
      id="experience"
      style={{
        padding: '8rem 5vw',
        background: 'radial-gradient(ellipse at 10% 50%, rgba(0,212,255,0.06) 0%, transparent 60%)',
      }}
    >
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          style={{ marginBottom: '4rem' }}
        >
          <span style={{ fontFamily: 'DM Mono, monospace', fontSize: '0.8rem', color: '#7c3aed', letterSpacing: '0.2em', textTransform: 'uppercase' }}>
            04 — Experience
          </span>
          <h2 style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: 'clamp(2rem, 5vw, 3.5rem)', color: '#fff', margin: '0.5rem 0 0', letterSpacing: '-0.02em' }}>
            Work & Programs
          </h2>
        </motion.div>

        <div style={{ position: 'relative' }}>
          {/* Vertical line */}
          <div style={{
            position: 'absolute', left: 0, top: 0, bottom: 0, width: 1,
            background: 'linear-gradient(to bottom, #00d4ff40, #7c3aed40, transparent)',
          }} />

          {experiences.map((exp, i) => (
            <motion.div
              key={exp.company}
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: i * 0.2 }}
              style={{ paddingLeft: '3rem', marginBottom: '4rem', position: 'relative' }}
            >
              {/* Dot */}
              <div style={{
                position: 'absolute', left: -5, top: 6, width: 11, height: 11,
                borderRadius: '50%', background: exp.color,
                boxShadow: `0 0 15px ${exp.color}60`,
              }} />

              <div style={{
                padding: '2rem',
                border: '1px solid rgba(255,255,255,0.06)',
                borderRadius: '12px',
                background: 'rgba(255,255,255,0.01)',
                transition: 'all 0.3s',
              }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = exp.color + '30'; e.currentTarget.style.background = 'rgba(255,255,255,0.03)'; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.06)'; e.currentTarget.style.background = 'rgba(255,255,255,0.01)'; }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.5rem' }}>
                  <div>
                    <span style={{ fontFamily: 'DM Mono, monospace', fontSize: '0.7rem', color: exp.color, letterSpacing: '0.1em', textTransform: 'uppercase' }}>{exp.type}</span>
                    <h3 style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, color: '#fff', margin: '0.3rem 0 0.2rem', fontSize: '1.15rem' }}>{exp.role}</h3>
                    <p style={{ fontFamily: 'DM Mono, monospace', fontSize: '0.85rem', color: 'rgba(255,255,255,0.5)', margin: 0 }}>{exp.company}</p>
                  </div>
                  <span style={{
                    fontFamily: 'DM Mono, monospace', fontSize: '0.75rem', padding: '0.3rem 0.9rem',
                    border: `1px solid ${exp.color}40`, borderRadius: '4px', color: exp.color, whiteSpace: 'nowrap',
                  }}>
                    {exp.period}
                  </span>
                </div>

                <div style={{ margin: '1rem 0', padding: '0.8rem 1rem', background: `${exp.color}08`, borderRadius: '6px', borderLeft: `2px solid ${exp.color}60` }}>
                  <p style={{ fontFamily: 'Syne, sans-serif', fontWeight: 600, color: '#fff', margin: 0, fontSize: '0.85rem' }}>📌 {exp.project}</p>
                </div>

                <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                  {exp.bullets.map((b, bi) => (
                    <li key={bi} style={{ fontFamily: 'DM Mono, monospace', fontSize: '0.82rem', color: 'rgba(255,255,255,0.6)', lineHeight: 1.8, padding: '0.3rem 0', display: 'flex', gap: '0.7rem', alignItems: 'flex-start' }}>
                      <span style={{ color: exp.color, flexShrink: 0, marginTop: '0.1rem' }}>→</span>
                      {b}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
