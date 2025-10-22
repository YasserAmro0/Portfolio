import './Footer.css';
import { useLanguage } from '../../../context/LanguageContext.jsx';

const Footer = () => {
  const { t } = useLanguage();
  
  return (
    <footer className="footer">
      <div className="footer-content">
        <p className="footer-text">© 2025 {t('name')}. {t('allRightsReserved')}</p>
      </div>
    </footer>
  );
};

export default Footer;
