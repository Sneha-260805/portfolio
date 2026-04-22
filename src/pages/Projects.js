import React from 'react';

const projectData = [
  {
    title: 'Gravity Switcher',
    tech: 'Python, Pygame',
    description:
      'A 2D platformer game where the player manipulates gravity to overcome obstacles. Built collaboratively with focus on game mechanics and interaction.',
    github: 'https://gitlab.com/triar1/guidear'
  },
  {
    title: 'Predictive Maintenance with NASA CMAPSS Dataset',
    tech: 'Python, scikit-learn',
    description:
      'A machine learning pipeline to predict Remaining Useful Life (RUL) using Random Forest, XGBoost, and Ridge models with degradation stage detection.',
    github: ''
  },
  {
    title: 'Unified Multilingual NLP System for Text Processing',
    tech: 'NLP, Python',
    description:
      'A unified framework for text normalization, punctuation restoration, and transliteration across multilingual datasets.',
    github: 'https://github.com/Sneha-260805/NPT'
  },
  {
    title: 'CodeNexus: AI-Powered Browser IDE',
    tech: 'React, Node.js, Express.js, MongoDB, Monaco Editor',
    description:
      'A cloud-based coding playground with an AI coding assistant UI, protected routes, and project storage support.',
    github: 'https://github.com/Yasaswini-Devi/CodeNexus'
  }
];

function Projects() {
  return (
    <div className="page-container">
      <h1 className="section-title">My Projects</h1>
      <div className="projects-grid">
        {projectData.map((project, index) => (
          <div className="project-card" key={index}>
            <span className="project-badge">Featured</span>
            <h2>{project.title}</h2>
            <p><strong>Tech Stack:</strong> {project.tech}</p>
            <p>{project.description}</p>
            {project.github ? (
              <a href={project.github} target="_blank" rel="noreferrer" className="project-link">
                View Repository
              </a>
            ) : (
              <span className="project-link project-link-disabled">Repo Coming Soon</span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default Projects;