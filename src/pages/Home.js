import React from 'react';

function Home() {
  const spotlight = [
    'AI & ML Enthusiast',
    'NLP Explorer',
    'Full-Stack Builder'
  ];

  return (
    <div className="page-container">
      <section className="hero-card">
        <div className="hero-text">
          <p className="eyebrow">Creative Technologist</p>
          <h1>Hi, I&apos;m Sneha Suravajjula</h1>
          <p className="tagline">
            AI undergraduate passionate about Machine Learning, Deep Learning, NLP, and building
            impactful software products.
          </p>
          <div className="spotlight-row">
            {spotlight.map((item) => (
              <span key={item}>{item}</span>
            ))}
          </div>
          <div className="hero-buttons">
            <a href="mailto:snehasuravajjula123@gmail.com" className="btn-primary">Contact Me</a>
            <a href="https://github.com/Sneha-260805" target="_blank" rel="noreferrer" className="btn-secondary">GitHub</a>
            <a href="https://www.linkedin.com/in/sneha-suravajjula/" target="_blank" rel="noreferrer" className="btn-secondary">LinkedIn</a>
          </div>
        </div>
        <div className="hero-image">
          <div className="avatar-container">
            <img
              src="/profile-photo.png"
              alt="Sneha Suravajjula"
              className="profile-avatar"
            />
          </div>
        </div>
      </section>

      <section className="info-grid">
        <div className="info-card social-card">
          <h2>Connect with Me</h2>
          <div className="social-icons">
            <a href="https://github.com/Sneha-260805" target="_blank" rel="noreferrer" title="GitHub">
              <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg" alt="GitHub" />
            </a>
            <a href="https://www.linkedin.com/in/sneha-suravajjula/" target="_blank" rel="noreferrer" title="LinkedIn">
              <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linkedin/linkedin-original.svg" alt="LinkedIn" />
            </a>
            <a href="mailto:snehasuravajjula123@gmail.com" title="Email">
              <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/google/google-original.svg" alt="Email" />
            </a>
          </div>
        </div>
        <div className="info-card">
          <h2>About Me</h2>
          <p>
            I am a B.Tech student in Artificial Intelligence at Mahindra University with a strong interest in solving real-world problems using AI and software development. I enjoy working on full-stack projects, machine learning systems, and intelligent applications.
          </p>
        </div>

        <div className="info-card">
          <h2>Research Interests</h2>
          <ul>
            <li>Machine Learning</li>
            <li>Deep Learning</li>
            <li>Natural Language Processing</li>
            <li>Large Language Models</li>
            <li>Computer Vision</li>
          </ul>
        </div>

        <div className="info-card">
          <h2>Personal Details</h2>
          <p><strong>Name:</strong> Sneha Suravajjula</p>
          <p><strong>Personal Email:</strong> snehasuravajjula123@gmail.com</p>
          <p><strong>College:</strong> Mahindra University</p>
          <p><strong>CGPA:</strong> 8.72 / 10</p>
        </div>

        <div className="info-card">
          <h2>Skills</h2>
          <div className="skills-list">
            <span>Python</span>
            <span>Java</span>
            <span>C</span>
            <span>SQL</span>
            <span>HTML</span>
            <span>CSS</span>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;