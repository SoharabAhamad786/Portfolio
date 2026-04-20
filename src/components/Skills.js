import React, { useState } from 'react';
import { motion } from 'framer-motion';

const skillGroups = [
  {
    category: 'Programming',
    icon: '{ }',
    color: '#00d4ff',
    skills: [
      { name: 'Python', level: 90 },
      { name: 'SQL', level: 85 },
      { name: 'Java', level: 65 },
      { name: 'JavaScript', level: 68 },
      { name: 'HTML/CSS', level: 75 },
      { name: 'C / C++', level: 62 },
    ],
  },
  {
    category: 'Data Engineering',
    icon: '⛓',
    color: '#22c55e',
    skills: [
      { name: 'Apache Airflow', level: 80 },
      { name: 'FastAPI', level: 82 },
      { name: 'Docker', level: 78 },
      { name: 'ETL Pipelines', level: 84 },
      { name: 'REST APIs', level: 82 },
      { name: 'PostgreSQL / SQLite', level: 80 },
    ],
  },
  {
    category: 'AI & Data Science',
    icon: '⚡',
    color: '#7c3aed',
    skills: [
      { name: 'Pandas / NumPy', level: 85 },
      { name: 'Scikit-learn', level: 84 },
      { name: 'TensorFlow', level: 60 },
      { name: 'OpenCV + YOLO', level: 78 },
      { name: 'NLTK / spaCy', level: 75 },
      { name: 'RAG + LangChain', level: 72 },
      { name: 'Prompt Engineering', level: 78 },
    ],
  },
  {
    category: 'Data Viz & BI',
    icon: '◈',
    color: '#f59e0b',
    skills: [
      { name: 'Power BI', level: 82 },
      { name: 'Tableau', level: 70 },
      { name: 'Matplotlib', level: 78 },
      { name: 'Plotly', level: 76 },
      { name: 'Streamlit', level: 84 },
    ],
  },
  {
    category: 'Databases, Cloud & MLOps',
    icon: '☁',
    color: '#10b981',
    skills: [
      { name: 'MySQL', level: 76 },
      { name: 'MongoDB', level: 70 },
      { name: 'Databricks + Unity Catalog', level: 68 },
      { name: 'MLflow', level: 74 },
      { name: 'AWS', level: 50 },
      { name: 'Google Cloud (GCP)', level: 50 },
    ],
  },
  {
    category: 'Hardware / Embedded',
    icon: '⬡',
    color: '#ec4899',
    skills: [
      { name: 'Arduino', level: 70 },
      { name: 'C / C++', level: 60 },
      { name: 'Ultrasonic Sensors', level: 65 },
    ],
  },
  {
    category: 'Soft Skills',
    icon: '✦',
    color: '#06b6d4',
    skills: [
      { name: 'Communication', level: 90 },
      { name: 'Problem Solving', level: 88 },
      { name: 'Leadership', level: 80 },
      { name: 'Adaptability', level: 85 },
    ],
  },
];

function SkillCard({ group, index }) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        padding: '2rem',
        background: hovered ? `rgba(${group.color === '#00d4ff' ? '0,212,255' : group.color === '#7c3aed' ? '124,58,237' : group.color === '#f59e0b' ? '245,158,11' : group.color === '#10b981' ? '16,185,129' : group.color === '#ec4899' ? '236,72,153' : '6,182,212'},0.06)` : 'rgba(255,255,255,0.02)',
        border: `1px solid ${hovered ? group.color + '40' : 'rgba(255,255,255,0.06)'}`,
        borderRadius: '12px',
        transition: 'all 0.35s ease',
        transform: hovered ? 'translateY(-6px) perspective(600px) rotateX(2deg)' : 'translateY(0) perspective(600px) rotateX(0)',
        cursor: 'default',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Glow top border */}
      <div style={{
        position: 'absolute', top: 0, left: 0, right: 0, height: 2,
        background: hovered ? `linear-gradient(90deg, transparent, ${group.color}, transparent)` : 'transparent',
        transition: 'all 0.35s',
      }} />

      <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', marginBottom: '1.5rem' }}>
        <span style={{ fontSize: '1.4rem', color: group.color }}>{group.icon}</span>
        <h3 style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, color: '#fff', margin: 0, fontSize: '1rem', letterSpacing: '0.02em' }}>
          {group.category}
        </h3>
      </div>

      {group.skills.map((skill) => (
        <div key={skill.name} style={{ marginBottom: '1rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.35rem' }}>
            <span style={{ fontFamily: 'DM Mono, monospace', fontSize: '0.78rem', color: 'rgba(255,255,255,0.7)' }}>{skill.name}</span>
            <span style={{ fontFamily: 'DM Mono, monospace', fontSize: '0.7rem', color: group.color }}>{skill.level}%</span>
          </div>
          <div style={{ height: 3, background: 'rgba(255,255,255,0.06)', borderRadius: 2, overflow: 'hidden' }}>
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: `${skill.level}%` }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, delay: 0.3, ease: 'easeOut' }}
              style={{ height: '100%', background: `linear-gradient(90deg, ${group.color}99, ${group.color})`, borderRadius: 2 }}
            />
          </div>
        </div>
      ))}
    </motion.div>
  );
}

export default function Skills() {
  return (
    <section
      id="skills"
      style={{
        padding: '8rem 5vw',
        position: 'relative',
        background: 'radial-gradient(ellipse at 20% 50%, rgba(0,212,255,0.05) 0%, transparent 60%)',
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
            02 — Skills
          </span>
          <h2 style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: 'clamp(2rem, 5vw, 3.5rem)', color: '#fff', margin: '0.5rem 0 0', letterSpacing: '-0.02em' }}>
            Technical Arsenal
          </h2>
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>
          {skillGroups.map((group, i) => (
            <SkillCard key={group.category} group={group} index={i} />
          ))}
        </div>

        {/* Certifications */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          style={{ marginTop: '4rem' }}
        >
          <p style={{ fontFamily: 'DM Mono, monospace', fontSize: '0.7rem', color: '#00d4ff', letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: '1.5rem' }}>
            Certifications
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem' }}>
            {[
              { name: 'Oracle Cloud Infrastructure Data Science Professional', org: 'Oracle', color: '#f59e0b' },
              { name: 'Data Science Foundations', org: 'IBM', color: '#00d4ff' },
              { name: 'Python for Data Science', org: 'IBM', color: '#7c3aed' },
              { name: 'Power BI Data Visualization', org: 'Vtricks Technology', color: '#10b981' },
            ].map((cert) => (
              <motion.div
                key={cert.name}
                whileHover={{ scale: 1.04, borderColor: cert.color + '60' }}
                style={{
                  padding: '0.7rem 1.2rem',
                  border: `1px solid rgba(255,255,255,0.08)`,
                  borderRadius: '6px',
                  background: 'rgba(255,255,255,0.02)',
                  transition: 'all 0.2s',
                }}
              >
                <p style={{ fontFamily: 'Syne, sans-serif', fontWeight: 600, color: '#fff', margin: 0, fontSize: '0.82rem' }}>{cert.name}</p>
                <p style={{ fontFamily: 'DM Mono, monospace', fontSize: '0.7rem', color: cert.color, margin: '0.2rem 0 0' }}>{cert.org}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
