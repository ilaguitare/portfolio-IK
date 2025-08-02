import React, { useState, useEffect } from 'react';
import './HomePage.css';

const HomePage = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [currentProject, setCurrentProject] = useState(0);

  useEffect(() => {
    setIsVisible(true);
    const interval = setInterval(() => {
      setCurrentProject(prev => (prev + 1) % 3);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const featuredProjects = [
    {
      title: "Identité Visuelle Moderne",
      category: "Branding",
      color: "project-purple"
    },
    {
      title: "Campagne Social Media",
      category: "Digital",
      color: "project-blue"
    },
    {
      title: "Design Editorial",
      category: "Print",
      color: "project-green"
    }
  ];

  const stats = [
    { number: "50+", label: "Projets Créés" },
    { number: "25+", label: "Clients Satisfaits" },
    { number: "3", label: "Années d'Expérience" }
  ];

  return (
    <div className="homepage">
      {/* Hero Section */}
      <div className="hero-section">
        {/* Background Animation */}
        <div className="background-animation">
          <div className="blob blob-1"></div>
          <div className="blob blob-2"></div>
          <div className="blob blob-3"></div>
        </div>

        <div className={`hero-content ${isVisible ? 'visible' : ''}`}>
          <div className="sparkles-icon">
            ✨
          </div>
          
          <h1 className="hero-title">
            Créative
            <br />
            <span className="hero-subtitle">Designer</span>
          </h1>
          
          <p className="hero-description">
            Transformons vos idées en créations visuelles exceptionnelles
          </p>
          
          <div className="hero-buttons">
            <button className="btn-primary">
              Découvrir mon Portfolio
            </button>
            <button className="btn-secondary">
              Me Contacter
            </button>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="scroll-indicator">
          <div className="chevron-down">⌄</div>
        </div>
      </div>

      {/* Featured Projects Carousel */}
      <div className="projects-section">
        <div className="container">
          <h2 className="section-title">
            Projets en Vedette
          </h2>
          
          <div className="projects-carousel">
            {featuredProjects.map((project, index) => (
              <div
                key={index}
                className={`project-slide ${index === currentProject ? 'active' : ''} ${project.color}`}
              >
                <div className="project-overlay"></div>
                <div className="project-content">
                  <p className="project-category">{project.category}</p>
                  <h3 className="project-title">{project.title}</h3>
                </div>
                
                {/* Decorative elements */}
                <div className="decorative-circle circle-1"></div>
                <div className="decorative-circle circle-2"></div>
              </div>
            ))}
          </div>
          
          {/* Project Indicators */}
          <div className="project-indicators">
            {featuredProjects.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentProject(index)}
                className={`indicator ${index === currentProject ? 'active' : ''}`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="stats-section">
        <div className="container">
          <div className="stats-grid">
            {stats.map((stat, index) => (
              <div 
                key={index}
                className={`stat-item ${isVisible ? 'visible' : ''}`}
                style={{ animationDelay: `${index * 200}ms` }}
              >
                <div className="stat-icon">
                  {index === 0 && '🎨'}
                  {index === 1 && '👥'}
                  {index === 2 && '🏆'}
                </div>
                <div className="stat-number">{stat.number}</div>
                <div className="stat-label">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="cta-section">
        <div className="container">
          <h2 className="cta-title">
            Prêt à donner vie à votre projet ?
          </h2>
          <p className="cta-description">
            Collaborons pour créer quelque chose d'extraordinaire ensemble
          </p>
          <button className="btn-cta">
            Commencer un Projet
          </button>
        </div>
      </div>
    </div>
  );
};

export default HomePage;