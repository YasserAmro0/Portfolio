import React from 'react';
import './Experience.css';

const jobs = [
  {
    title: 'Full Stack Developer',
    company: 'Tech From Palestine',
    date: '2024 - 2025',
    description:
      'Tech from Palestine is a non-profit project incubator dedicated to Palestinian tech talent, e.g. by providing mentorship.',
    achievements: [
      'Built a full-stack web platform using React, Next.js, and Redux.',
      'Integrated Stripe for secure online donation processing and AWS S3 for storing talent profile images.',
      'Facilitated the hiring of 10 individuals through the platform\'s recruitment and talent-matching functionality.',
      
    ],
  },
  {
    title: 'Intern Full Stack Developer',
    company: 'Gaza Sky Geeks',
    date: '2022 - 2023',
    description:
      'Built scalable web applications from scratch using MERN stack. Collaborated with cross-functional teams to deliver high-quality products.',
    achievements: [
      'Developed 10+ web applications',
      'Integrated third-party APIs',
      'Reduced server costs by 30%',
    ],
  },
];

const Experience = () => (
  <section id="experience" className="experience-section">
    <h2 className="experience-title">
      Work <span className="experience-title-accent">Experience</span>
    </h2>
    <div className="timeline-container">
      <div className="timeline">
        {jobs.map((job, idx) => (
          <div className="timeline-item" key={idx} style={{ animationDelay: `${idx * 0.2 + 0.2}s` }}>
            <div className="timeline-dot" />
            <div className="experience-card animate-card">
              <div className="experience-card-header">
                <div className="experience-card-title">
                  <span className="company-icon">
                    <svg width="20" height="20" fill="none" viewBox="0 0 24 24"><path stroke="#8f5fff" strokeWidth="2" d="M3 21V7a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v14H3z"/><path stroke="#8f5fff" strokeWidth="2" d="M9 21V9h6v12"/></svg>
                  </span>
                  <span className="job-title">{job.title}</span>
                </div>
                <div className="experience-card-date">
                  <span className="calendar-icon">
                    <svg width="18" height="18" fill="none" viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="16" rx="2" stroke="#ccc" strokeWidth="2"/><path stroke="#ccc" strokeWidth="2" d="M16 3v4M8 3v4"/></svg>
                  </span>
                  {job.date}
                </div>
              </div>
              <div className="company-name">{job.company}</div>
              <div className="job-description">{job.description}</div>
              <div className="job-achievements">
                <b>Key Achievements:</b>
                <ul>
                  {job.achievements.map((ach, i) => (
                    <li key={i}>{ach}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Experience;