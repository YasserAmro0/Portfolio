
import './Navbar.css';
import React, { useState } from 'react';
import { useLanguage } from '../../../context/LanguageContext.jsx';

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const { language, toggleLanguage, t } = useLanguage();

  const handleMenuClick = () => {
    setMenuOpen(!menuOpen);
  };

  return (
    <nav className="navbar">
      <div className="navbar-logo">YA</div>
      <div className="navbar-menu" onClick={handleMenuClick}>
        <span></span>
        <span></span>
        <span></span>
      </div>
      <ul className={`navbar-links${menuOpen ? ' active' : ''}`}>
        <li><a href="#home" onClick={() => setMenuOpen(false)}>{t('home')}</a></li>
        <li><a href="#about" onClick={() => setMenuOpen(false)}>{t('about')}</a></li>
        <li><a href="#experience" onClick={() => setMenuOpen(false)}>{t('experience')}</a></li>
        <li><a href="#projects" onClick={() => setMenuOpen(false)}>{t('projects')}</a></li>
        <li><a href="#contact" onClick={() => setMenuOpen(false)}>{t('contact')}</a></li>
        <li>
          <button onClick={toggleLanguage} className="language-toggle" aria-label="Toggle Language">
            <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 9h7M11 21l5-10 5 10M12.751 5C11.783 10.77 8.07 15.61 3 18.129"/>
            </svg>
            <span>{language === 'en' ? 'AR' : 'EN'}</span>
          </button>
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;