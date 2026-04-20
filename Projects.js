import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const projects = [
  {
    id: 1,
    title: 'AI-Based Mental Health Chatbot',
    category: 'AI / NLP',
    color: '#7c3aed',
    description: 'A web-based mental health chatbot designed to provide real-time student support using Natural Language Processing. Built with Flask backend and MongoDB for session management.',
    tech: ['Python', 'Flask', 'NLTK', 'spaCy', 'SQLite', 'MongoDB', 'HTML/CSS'],
    highlights: ['Real-time student support', 'NLP-powered responses', 'Web-based interface', 'Database integration'],
    icon: '🧠',
  },
  {
    id: 2,
    title: 'Fog Detection & Obstacle Alert System',
    category: 'Embedded Systems / IoT',
    color: '#00d4ff',
    description: 'An Arduino-based safety system using ultrasonic sensors and servo motor for 180° scanning. Provides real-time obstacle detection and alerts drivers via buzzer and LED signals in low-visibility conditions.',
    tech: ['Arduino Uno', 'C/C++', 'Ultrasonic Sensor', 'Servo Motor', 'Processing (Java)', 'LEDs', 'Buzzer'],
    highlights: ['180° radar scanning', 'Real-time obstacle detection', 'Multi-alert system (buzzer + LED)', 'Low-visibility safety focus'],
    icon: '📡',
  },
  {
    id: 3,
    title: 'Weather & Road Condition Impact Study',
    category: 'Data Science / Analytics',
    color: '#f59e0b',
    description: 'Data analysis project examining traffic accident patterns based on road conditions, weather, and time-of-day factors. Visualized accident hotspots and contributing factors to generate safety-focused insights.',
    tech: ['Python', 'Pandas', 'NumPy', 'Data Visualization', 'Power BI', 'Statistical Analysis'],
    highlights: ['Traffic pattern analysis', 'Accident hotspot mapping', 'Weather correlation study', 'Safety insights report'],
    icon: '📊',
  },
];

function ProjectCard({ project, isExpanded, onToggle }) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      onClick={onToggle}
      style={{
        border: `1px solid ${isExpanded ? project.color + '40' : 'rgba(255,255,255,0.06)'}`,
        borderRadius: '12px',
        overflow: 'hidden',
        cursor: 'pointer',
        background: isExpanded ? `rgba(255,255,255,0.03)` : 'rgba(255,255,255,0.01)',
        transition: 'border-color 0.3s, background 0.3s',
        position: 'relative',
      }}
    >
      {/* Top glow */}
      <div style={{
        position: 'absolute', top: 0, left: 0, right: 0, height: 2,
        background: isExpanded ? `linear-gradient(90deg, transparent, ${project.color}, transparent)` : 'transparent',
        transition: 'all 0.4s',
      }} />

      <div style={{ padding: '2rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
            <span style={{ fontSize: '2rem' }}>{project.icon}</span>
            <div>
              <span style={{ fontFamily: 'DM Mono, monospace', fontSize: '0.7rem', color: project.color, letterSpacing: '0.1em', textTransform: 'uppercase' }}>
                {project.category}
              </span>
              <h3 style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, color: '#fff', margin: '0.3rem 0 0', fontSize: '1.1rem' }}>
                {project.title}
              </h3>
            </div>
          </div>
          <motion.span
            animate={{ rotate: isExpanded ? 45 : 0 }}
            style={{ color: project.color, fontSize: '1.5rem', fontWeight: 300, flexShrink: 0 }}
          >
            +
          </motion.span>
        </div>

        <AnimatePresence>
          {isExpanded && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.4 }}
              style={{ overflow: 'hidden' }}
            >
              <p style={{ fontFamily: 'DM Mono, monospace', fontSize: '0.85rem', lineHeight: 1.9, color: 'rgba(255,255,255,0.65)', margin: '1.5rem 0 1.5rem' }}>
                {project.description}
              </p>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginBottom: '1.5rem' }}>
                <div>
                  <p style={{ fontFamily: 'DM Mono, monospace', fontSize: '0.65rem', color: project.color, letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: '0.8rem' }}>
                    Key Highlights
                  </p>
                  {project.highlights.map(h => (
                    <p key={h} style={{ fontFamily: 'DM Mono, monospace', fontSize: '0.8rem', color: 'rgba(255,255,255,0.6)', margin: '0.4rem 0', display: 'flex', gap: '0.5rem', alignItems: 'flex-start' }}>
                      <span style={{ color: project.color }}>→</span> {h}
                    </p>
                  ))}
                </div>
                <div>
                  <p style={{ fontFamily: 'DM Mono, monospace', fontSize: '0.65rem', color: project.color, letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: '0.8rem' }}>
                    Tech Stack
                  </p>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                    {project.tech.map(t => (
                      <span key={t} style={{
                        fontFamily: 'DM Mono, monospace', fontSize: '0.7rem', padding: '0.3rem 0.7rem',
                        background: `${project.color}15`, border: `1px solid ${project.color}30`,
                        borderRadius: '4px', color: 'rgba(255,255,255,0.7)',
                      }}>
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}

export default function Projects() {
  const [expanded, setExpanded] = useState(1);

  return (
    <section
      id="projects"
      style={{
        padding: '8rem 5vw',
        background: 'radial-gradient(ellipse at 80% 80%, rgba(124,58,237,0.08) 0%, transparent 60%)',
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
            03 — Projects
          </span>
          <h2 style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: 'clamp(2rem, 5vw, 3.5rem)', color: '#fff', margin: '0.5rem 0 0.5rem', letterSpacing: '-0.02em' }}>
            Things I've Built
          </h2>
          <p style={{ fontFamily: 'DM Mono, monospace', fontSize: '0.85rem', color: 'rgba(255,255,255,0.4)' }}>
            Click on a project to explore details
          </p>
        </motion.div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
          {projects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              isExpanded={expanded === project.id}
              onToggle={() => setExpanded(expanded === project.id ? null : project.id)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
