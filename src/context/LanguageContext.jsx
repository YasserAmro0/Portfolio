import { createContext, useState, useContext } from 'react';

const LanguageContext = createContext();

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within LanguageProvider');
  }
  return context;
};

export const translations = {
  en: {
    // Navbar
    home: 'Home',
    about: 'About',
    experience: 'Experience',
    projects: 'Projects',
    contact: 'Contact',
    
    // Home
    hello: "Hello, I'm",
    name: 'Yasser Abu Amro',
    description: 'Full Stack Developer with expertise in building dynamic, scalable web applications using React, Node.js, and modern databases (MongoDB, PostgreSQL). Passionate about crafting efficient solutions and delivering exceptional user experiences.',
    aboutMe: 'About Me',
    contactMe: 'Contact Me',
    downloadResume: 'Download Resume',
    
    // About
    aboutTitle: 'About',
    me: 'Me',
    bio: 'Bio',
    bioText: 'I have over 3 years of experience as a Full Stack Developer, specializing in building robust web applications using modern technologies. I am passionate about creating efficient solutions and delivering exceptional user experiences.',
    education: 'Education',
    degree: 'Bachelor of Computer Science',
    university: 'Islamic University Of Gaza  • 2020 - 2025',
    technicalSkills: 'Technical Skills',
    frontend: 'Frontend',
    backend: 'Backend',
    cloud: 'Cloud & DevOps',
    tools: 'Tools',
    
    // Experience
    experienceTitle: 'Experience',
    
    // Projects
    featuredProjects: 'Featured',
    projectsWord: 'Projects',
    code: 'Code',
    demo: 'Demo',
    
    // Contact
    getInTouch: 'Get In',
    touch: 'Touch',
    contactSubtitle: "I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision.",
    contactInfo: 'Contact Information',
    email: 'Email',
    phone: 'Phone',
    location: 'Location',
    locationValue: 'Palestine - Gaza',
    socialLinks: 'Social Links',
    
    // Footer
    allRightsReserved: 'All rights reserved.',
  },
  ar: {
    // Navbar
    home: 'الرئيسية',
    about: 'عني',
    experience: 'الخبرة',
    projects: 'المشاريع',
    contact: 'التواصل',
    
    // Home
    hello: 'مرحباً، أنا',
    name: 'ياسر أبو عمرو',
    description: 'مطور Full Stack متخصص في بناء تطبيقات ويب ديناميكية وقابلة للتطوير باستخدام React و Node.js وقواعد البيانات الحديثة (MongoDB، PostgreSQL). شغوف بصياغة حلول فعالة وتقديم تجارب مستخدم استثنائية.',
    aboutMe: 'عني',
    contactMe: 'تواصل معي',
    downloadResume: 'تحميل السيرة الذاتية',
    
    // About
    aboutTitle: 'عن',
    me: 'نفسي',
    bio: 'نبذة',
    bioText: 'لدي أكثر من 3 سنوات من الخبرة كمطور Full Stack، متخصص في بناء تطبيقات ويب قوية باستخدام التقنيات الحديثة. أنا شغوف بإنشاء حلول فعالة وتقديم تجارب مستخدم استثنائية.',
    education: 'التعليم',
    degree: 'بكالوريوس علوم الحاسوب',
    university: 'الجامعة الإسلامية بغزة  • 2020 - 2025',
    technicalSkills: 'المهارات التقنية',
    frontend: 'الواجهة الأمامية',
    backend: 'الخادم',
    cloud: 'السحابة والتطوير',
    tools: 'الأدوات',
    
    // Experience
    experienceTitle: 'الخبرة',
    
    // Projects
    featuredProjects: 'المشاريع',
    projectsWord: 'المميزة',
    code: 'الكود',
    demo: 'المعاينة',
    
    // Contact
    getInTouch: 'تواصل',
    touch: 'معي',
    contactSubtitle: 'أنا دائماً منفتح لمناقشة مشاريع جديدة، أفكار إبداعية، أو فرص للمشاركة في رؤيتك.',
    contactInfo: 'معلومات التواصل',
    email: 'البريد الإلكتروني',
    phone: 'الهاتف',
    location: 'الموقع',
    locationValue: 'فلسطين - غزة',
    socialLinks: 'روابط التواصل الاجتماعي',
    
    // Footer
    allRightsReserved: 'جميع الحقوق محفوظة.',
  }
};

export const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState('en');

  const toggleLanguage = () => {
    setLanguage(prev => prev === 'en' ? 'ar' : 'en');
  };

  const t = (key) => {
    return translations[language][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, toggleLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};
