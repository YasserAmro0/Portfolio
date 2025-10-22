import './App.css';
import Home from './components/home/Home.jsx';
import Navbar from './components/shared/navbar/Navbar.jsx';
import About from './components/about/About.jsx';
import Experience from './components/experience/Experience.jsx';
import Projects from './components/projects/Projects.jsx';
import Contact from './components/contact/Contact.jsx';
import Footer from './components/shared/footer/Footer.jsx';
import ProgressBar from './components/shared/progressBar/ProgressBar.jsx';
import ScrollToTop from './components/shared/scrollToTop/ScrollToTop.jsx';
import { LanguageProvider, useLanguage } from './context/LanguageContext.jsx';

const AppContent = () => {
  const { language } = useLanguage();
  
  return (
    <div className="app-container" dir={language === 'ar' ? 'rtl' : 'ltr'}>
      <ProgressBar />
      <Navbar />
      <Home />
      <About />
      <Experience />
      <Projects />
      <Contact/>
      <Footer />
      <ScrollToTop />
    </div>
  );
}

const App = () => {
  return (
    <LanguageProvider>
      <AppContent />
    </LanguageProvider>
  );
}

export default App
