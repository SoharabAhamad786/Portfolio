import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const projects = [
  {
    id: 1,
    title: 'AI-Powered Data Quality Monitor',
    category: 'Data Engineering / LLM',
    color: '#22c55e',
    description: 'Built an end-to-end LLM-assisted data quality pipeline that auto-generates Great Expectations rules, validates datasets, and triggers alerts through orchestrated workflows.',
    tech: ['Python', 'Groq API (Llama 3)', 'Great Expectations', 'FastAPI', 'Airflow', 'Streamlit', 'SQLite', 'Docker'],
    highlights: ['Auto-generated 18+ validation rules', 'Processed 5,000+ records (26 columns)', 'Detected 9 critical data issues', 'FastAPI + Streamlit + alerting pipeline'],
    icon: '🧪',
  },
  {
    id: 2,
    title: 'The Drifting Oracle - Credit Risk MLOps Platform',
    category: 'MLOps / Risk Analytics',
    color: '#00d4ff',
    description: 'Designed a credit risk monitoring platform with PSI drift detection, Champion-Challenger promotion logic, and governance-ready experiment tracking using MLflow and Databricks.',
    tech: ['Python', 'MLflow', 'Scikit-learn', 'Databricks', 'Unity Catalog', 'Delta Lake', 'Streamlit'],
    highlights: ['5-phase risk monitoring workflow', 'Automated retraining on drift thresholds', 'Champion vs Challenger automation', 'Governance lineage via Delta tables'],
    icon: '📉',
  },
  {
    id: 3,
    title: 'HealthGuard AI - Clinical Risk & Document Intelligence',
    category: 'Healthcare AI / RAG',
    color: '#ec4899',
    description: 'Created a hybrid clinical support prototype combining ML risk scoring, WHO-grounded rule logic, document extraction from lab reports, and timeline-based patient tracking.',
    tech: ['Python', 'Streamlit', 'Scikit-learn', 'Plotly', 'SQLite', 'PyPDF', 'TF-IDF RAG'],
    highlights: ['Hybrid WHO + ML risk scoring', 'Extracted lab markers from PDF reports', 'Sentiment-aware clinical chatbot', 'Longitudinal health timeline with action plans'],
    icon: '🩺',
  },
  {
    id: 4,
    title: 'CrowdGuard AI - Real-Time Crowd Monitoring',
    category: 'Computer Vision',
    color: '#f59e0b',
    description: 'Built a real-time monitoring system using YOLO and OpenCV to analyze live and uploaded video streams with configurable threshold alerts.',
    tech: ['Python', 'YOLO (Ultralytics)', 'OpenCV', 'Streamlit', 'REST API'],
    highlights: ['Per-frame crowd count and density metrics', 'Live webcam + uploaded video support', 'Configurable confidence and alert thresholds', 'Real-time detection dashboard'],
    icon: '🎥',
  },
  {
    id: 5,
    title: 'AI-Based Mental Health Chatbot',
    category: 'AI / NLP',
    color: '#7c3aed',
    description: 'A web-based NLP chatbot for student support, with intent classification across multiple conversation categories and dual-database persistence for sessions and logs.',
    tech: ['Python', 'Flask', 'NLTK', 'spaCy', 'SQLite', 'MongoDB', 'HTML/CSS'],
    highlights: ['15+ intent categories', 'Sub-200ms response time', 'Dual database architecture', '50+ concurrent test users'],
    icon: '🧠',
  },
  {
    id: 6,
    title: 'Fog Detection & Obstacle Alert System',
    category: 'Embedded Systems / IoT',
    color: '#06b6d4',
    description: 'Arduino-based low-visibility safety system with servo-driven scanning and real-time alerts for obstacle detection in fog-prone driving conditions.',
    tech: ['Arduino Uno', 'C/C++', 'Ultrasonic Sensor', 'Servo Motor', 'Processing (Java)', 'LEDs', 'Buzzer'],
    highlights: ['180° servo scanning', 'Obstacle detection up to 400 cm', 'Buzzer + LED multi-alert system', 'Real-time simulation in Processing'],
    icon: '📡',
  },
  {
    id: 7,
    title: 'Weather & Road Condition Impact Study',
    category: 'Data Science / Analytics',
    color: '#7c3aed',
    description: 'Traffic safety analytics project studying accident patterns by weather, road condition, and time windows, with dashboard-driven stakeholder insights.',
    tech: ['Python', 'Pandas', 'NumPy', 'Data Visualization', 'Power BI', 'Statistical Analysis'],
    highlights: ['Analyzed 10,000+ accident records', 'Identified 3 high-risk time windows', 'Found 68% low-visibility accident concentration', 'Built 6-visualization Power BI dashboard'],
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
