import React from 'react';
import './About.css';
import { useLanguage } from '../../context/LanguageContext.jsx';

const About = () => {
  const { t } = useLanguage();
  
  return (
    <section id="about" className="about-section">
      <h2 className="about-title">
        {t('aboutTitle')} <span className="about-title-accent">{t('me')}</span>
      </h2>
      <div className="about-cards">
        <div className="about-card">
          <h3>{t('bio')}</h3>
          <p>
            {t('bioText')}
          </p>
        </div>
        <div className="about-card">
          <h3>{t('education')}</h3>
          <p><b>{t('degree')}</b><br />{t('university')}</p>
        </div>
      </div>
      <h3 className="skills-title">{t('technicalSkills')}</h3>
      <div className="skills-cards">
        <div className="skills-card">
          <div className="skills-icon frontend animate-icon">
            <svg width="32" height="32" fill="none" viewBox="0 0 24 24"><path stroke="#8f5fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M16 18v-2a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v2m16-10-4 4m0 0 4 4m-4-4h12"/></svg>
          </div>
          <h4>{t('frontend')}</h4>
          <div className="skills-tags">
            <span>React</span><span>Next.js</span><span>TypeScript</span><span>Tailwind CSS</span>
          </div>
        </div>
        <div className="skills-card">
          <div className="skills-icon backend animate-icon">
            <svg width="32" height="32" fill="none" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" stroke="#2ec4c6" strokeWidth="2"/><path stroke="#2ec4c6" strokeWidth="2" d="M8 12h8M12 8v8"/></svg>
          </div>
          <h4>{t('backend')}</h4>
          <div className="skills-tags">
            <span>Node.js</span><span>Express</span><span>PostgreSQL</span><span>MongoDB</span>
          </div>
        </div>
        <div className="skills-card">
          <div className="skills-icon cloud animate-icon">
            <svg width="32" height="32" fill="none" viewBox="0 0 24 24"><path stroke="#8f5fff" strokeWidth="2" d="M7 18a5 5 0 1 1 2-9.584A7 7 0 0 1 21 13a4 4 0 0 1-4 5H7z"/></svg>
          </div>
          <h4>{t('cloud')}</h4>
          <div className="skills-tags">
            <span>AWS</span><span>Docker</span><span>CI/CD</span><span>Kubernetes</span>
          </div>
        </div>
        <div className="skills-card">
          <div className="skills-icon tools animate-icon">
            <svg width="32" height="32" fill="none" viewBox="0 0 24 24"><path stroke="#2ec4c6" strokeWidth="2" d="M17 7V3m0 0h-2m2 0h2m-2 0v4m0 0a5 5 0 1 1-4 8.9"/></svg>
          </div>
          <h4>{t('tools')}</h4>
          <div className="skills-tags">
            <span>Git</span><span>GitHub</span><span>Jira</span><span>VS Code</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;