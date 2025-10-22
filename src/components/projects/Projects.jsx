import profileImage from '../../assets/yasser.png';
import AWNImage from '../../assets/awn.png';  
import EcImage from '../../assets/ecommerce.png';
import NtherapyImage from '../../assets/ntherapy.png';
import './Projects.css';
import { useLanguage } from '../../context/LanguageContext.jsx';

const Projects = () => {
  const { t, language } = useLanguage();
  
  const projects = [
    {
      title: 'AWN Platform',
      image: AWNImage,
      description: language === 'ar' 
        ? 'تطبيق ويب حديث ومتكامل مبني بـ Next.js لإدارة المنظمات والإعلانات وطلبات المستخدمين مع دعم متقدم للمصادقة والترجمة.'
        : 'A modern, full-featured web application built with Next.js for managing organizations, announcements, and user applications with advanced authentication and internationalization support.',
      tech: ['React', 'Next.js', 'PostgreSQL', 'Python','Django'],
      code: 'https://github.com/Ahmed-Alabadla/awn',
      demo: 'https://awn-platform.vercel.app/ar',
    },
    {
      title: 'E-commerce Multimarkt',
      image: EcImage,
      description: language === 'ar'
        ? 'متجر Multimarkt يوفر مجموعة متنوعة من المنتجات، من الكراسي والأرائك المريحة إلى أحدث الأجهزة المحمولة.'
        : 'Multimarkt offers a diverse range of products, from comfortable chairs and sofas to the latest mobile gadgets.',
      tech: ['Next.js', 'TypeScript', 'MongoDB', 'Node.js', 'Express','stripe'],
      code: 'https://github.com/YasserAmro0/Multimarket-Ecommerce',
      demo: 'https://multimarket-ecommerce.vercel.app/',
    },
    {
      title: 'Ntherapy Platform',
      image: NtherapyImage,
      description: language === 'ar'
        ? 'Ntherapy هو تطبيق ويب يساعد الناس على إيجاد المعالج المناسب لهم. يسمح للمستخدمين بالبحث عن معالجين معتمدين ومشاهدة تخصصاتهم وحجز موعد معهم.'
        : 'Ntherapy is a web application that helps people to find the right therapist for them. It allows users to search for Verified therapists and view their specialty. Users can also book an appointment with the therapist they choose.',
      tech: ['React', 'TypeScript', 'Material UI', 'Node.js','Express', 'postgreSQL'],
      code: 'https://github.com/YasserAmro0/Ntherapy',
      demo: 'https://ntherapy-react.vercel.app/',
    },
  ];

  return (
    <section id="projects" className="projects-section">
      <h2 className="projects-title">
        {t('featuredProjects')} <span className="projects-title-accent">{t('projectsWord')}</span>
      </h2>
      <div className="projects-grid">
        {projects.map((project, idx) => (
          <div className="project-card animate-project" key={idx} style={{ animationDelay: `${idx * 0.15 + 0.2}s` }}>
            <div className="project-image">
              <img src={project.image} alt={project.title} />
            </div>
            <div className="project-content">
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <div className="project-tech">
                {project.tech.map((t, i) => (
                  <span key={i}>{t}</span>
                ))}
              </div>
              <div className="project-buttons">
                <a href={project.code} className="project-btn code-btn" target="_blank" rel="noopener noreferrer">
                  <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"/>
                  </svg>
                  {t('code')}
                </a>
                <a href={project.demo} className="project-btn demo-btn" target="_blank" rel="noopener noreferrer">
                  <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"/>
                  </svg>
                  {t('demo')}
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;