
'use client';

import { useState } from 'react';
import Image from 'next/image';

export default function Home() {
  const [lang, setLang] = useState<'en' | 'ar'>('en');
  const ar = lang === 'ar';

  const cv = '/documents/Ahmed-Mohamed-CV.pdf';

  const experiences = [
    {
      role: 'Sales Representative',
      company: 'TEQNIA FOR ENGINEERING & DEVELOPMENT',
      date: 'Present',
      description: [
        'Promoted and sold specialized medical equipment and supplies to healthcare clients.',
        'Developed sales strategies and managed customer relations.',
      ],
    },
    {
      role: 'Sales & Financial Markets Consultant',
      company: 'VIGIN GLOBAL',
      date: '2023 – 2024',
      description: [
        'Evaluated client financial requirements, explained solutions, and supported sales through to closure.',
      ],
    },
    {
      role: 'Real Estate Sales Specialist',
      company: 'BOLD ROADS',
      date: '',
      description: [
        'Presented targeted property opportunities, followed up with leads, and supported the sales process.',
      ],
    },
    {
      role: 'Call Center Representative',
      company: "PAPA JOHN'S",
      date: '2022 – 2023',
      description: [
        'Handled customer calls, processed orders accurately, and resolved inquiries professionally.',
      ],
    },
  ];

  const projects = [
    {
      number: '01',
      type: 'MOBILE APPLICATION',
      name: 'HirePath',
      description:
        'An intelligent job-matching platform connecting job seekers with companies and suitable career opportunities.',
      tags: ['Flutter', 'Dart', 'Node.js', 'Express.js', 'MySQL'],
    },
    {
      number: '02',
      type: 'GRADUATION PROJECT',
      name: 'HealUp',
      description:
        'A pharmacy medicine availability and home delivery platform. Graduation project graded Excellent. Contributed to UI/UX design and backend development.',
      tags: ['HTML', 'CSS', 'JavaScript', 'Python', 'Flask', 'SQLite'],
    },
    {
      number: '03',
      type: 'MOBILE APPLICATION',
      name: 'Madrasty',
      description:
        'A school management mobile application for schedules, QR attendance, grades and reports.',
      tags: ['Flutter', 'Node.js', 'MySQL'],
    },
    {
      number: '04',
      type: 'WEB DEVELOPMENT',
      name: 'VELORA',
      description:
        'A company website and management platform involving frontend, backend, database management and user authentication.',
      tags: ['HTML', 'CSS', 'JavaScript', 'Node.js', 'Express.js', 'SQLite'],
    },
    {
      number: '05',
      type: 'RESEARCH PROJECT',
      name: 'EduFlow Research',
      description:
        'An experimental study comparing six web performance configurations using Lighthouse.',
      tags: ['React', 'Lighthouse'],
    },
  ];

  const certificates = [
    {
      name: 'Back End Course',
      issuer: 'Black Horse Courses',
      date: 'August – November 2025',
      image: '/certificates/01-backend-black-horse.jpg',
      page: 1,
    },
    {
      name: 'Cross-Platform Mobile App Development using Flutter',
      issuer: 'Information Technology Institute (ITI)',
      date: 'July 2026 · 102 Hours',
      image: '/certificates/02-iti-flutter.jpg',
      page: 2,
    },
    {
      name: 'Full Stack Development',
      issuer: 'Voltix',
      date: 'September – November 2026',
      image: '/certificates/03-voltix-full-stack.jpg',
      page: 3,
    },
    {
      name: 'UI/UX Design',
      issuer: 'Edraak',
      date: 'January 2025',
      image: '/certificates/04-edraak-ui-ux.jpg',
      page: 4,
    },
    {
      name: 'AI for Business Professionals',
      issuer: 'HP LIFE',
      date: 'June 2026',
      image: '/certificates/05-hp-life-ai-business.jpg',
      page: 5,
    },
    {
      name: 'AI for Beginners',
      issuer: 'HP LIFE',
      date: 'June 2026',
      image: '/certificates/06-hp-life-ai-beginners.jpg',
      page: 6,
    },
  ];

  const technicalSkills = [
    {
      category: 'Frontend',
      items: ['HTML5', 'CSS3', 'JavaScript', 'React', 'Next.js'],
    },
    {
      category: 'Mobile Development',
      items: ['Dart', 'Flutter', 'Firebase'],
    },
    {
      category: 'Backend',
      items: ['Node.js', 'Express.js', 'REST APIs', 'Python', 'Flask'],
    },
    {
      category: 'Database',
      items: ['MySQL', 'SQLite', 'Database Design'],
    },
    {
      category: 'Design & Analysis',
      items: ['UI/UX Design', 'Figma', 'Systems Analysis'],
    },
    {
      category: 'Tools & Testing',
      items: ['Git', 'GitHub', 'VS Code', 'Software Testing'],
    },
  ];

  const softSkills = [
    'Communication & Active Listening',
    'Problem Solving & Troubleshooting',
    'Teamwork & Collaboration',
    'Customer Relationship & CRM',
    'Negotiation & Sales Closing',
    'Lead Follow-up & Client Support',
    'Time Management & Adaptability',
    'Work Under Pressure',
  ];

  const achievements = [
    'Graduation project HealUp graded Excellent.',
    'Achieved monthly sales targets in medical equipment sales.',
    'Met and exceeded performance targets as a call center agent.',
    'Built five software projects across web, mobile and research.',
  ];

  const training = [
    {
      name: 'Cross-Platform Mobile Apps (Flutter)',
      provider: 'ITI · 102 Hours',
    },
    {
      name: 'Full-Stack Development Internship',
      provider: 'Voltix',
    },
    {
      name: 'Back-End Development Course',
      provider: 'Black Horse',
    },
    {
      name: 'UI/UX Design',
      provider: 'Edraak',
    },
    {
      name: 'UI/UX Design Course',
      provider: 'Ibdaa',
    },
    {
      name: 'AI for Beginners',
      provider: 'HP LIFE',
    },
    {
      name: 'AI for Business Professionals',
      provider: 'HP LIFE',
    },
  ];

  const navItems = [
    ['home', ar ? 'الرئيسية' : 'Home'],
    ['about', ar ? 'عني' : 'About'],
    ['experience', ar ? 'الخبرات' : 'Experience'],
    ['skills', ar ? 'المهارات' : 'Skills'],
    ['projects', ar ? 'المشاريع' : 'Projects'],
    ['certificates', ar ? 'الشهادات' : 'Certificates'],
    ['cv', ar ? 'السيرة الذاتية' : 'My CV'],
    ['contact', ar ? 'تواصل معي' : 'Contact'],
  ];

  return (
    <main className={ar ? 'portfolio rtl' : 'portfolio'}>
      {/* NAVBAR */}
      <nav className="navbar">
        <a href="#home" className="logo">
          AM<span>.</span>
        </a>

        <div className="nav-links">
          {navItems.map(([id, label]) => (
            <a href={`#${id}`} key={id}>
              {label}
            </a>
          ))}
        </div>

        <button
          className="language-btn"
          onClick={() => setLang(ar ? 'en' : 'ar')}
        >
          {ar ? 'EN' : 'عربي'}
        </button>
      </nav>

      {/* HERO */}
      <section className="hero" id="home">
        <div className="hero-content">
          <div className="availability">
            <span className="pulse" />
            {ar ? 'مرحباً بك في معرض أعمالي' : 'WELCOME TO MY PORTFOLIO'}
          </div>

          <p className="intro">{ar ? 'مرحباً، أنا' : "Hello, I'm"}</p>

          <h1>
            Ahmed Mohamed Saleh
            <span className="gradient-text">
              {ar
                ? 'مطور برمجيات وخريج نظم معلومات الأعمال'
                : 'Software Developer'}
            </span>
          </h1>

          <p className="description">
            {ar
              ? 'خريج نظم معلومات الأعمال، أجمع بين الخبرة في المبيعات وخدمة العملاء والمهارات التقنية في تطوير تطبيقات الويب والموبايل.'
              : 'Business Information Systems graduate combining professional experience in sales and customer service with technical skills in web and mobile application development.'}
          </p>

          <div className="hero-actions">
            <a href="#projects" className="primary-btn">
              {ar ? 'استكشف مشاريعي' : 'Explore My Work'} ↗
            </a>

            <a
              href={cv}
              target="_blank"
              rel="noopener noreferrer"
              className="secondary-btn"
            >
              {ar ? 'عرض السيرة الذاتية' : 'View CV'} ↗
            </a>

            <a
              href={cv}
              download="Ahmed-Mohamed-CV.pdf"
              className="secondary-btn"
            >
              {ar ? 'تحميل CV' : 'Download CV'} ↓
            </a>
          </div>

          <div className="social-links">
            <a
              href="https://github.com/ahmedgedo800-maker"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub ↗
            </a>
            <a
              href="https://www.linkedin.com/in/ahmed-mohamed-6a2067318/"
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn ↗
            </a>
            <a href="mailto:ahmedgedo800@gmail.com">Email ↗</a>
          </div>
        </div>

        <div className="hero-visual">
          <div className="glow" />

          <div className="code-card">
            <div className="code-header">
              <div className="window-dots">
                <i />
                <i />
                <i />
              </div>
              <span>developer.ts</span>
            </div>

            <div className="code-body">
              <p>
                <span className="code-purple">const</span> developer = {'{'}
              </p>

              <p className="indent">
                <span className="code-blue">name</span>:{' '}
                <span className="code-green">
                  &apos;Ahmed Mohamed Saleh&apos;
                </span>
                ,
              </p>

              <p className="indent">
                <span className="code-blue">degree</span>:{' '}
                <span className="code-green">
                  &apos;Business Information Systems&apos;
                </span>
                ,
              </p>

              <p className="indent">
                <span className="code-blue">role</span>:{' '}
                <span className="code-green">
                  &apos;Software Developer&apos;
                </span>
                ,
              </p>

              <p className="indent">
                <span className="code-blue">skills</span>: [
              </p>

              <p className="indent2">
                <span className="code-green">&apos;React&apos;</span>,
              </p>

              <p className="indent2">
                <span className="code-green">&apos;Flutter&apos;</span>,
              </p>

              <p className="indent2">
                <span className="code-green">&apos;Node.js&apos;</span>
              </p>

              <p className="indent">],</p>

              <p className="indent">
                <span className="code-blue">passion</span>:{' '}
                <span className="code-green">
                  &apos;Building Ideas&apos;
                </span>
              </p>

              <p>{'}'}</p>

              <p className="code-comment">
                {"// Let's build something great."}
              </p>
            </div>
          </div>

          <div className="floating-badge badge-one">
            ✦ Creative Thinking
          </div>
          <div className="floating-badge badge-two">
            &lt; Code. Build. Create. /&gt;
          </div>
        </div>
      </section>

      <div className="hero-footer">
        <span>BASED IN EGYPT 🇪🇬</span>
        <span>BUSINESS INFORMATION SYSTEMS</span>
        <span>SCROLL TO EXPLORE ↓</span>
      </div>

      {/* PROFESSIONAL SUMMARY */}
      <section className="content-section" id="about">
        <div className="section-heading">
          <span className="section-label">01 / PROFESSIONAL SUMMARY</span>
          <h2>{ar ? 'نبذة مهنية' : 'Professional Summary'}</h2>
          <p>
            {ar
              ? 'خريج نظم معلومات الأعمال بتقدير جيد، ولدي خبرة مهنية في المبيعات وخدمة العملاء ومبيعات الأجهزة الطبية والعقارات والخدمات المالية. أجمع بين الفهم التجاري والمهارات التقنية، مع خبرة عملية في تطوير تطبيقات الويب باستخدام Node.js وExpress وJavaScript وSQLite وREST APIs. أبحث عن فرص في المبيعات أو خدمة العملاء أو تطوير الأعمال أو الدعم الفني أو تحليل الأعمال أو تطوير الويب.'
              : 'Business Information Systems (BIS) graduate with a Good academic standing and professional experience across sales, customer service, call center operations, medical equipment sales, real estate sales, and financial services. Strong combination of business acumen and technical skills, with hands-on experience developing full-stack web applications using Node.js, Express, JavaScript, SQLite, and REST APIs. Experienced in client communication, lead follow-up, technical troubleshooting, and solution presentation. Seeking opportunities in Sales, Customer Service, Business Development, IT Support, Business Analysis, or Junior Web Development.'}
          </p>
        </div>

        <div className="about-grid">
          <article className="about-card">
            <span className="card-icon">✦</span>
            <h3>{ar ? 'تطوير البرمجيات' : 'Software Development'}</h3>
            <p>
              {ar
                ? 'تطوير تطبيقات الويب والموبايل باستخدام تقنيات حديثة.'
                : 'Building web and mobile applications using modern technologies.'}
            </p>
          </article>

          <article className="about-card">
            <span className="card-icon">◈</span>
            <h3>
              {ar ? 'تحليل الأعمال والأنظمة' : 'Business & Systems Analysis'}
            </h3>
            <p>
              {ar
                ? 'خلفية أكاديمية في نظم معلومات الأعمال وتحليل المتطلبات.'
                : 'Academic background in Business Information Systems and requirements analysis.'}
            </p>
          </article>

          <article className="about-card">
            <span className="card-icon">⌘</span>
            <h3>
              {ar ? 'المبيعات وخدمة العملاء' : 'Sales & Customer Service'}
            </h3>
            <p>
              {ar
                ? 'خبرة في التواصل مع العملاء ومتابعة العملاء المحتملين وتقديم الحلول.'
                : 'Experience in client communication, lead follow-up and solution presentation.'}
            </p>
          </article>
        </div>
      </section>

      {/* EXPERIENCE */}
      <section className="content-section" id="experience">
        <div className="section-heading">
          <span className="section-label">02 / CAREER JOURNEY</span>
          <h2>{ar ? 'الخبرات العملية' : 'Work Experience'}</h2>
          <p>
            {ar
              ? 'خبراتي المهنية في المبيعات وخدمة العملاء والخدمات المالية.'
              : 'My professional experience across sales, customer service and financial services.'}
          </p>
        </div>

        <div className="timeline">
          {experiences.map((job) => (
            <article className="experience-card" key={job.company}>
              <div className="experience-top">
                <div>
                  <h3>{job.role}</h3>
                  <span className="experience-company">{job.company}</span>
                </div>

                {job.date && (
                  <span className="experience-date">{job.date}</span>
                )}
              </div>

              <ul>
                {job.description.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      {/* EDUCATION */}
      <section className="content-section" id="education">
        <div className="section-heading">
          <span className="section-label">03 / EDUCATION</span>
          <h2>{ar ? 'التعليم الأكاديمي' : 'Education'}</h2>
        </div>

        <div className="education-strip">
          <div>
            <span>{ar ? 'درجة البكالوريوس' : "BACHELOR'S DEGREE"}</span>
            <h3>Business Information Systems (BIS)</h3>
            <p>
              The Higher Institute for Computers and Information Technology,
              Shorouk Academy
            </p>
            <p>
              {ar
                ? 'سنة التخرج: 2026 | التقدير العام: جيد (72.98%)'
                : 'Graduation Year: 2026 | Overall Grade: Good (72.98%)'}
            </p>
          </div>
          <strong>2026</strong>
        </div>
      </section>

      {/* TECHNICAL SKILLS */}
      <section className="content-section" id="skills">
        <div className="section-heading">
          <span className="section-label">04 / TECHNICAL SKILLS</span>
          <h2>{ar ? 'المهارات التقنية' : 'Technical Skills'}</h2>
          <p>
            {ar
              ? 'التقنيات والأدوات التي استخدمتها في التعلم والتدريب والمشاريع.'
              : 'Technologies and tools used throughout my learning, training and projects.'}
          </p>
        </div>

        <div className="skills-grid">
          {technicalSkills.map((skill) => (
            <article className="skill-card" key={skill.category}>
              <h3>{skill.category}</h3>
              <div className="skill-tags">
                {skill.items.map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* SOFT SKILLS */}
      <section className="content-section">
        <div className="section-heading">
          <span className="section-label">05 / SOFT SKILLS</span>
          <h2>{ar ? 'المهارات الشخصية' : 'Soft Skills'}</h2>
        </div>

        <div className="soft-skills-grid">
          {softSkills.map((skill) => (
            <div className="soft-skill" key={skill}>
              <span>✦</span>
              {skill}
            </div>
          ))}
        </div>
      </section>

      {/* PROJECTS */}
      <section className="content-section" id="projects">
        <div className="section-heading">
          <span className="section-label">06 / SELECTED WORK</span>
          <h2>{ar ? 'مشاريعي' : 'Featured Projects'}</h2>
          <p>
            {ar
              ? 'مشاريع في تطوير تطبيقات الويب والموبايل والبحث التقني.'
              : 'Projects across web development, mobile applications and technical research.'}
          </p>
        </div>

        <div className="projects-grid">
          {projects.map((project) => (
            <article className="project-card" key={project.name}>
              <div className="project-top">
                <span>{project.number}</span>
                <span className="project-type">{project.type}</span>
              </div>

              <div className="project-symbol">◈</div>
              <h3>{project.name}</h3>
              <p>{project.description}</p>

              <div className="project-tags">
                {project.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* TRAINING */}
      <section className="content-section" id="training">
        <div className="section-heading">
          <span className="section-label">07 / TRAINING</span>
          <h2>{ar ? 'التدريب والدورات' : 'Training & Courses'}</h2>
        </div>

        <div className="training-grid">
          {training.map((item) => (
            <article
              className="training-card"
              key={item.name + item.provider}
            >
              <span className="training-icon">✧</span>
              <div>
                <h3>{item.name}</h3>
                <p>{item.provider}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* CERTIFICATES */}
      <section className="content-section" id="certificates">
        <div className="section-heading">
          <span className="section-label">08 / CERTIFICATIONS</span>
          <h2>{ar ? 'الشهادات' : 'Certificates & Credentials'}</h2>
          <p>
            {ar
              ? 'شهادات ودورات تدريبية في البرمجيات والتصميم والتكنولوجيا.'
              : 'Professional certifications and training in software development, design and technology.'}
          </p>
        </div>

        <div className="certificates-grid">
          {certificates.map((certificate) => (
            <article className="certificate-card" key={certificate.name}>
              <a
                className="certificate-image"
                href={`/certificates/05_Training_Certificates.pdf#page=${certificate.page}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View ${certificate.name}`}
              >
                <Image
                  src={certificate.image}
                  alt={certificate.name}
                  width={600}
                  height={400}
                  className="certificate-preview"
                />
                <span className="certificate-overlay">
                  {ar ? 'عرض الشهادة ↗' : 'View Certificate ↗'}
                </span>
              </a>

              <div className="certificate-info">
                <span className="certificate-issuer">
                  {certificate.issuer}
                </span>
                <h3>{certificate.name}</h3>
                <p>{certificate.date}</p>

                <a
                  href={`/certificates/05_Training_Certificates.pdf#page=${certificate.page}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="certificate-link"
                >
                  {ar ? 'فتح الشهادة' : 'View Credential'} ↗
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* ACHIEVEMENTS */}
      <section className="content-section" id="achievements">
        <div className="section-heading">
          <span className="section-label">09 / HIGHLIGHTS</span>
          <h2>{ar ? 'أبرز الإنجازات' : 'Key Achievements'}</h2>
        </div>

        <div className="achievements-grid">
          {achievements.map((achievement, index) => (
            <article className="achievement-card" key={achievement}>
              <span>0{index + 1}</span>
              <p>{achievement}</p>
            </article>
          ))}
        </div>
      </section>

      {/* CV */}
      <section className="content-section" id="cv">
        <div className="section-heading">
          <span className="section-label">10 / MY RESUME</span>
          <h2>{ar ? 'السيرة الذاتية' : 'My CV'}</h2>
          <p>
            {ar
              ? 'يمكنك الاطلاع على سيرتي الذاتية أو تحميل نسخة PDF.'
              : 'Explore my professional background or download my CV in PDF format.'}
          </p>
        </div>

        <div className="cv-card">
          <div className="cv-content">
            <span className="cv-icon">📄</span>
            <h3>Ahmed Mohamed Saleh</h3>
            <p>Business Information Systems Graduate</p>
            <p>
              {ar
                ? 'الخبرات العملية · التعليم · المهارات · المشاريع · الشهادات'
                : 'Experience · Education · Skills · Projects · Certifications'}
            </p>
          </div>

          <div className="cv-actions">
            <a
              href={cv}
              target="_blank"
              rel="noopener noreferrer"
              className="primary-btn"
            >
              {ar ? 'عرض السيرة الذاتية' : 'View CV'} ↗
            </a>

            <a
              href={cv}
              download="Ahmed-Mohamed-CV.pdf"
              className="secondary-btn"
            >
              {ar ? 'تحميل PDF' : 'Download PDF'} ↓
            </a>
          </div>
        </div>
      </section>

      {/* LANGUAGES */}
      <section className="content-section" id="languages">
        <div className="section-heading">
          <span className="section-label">11 / LANGUAGES</span>
          <h2>{ar ? 'اللغات' : 'Languages'}</h2>
        </div>

        <div className="languages-grid">
          <article className="language-card">
            <h3>{ar ? 'العربية' : 'Arabic'}</h3>
            <span>{ar ? 'اللغة الأم' : 'Native'}</span>
          </article>

          <article className="language-card">
            <h3>{ar ? 'الإنجليزية' : 'English'}</h3>
            <span>{ar ? 'متوسط' : 'Intermediate'}</span>
          </article>
        </div>
      </section>

      {/* CONTACT */}
      <section className="content-section" id="contact">
        <div className="section-heading">
          <span className="section-label">12 / CONTACT</span>
          <h2>{ar ? 'لنعمل معاً' : "Let's Work Together"}</h2>
          <p>
            {ar
              ? 'هل لديك مشروع أو فرصة عمل؟ يسعدني التواصل معك.'
              : "Have a project or opportunity in mind? I'd love to hear from you."}
          </p>
        </div>

        <div className="contact-details">
          <a href="tel:+201551836512">📞 +20 155 183 6512</a>
          <a href="mailto:ahmedgedo800@gmail.com">
            ✉ ahmedgedo800@gmail.com
          </a>
          <span>📍 Cairo, Egypt</span>
        </div>

        <div className="contact-links">
          <a
            href="https://github.com/ahmedgedo800-maker"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub ↗
          </a>
          <a
            href="https://www.linkedin.com/in/ahmed-mohamed-6a2067318/"
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn ↗
          </a>
          <a href={cv} target="_blank" rel="noopener noreferrer">
            View CV ↗
          </a>
          <a href={cv} download="Ahmed-Mohamed-CV.pdf">
            Download CV ↓
          </a>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="site-footer">
        <a href="#home" className="logo">
          AM<span>.</span>
        </a>

        <p>
          © {new Date().getFullYear()} Ahmed Mohamed Saleh. All rights
          reserved.
        </p>

        <a href="#home">
          {ar ? 'العودة للأعلى ↑' : 'Back to top ↑'}
        </a>
      </footer>
    </main>
  );
}
