import React from 'react';
import './home.css';
import profileImage from '../../assets/yasser.png';
import YasserPdf from '../../assets/Yasser_Abu_Amro_Resume.pdf';
import { useLanguage } from '../../context/LanguageContext.jsx';

const Home = () => {
  const { t } = useLanguage();
  
  return (
    <section id="home" className="home-section">
      <div className="home-profile">
        <img src={profileImage} alt="Profile" className="home-profile-img" />
      </div>
      <div className="home-content">
        <p className="home-subtitle">{t('hello')}</p>
        <h1 className="home-title">
          <span className="animated-name">{t('name')}</span>
        </h1>
        <p className="home-description">
          {t('description')}
        </p>
        <div className="home-buttons">
          <a href="#contact" className="home-btn">{t('contactMe')}</a>
          <a href={YasserPdf} download="Yasser_Abu_Amro_Resume.pdf" className="home-btn resume-btn">
            <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>
            </svg>
            {t('downloadResume')}
          </a>
        </div>
      </div>
    </section>
  );
};

export default Home;