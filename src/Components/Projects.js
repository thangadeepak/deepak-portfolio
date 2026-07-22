import React from 'react';
import './Projects.css';
import coffeeImg from '../images/coffee.png';
import watchImg from '../images/watch.png';
import freshHeatImg from '../images/freshheat.png';

const Projects = () => {
  const projectsList = [
    {
      title: 'Horologue Luxury Watch Page',
      category: 'Cinematic Front-End Architecture',
      description: 'A premium, highly interactive luxury watch landing page showcasing the elite Horologue brand with sleek gold-on-black aesthetics, premium animations, and 3D-inspired responsive UI.',
      link: 'https://watch-git-main-thangadeepaks-projects.vercel.app/',
      image: watchImg,
      tags: ['React', 'Cinematic UI', 'Gold Accent Styling', 'Premium Animation'],
      port: 'PORT.3000_SECURE',
      latency: '1ms',
      sys: 'UPLINK_ONLINE'
    },
    {
      title: 'FreshHeat Restaurant',
      category: 'Interactive Front-End Environment',
      description: 'A gorgeous, interactive restaurant landing page showcasing premium food items with high-end Framer Motion animations, GSAP integration, smooth scrolling, and custom transitions.',
      link: 'https://freshheat-1707.netlify.app',
      image: freshHeatImg,
      tags: ['React', 'Framer Motion', 'GSAP', 'Premium Animations', 'Dynamic Menus'],
      port: 'PORT.5000_HOT',
      latency: '3ms',
      sys: 'SYS_ONLINE'
    },
    {
      title: 'Botanical Brews Coffee Shop',
      category: 'Front-End React Architecture',
      description: 'A premium, responsive coffee shop website featuring modern grid layouts, smooth interactive menus, elegant typography, and a seamless user experience.',
      link: 'https://coffe-1707.netlify.app',
      image: coffeeImg,
      tags: ['React', 'Interactive UI', 'Responsive Design', 'Vibrant HSL CSS'],
      port: 'PORT.8080_LIVE',
      latency: '2ms',
      sys: 'DEPLOYED_STABLE'
    },
    {
      title: 'Foodzy E-commerce',
      category: 'Full-Stack React Environment',
      description: 'A high-performance React-based food delivery and e-commerce platform featuring glassmorphism UI and seamless cart interactions.',
      link: 'https://foodysite-1707.netlify.app',
      image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&q=80&w=1000',
      tags: ['React', 'Context API', 'CSS Modules'],
      port: 'PORT.443_SSL',
      latency: '6ms',
      sys: 'UPLINK_READY'
    }
  ];

  return (
    <section id="projects" className="projects-section reveal">
      <div className="projects-bg-text">WORKS</div>
      
      <header className="projects-header reveal" style={{ transitionDelay: '0.1s' }}>
        <div className="telemetry-tag" style={{ marginBottom: '25px' }}>
          <span className="telemetry-dot"></span>
          <span>SYS_UPLINK://ACTIVE_NODES</span>
        </div>
        <h2 className="projects-title">Featured Terminals</h2>
      </header>

      <div className="projects-grid">
        {projectsList.map((project, index) => (
          <div key={index} className="project-card reveal" style={{ transitionDelay: `${index * 0.15 + 0.2}s` }}>
            {/* Corner cybernetic accents */}
            <div className="card-bracket bracket-tl"></div>
            <div className="card-bracket bracket-tr"></div>
            <div className="card-bracket bracket-bl"></div>
            <div className="card-bracket bracket-br"></div>

            <div className="project-image-container">
              <img src={project.image} alt={project.title} className="project-img" />
              <div className="project-overlay">
                <a href={project.link} target="_blank" rel="noopener noreferrer" className="view-project-btn">
                  UPLINK_TO_NODE
                </a>
              </div>
            </div>
            
            <div className="project-details">
              <div className="project-telemetry-header">
                <span className="project-category">{project.category}</span>
                <span className="project-port monospace">{project.port}</span>
              </div>
              
              <h3 className="project-name">{project.title}</h3>
              <p className="project-desc">{project.description}</p>
              
              {/* Telemetry rows */}
              <div className="project-telemetry-grid">
                <div className="p-tel-row">
                  <span className="p-lbl">LATENCY_RATE:</span>
                  <span className="p-val monospace text-cyan">{project.latency}</span>
                </div>
                <div className="p-tel-row">
                  <span className="p-lbl">SYS_STATUS:</span>
                  <span className="p-val monospace text-green">{project.sys}</span>
                </div>
              </div>

              <div className="project-tags">
                {project.tags.map((tag, tIdx) => (
                  <span key={tIdx} className="monospace">{tag}</span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
