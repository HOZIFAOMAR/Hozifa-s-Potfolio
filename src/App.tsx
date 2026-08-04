import { useState } from 'react';
import './App.css';

function App() {
  // ⚙️ اكتب روابطك هنا لتفعيلها تلقائياً في كامل الصفحة
  const HozifaConfig = {
    github: "https://github.com/HOZIFAOMAR",      // رابط الجيت هاب الخاص بك
    youtube: "https://www.youtube.com/@HOZIFA-prog", // رابط لينكد إن الخاص بك
    facebook: "https://www.facebook.com/share/1bhbVWWJit/",    // رابط تويتر الخاص بك
    email: "hozifaomar884@gmail.com",                     // بريدك الإلكتروني لزر التواصل
    
    // روابط المشاريع (تبدلها بروابط أعمالك الحقيقية)
    project1Live: "https://project1-live.com",
    project1Code: "https://github.com/project1",
    
    project2Live: "https://project2-live.com",
    project2Code: "https://github.com/project2",
    
    project3Live: "https://project3-live.com",
    project3Code: "https://github.com/project3",
  };

  // State للتحكم في فتح وإغلاق الأسئلة الشائعة
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const faqData = [
    {
      question: "What is your typical project timeline?",
      answer: "A standard landing page or portfolio takes about 3-5 days. Complex web applications or dashboards usually range from 2 to 4 weeks depending on the specifications."
    },
    {
      question: "Do you build websites using premium design systems?",
      answer: "Yes, I build layouts using tailored modern UI systems, and I have high expertise in utilizing frameworks like Bootstrap CSS and custom responsive grids."
    },
    {
      question: "Are the websites you build fully responsive?",
      answer: "Absolutely. Every interface is thoroughly tested on mobile, tablet, and ultra-wide desktop displays to ensure a pixel-perfect, seamless user experience."
    }
  ];

  return (
    <div className="portfolio-container">
      {/* Navigation Bar */}
      <nav className="nav-bar">
        <div className="nav-logo">Ho<span className="zifa">zifa</span></div>
        <div className="nav-links">
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#services">Services</a>
          <a href="#experience">Experience</a>
          <a href="#projects">Projects</a>
          <a href="#faq">FAQ</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>


      {/* Hero Section */}
      <section id="#about" className="hero-section" >
        <div className="hero-content">
          <span className="welcome-badge">Welcome to Hozifa's Portfolio</span>
          <h1>Hi, I am <span className="gradient-text">Frontend Developer</span></h1>
          <p className="hero-subtitle">
            Crafting high-performance, interactive, and beautifully designed web 
            with modern technologies.
          </p>
          <div className="hero-actions">
            <a href="#projects" className="btn-primary">View My Work</a>
            <a href="#contact" className="btn-secondary">Let's Talk</a>
          </div>
          {/* Active Social Links */}
          <div className="hero-socials">
            <a href={HozifaConfig.github} target="_blank" rel="noreferrer" className="social-icon-link">GitHub ↗</a>
            <a href={HozifaConfig.youtube} target="_blank" rel="noreferrer" className="social-icon-link">Youtube ↗</a>
            <a href={HozifaConfig.facebook} target="_blank" rel="noreferrer" className="social-icon-link">Facebook ↗</a>
          </div>
        </div>
        <div className="hero-glow"></div>
      </section>

            {/* About Me Section (NEW) */}
      <section className="about-section" id="about">
        <h2 className="section-title">About Me</h2>
        <div className="about-container">
          <div className="about-text-block">
            <h3>Who is Hozifa?</h3>
            <p>
              I am a dedicated Frontend Developer with a deep love for structural aesthetics and code optimization. 
              My journey started with a strong fascination with how user interfaces translate business logic into visual stories. 
              Today, I focus on constructing high-quality single-page web applications, interactive interfaces, and fluid user systems.
            </p>
            <p>
              Whether it is architecting modular components in React, managing data with TypeScript, or polishing user journeys via micro-interactions, 
              I strive for pixel perfection and sub-second load times. I look forward to working on creative problems and building future-proof digital tools.
            </p>
          </div>
        </div>
      </section>


      {/* Skills Section */}
      <section className="skills-section" id="skills">
        <h2 className="section-title">Technical Expertise</h2>
        <div className="skills-grid">
          <div className="skill-card"><a href="https://www.youtube.com/playlist?list=PLYyqC4bNbCIfMY5CoGmiWaPi9l86qaz5B" target='_blank'>HTML5 </a>/ <a href="https://www.youtube.com/playlist?list=PLYyqC4bNbCIdES52srHE6xTiIgvgMkBWu" target='_blank'>CSS3</a></div>
          <div className="skill-card"><a href="https://youtu.be/65EFKUpYk2A" target='_blank'>Bootstrap CSS</a></div>
          <div className="skill-card js"><a href="https://www.youtube.com/playlist?list=PLYyqC4bNbCIeLEjcSPO61bsGPKEvYceb0" target='_blank'>JavaScript (ES6+)</a></div>
          <div className="skill-card ts"><a href="https://www.youtube.com/watch?v=fIkRHc2plxE " target='_blank'>TypeScript</a></div>
          <div className="skill-card"><a href="https://www.youtube.com/playlist?list=PLYyqC4bNbCIdSZ-JayMLl4WO2Cr995vyS" target='_blank'>React</a> / <a href="https://www.youtube.com/watch?v=_t4c-vxalp4" target='_blank'>Next.js</a></div>
          <div className="skill-card git"><a href="https://www.youtube.com/watch?v=_t4c-vxalp4" target='_blank'>Git / GitHub</a></div>
        </div>
      </section>

      {/* Services Section */}
      <section className="services-section" id="services">
        <h2 className="section-title">What I Offer</h2>
        <div className="services-grid">
          <div className="service-card">
            <div className="service-icon">💻</div>
            <h3>Web Development</h3>
            <p>Building scalable, robust, and fast dynamic single-page web applications using React and Next.js.</p>
          </div>
          <div className="service-card">
            <div className="service-icon">📱</div>
            <h3>Responsive Design</h3>
            <p>Crafting flawless layouts that look and perform beautifully on desktops, tablets, and smartphones.</p>
          </div>
          <div className="service-card">
            <div className="service-icon">⚡</div>
            <h3>Performance Optimization</h3>
            <p>Enhancing web performance, speed scores, and implementing semantic HTML structure for better SEO rankings.</p>
          </div>
        </div>
      </section>
      {/* Experience & Timeline Section */}
      <section className="experience-section" id="experience">
        <h2 className="section-title">My Journey</h2>
        <div className="timeline">
          <div className="timeline-item">
            <div className="timeline-dot"></div>
            <div className="timeline-date">2024 - Present</div>
            <div className="timeline-content">
              <h3>Freelance Frontend Developer</h3>
              <p>Delivered custom web applications for international clients, focusing on responsive layout implementation and pixel-perfect design accuracy.</p>
            </div>
          </div>
          <div className="timeline-item">
            <div className="timeline-dot"></div>
            <div className="timeline-date">2023 - 2024</div>
            <div className="timeline-content">
              <h3>Frontend Developer Trainee</h3>
              <p>Collaborated with engineering teams to build modular UI components, optimizing website load velocity and improving overall accessibility score.</p>
            </div>
          </div>
          <div className="timeline-item">
            <div className="timeline-dot"></div>
            <div className="timeline-date">2020 - 2023</div>
            <div className="timeline-content">
              <h3>Self-Taught & Open Source Contributor</h3>
              <p>Mastered core programming concepts, built personal projects, and participated in web design challenges across different frontend platforms.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section className="projects-section" id="projects">
        <h2 className="section-title">Featured Projects</h2>
        <div className="projects-grid">
          {/* Project 1 */}
          <div className="project-card">
            <div className="project-img-placeholder">E-Commerce Platform</div>
            <div className="project-info">
              <h3>Next-Gen E-Commerce</h3>
              <p>A lightning-fast storefront featuring seamless cart mechanics, global state management, and secure checkout simulation.</p>
              <div className="project-tags"><span>React</span><span>TypeScript</span></div>
              <div className="project-links">
                <a href={HozifaConfig.project1Live} target="_blank" rel="noreferrer">Live Demo</a>
                <a href={HozifaConfig.project1Code} target="_blank" rel="noreferrer">Code</a>
              </div>
            </div>
          </div>

          {/* Project 2 */}
          <div className="project-card">
            <div className="project-img-placeholder">Analytics Dashboard</div>
            <div className="project-info">
              <h3>Enterprise Dashboard</h3>
              <p>An intuitive back-office application displaying complex data visualization, real-time filtering, and modern charts.</p>
              <div className="project-tags"><span>Vite</span><span>CSS Modules</span></div>
              <div className="project-links">
                <a href={HozifaConfig.project2Live} target="_blank" rel="noreferrer">Live Demo</a>
                <a href={HozifaConfig.project2Code} target="_blank" rel="noreferrer">Code</a>
              </div>
            </div>
          </div>

          {/* Project 3 */}
          <div className="project-card">
            <div className="project-img-placeholder">Crypto Wallet UI</div>
            <div className="project-info">
              <h3>Web3 Dashboard Interface</h3>
              <p>A clean crypto portfolio UI focusing on flawless dark mode layout and dynamic market chart updates.</p>
              <div className="project-tags"><span>React</span><span>Bootstrap</span></div>
              <div className="project-links">
                <a href={HozifaConfig.project3Live} target="_blank" rel="noreferrer">Live Demo</a>
                <a href={HozifaConfig.project3Code} target="_blank" rel="noreferrer">Code</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="credits-section" id="credits">
        <h2 className="section-title">Special Thanks</h2>
        <div className="credits-container">
          <div className="credit-card">
            <div className="credit-badge">Family</div>
            <h3>To My Beloved Parents</h3>
            <p>For their endless love, continuous prayers, and unwavering support during my long nights of coding and learning.</p>
          </div>
          <div className="credit-card">
            <div className="credit-badge">Mentors</div>
            <h3>To My Mentors & Teachers</h3>
            <p>content creator on YouTube, and open-source developer who shared their knowledge and lit up my programming path.</p>
            <br />
            <hr />
            <br />
            <p>Professor: Osama Elzero <br /> Elzero Web School platform and Tarmeez Academy</p>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="faq-section" id="faq">
        <h2 className="section-title">Frequently Asked Questions</h2>
        <div className="faq-container">
          {faqData.map((item, index) => (
            <div 
              key={index} 
              className={`faq-item ${openFaq === index ? 'active' : ''}`}
              onClick={() => toggleFaq(index)}
            >
              <div className="faq-question">
                <h3>{item.question}</h3>
                <span className="faq-icon">{openFaq === index ? '−' : '+'}</span>
              </div>
              <div className="faq-answer">
                <p>{item.answer}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Contact Section */}
      <section className="contact-section" id="contact">
        <h2 className="section-title">Have a Project in Mind?</h2>
        <p>I'm always open to discussing new opportunities, freelance work, or full-time roles.</p>
        <a href={`mailto:${HozifaConfig.email}`} className="email-button">Drop Me a Message</a>
      </section>

      {/* Footer */}
      <footer className="footer">
        <p>&copy; 2026 Crafted with passion by a Frontend Engineer.</p>
      </footer>
    </div>
  );
}

export default App;
