
import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('home')

  const navItems = [
    { name: 'Home', icon: '⌂', link: '#home' },
    { name: 'About', icon: '◉', link: '#about' },
    { name: 'Skills', icon: '✦', link: '#skills' },
    { name: 'Projects', icon: '▣', link: '#projects' },
    { name: 'Experience', icon: '▤', link: '#experience' },
    { name: 'Contact', icon: '✉', link: '#contact' },
  ]

  const closeMenu = () => setMenuOpen(false)

  useEffect(() => {
    const sections = document.querySelectorAll('main section[id]')

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id)
          }
        })
      },
      {
        rootMargin: '-20% 0px -55% 0px',
      }
    )

    sections.forEach((section) => observer.observe(section))

    return () => observer.disconnect()
  }, [])

  return (
    <div className="portfolio">

      {/* Mobile menu button */}
      <button
        className="menu-toggle"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle navigation menu"
        aria-expanded={menuOpen}
      >
        {menuOpen ? '✕' : '☰'}
      </button>

      {/* Sidebar overlay */}
      {menuOpen && (
        <div className="sidebar-overlay" onClick={closeMenu}></div>
      )}

      {/* Sidebar */}
      <aside className={`sidebar ${menuOpen ? 'sidebar-open' : ''}`}>
        <a href="#home" className="sidebar-brand" onClick={closeMenu}>
          Y<span>R</span>.
        </a>

        <div className="sidebar-profile">
          <div className="sidebar-avatar">
            <img src="/profile.jpg.png" alt="Yohanis Rabuma" />
          </div>
          <h3>Yohanis Rabuma</h3>
          <p>IT Support Specialist</p>
          <span className="availability">
            <span className="status-dot"></span>
            Available for opportunities
          </span>
        </div>

        <p className="sidebar-label">MENU</p>

        <nav className="sidebar-nav">
          {navItems.map((item) => (
            <a
              href={item.link}
              className={`sidebar-link ${
                activeSection === item.link.substring(1) ? 'active' : ''
              }`}
              key={item.name}
              aria-current={
                activeSection === item.link.substring(1)
                  ? 'location'
                  : undefined
              }
              onClick={closeMenu}
            >
              <span className="nav-icon">{item.icon}</span>
              <span>{item.name}</span>
              <span className="nav-arrow">›</span>
            </a>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <p>Let's build something great.</p>

          <a href="#contact" className="sidebar-contact" onClick={closeMenu}>
            Let's Talk <span>↗</span>
          </a>

          <div className="sidebar-socials">
            <a
              href="https://github.com/Yohanis-Rabuma"
              target="_blank"
              rel="noreferrer"
            >
              GitHub ↗
            </a>
            <a
              href="https://t.me/JOBRAVE1"
              target="_blank"
              rel="noreferrer"
            >
              Telegram ↗
            </a>
          </div>
        </div>
      </aside>

      {/* Main content */}
      <main className="main-content">

        {/* Home */}
        <section className="hero-section" id="home">
          <div className="hero-content">
            <p className="eyebrow">HELLO, I'M</p>

            <h1>Yohanis <span>Rabuma</span></h1>

            <h2>IT Support Specialist | Aspiring Frontend Developer</h2>

            <p className="hero-description">
              I build digital experiences, solve technical problems,
              and turn ideas into useful solutions through technology.
            </p>

            <div className="hero-actions">
              <a href="#projects" className="primary-btn">
                View My Work
              </a>
              <a href="#contact" className="secondary-btn">
                Contact Me
              </a>
            </div>

            <div className="hero-location">📍 Ethiopia</div>
          </div>

          <div className="hero-visual">
            <div className="profile-circle">
              <img
                src="/profile.jpg.png"
                alt="Yohanis Rabuma"
                className="profile-photo"
              />
            </div>
            <div className="floating-card">
              💻 Frontend Development
            </div>
            <div className="floating-card second-card">
              🚀 Always Learning
            </div>
          </div>
        </section>

        {/* About */}
        <section className="section" id="about">
          <p className="section-label">GET TO KNOW ME</p>
          <h2>About <span>Me</span></h2>

          <p className="section-description">
            I am an Information Technology graduate from Arsi University
            with a passion for software development and technology.
            I currently work as an IT System Supporter at Perago
            Information System, supporting the Oromia e-GP system.
            I enjoy learning new technologies, solving problems,
            and building practical digital solutions.
          </p>
        </section>

        {/* Skills */}
        <section className="section dark-section" id="skills">
          <p className="section-label">WHAT I WORK WITH</p>
          <h2>My <span>Skills</span></h2>

          <div className="skills-grid">
            {[
              'HTML',
              'CSS',
              'JavaScript',
              'React',
              'Git & GitHub',
              'Frontend Development',
              'IT Support',
              'Problem Solving',
            ].map((skill) => (
              <div className="skill-card" key={skill}>
                {skill}
              </div>
            ))}
          </div>
        </section>

        {/* Projects */}
        <section className="section" id="projects">
          <p className="section-label">MY RECENT WORK</p>
          <h2>Featured <span>Projects</span></h2>

          {/* Project 1 */}
          <div className="project-card">
            <div className="project-number">01</div>

            <div className="project-content">
              <h3>Student Management System</h3>

              <p>
                A React-based student management application featuring
                student records, search, sorting, pagination,
                authentication and a responsive interface.
              </p>

              <div className="project-tags">
                <span>React</span>
                <span>JavaScript</span>
                <span>CSS</span>
              </div>

              {/* Project screenshots in requested order */}
              <div className="project-gallery">

                <div className="project-screenshot">
                  <h4>01. Login Page</h4>
                  <img
                    src="/login-page.png"
                    alt="Student Management System Login Page"
                    className="project-image"
                  />
                </div>

                <div className="project-screenshot">
                  <h4>02. Dashboard Page</h4>
                  <img
                    src="/dashboard-page.png"
                    alt="Student Management System Dashboard Page"
                    className="project-image"
                  />
                </div>

                <div className="project-screenshot">
                  <h4>03. Students Page</h4>
                  <img
                    src="/dashboard.png"
                    alt="Student Management System Students Page"
                    className="project-image"
                  />
                </div>

              </div>

              <div className="project-actions">
                <a
                  href="https://yohannis-rabuma-ai.vercel.app/"
                  target="_blank"
                  rel="noreferrer"
                  className="primary-btn"
                >
                  Live Demo ↗
                </a>

                <a
                  href="https://github.com/Yohanis-Rabuma"
                  target="_blank"
                  rel="noreferrer"
                  className="secondary-btn"
                >
                  View GitHub ↗
                </a>
              </div>
            </div>
          </div>

          {/* Project 2 */}
          <div className="project-card">
            <div className="project-number">02</div>

            <div>
              <p className="section-label">ACADEMIC PROJECT</p>

              <h3>Final Year Project Management System</h3>

              <p>
                A web-based system developed for Arsi University
                to digitize student research project management.
                My contribution focused on frontend development.
              </p>

              <div className="project-tags">
                <span>HTML</span>
                <span>CSS</span>
                <span>JavaScript</span>
                <span>React</span>
              </div>
            </div>
          </div>
        </section>

        {/* Experience */}
        <section className="section dark-section" id="experience">
          <p className="section-label">MY PROFESSIONAL JOURNEY</p>
          <h2>Work <span>Experience</span></h2>

          <div className="experience-card">
            <p className="section-label">CURRENT ROLE</p>
            <h3>IT System Supporter</h3>
            <h4>Perago Information System</h4>

            <p>
              Supporting the Oromia e-GP system, helping users
              resolve technical issues, and preparing weekly
              system activity reports.
            </p>
          </div>

          <div className="experience-card">
            <p className="section-label">EDUCATION</p>
            <h3>BSc in Information Technology</h3>
            <h4>Arsi University · 2025</h4>

            <p>
              Focused on information technology, software development
              and practical problem solving.
            </p>
          </div>
        </section>

        {/* Contact */}
        <section className="section contact-section" id="contact">
          <p className="section-label">LET'S CONNECT</p>
          <h2>Have a project in <span>mind?</span></h2>

          <p className="section-description">
            I am open to professional connections, learning opportunities
            and collaboration.
          </p>

          <div className="contact-details">
            <p>
              <strong>Email:</strong>{' '}
              <a href="mailto:Jonirebuma@gmail.com">
                Jonirebuma@gmail.com
              </a>
            </p>

            <p>
              <strong>Phone 1:</strong>{' '}
              <a href="tel:+251930759111">0930759111</a>
            </p>

            <p>
              <strong>Phone 2:</strong>{' '}
              <a href="tel:+251925257558">0925257558</a>
            </p>

            <p>
              <strong>Telegram:</strong>{' '}
              <a
                href="https://t.me/JOBRAVE1"
                target="_blank"
                rel="noreferrer"
              >
                @JOBRAVE1
              </a>
            </p>
          </div>

          <div className="social-links">
            <a
              href="https://github.com/Yohanis-Rabuma"
              target="_blank"
              rel="noreferrer"
            >
              GitHub ↗
            </a>
          </div>
        </section>

        <footer>
          <p>© 2026 Yohanis Rabuma. Built with React.</p>
        </footer>

      </main>
    </div>
  )
}

export default App
