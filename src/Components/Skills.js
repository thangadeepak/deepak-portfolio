import React from 'react';
import './Skills.css';

const Skills = () => {
  const skillsData = [
    { 
      name: 'React.js', 
      icon: (
        <div style={{ filter: 'drop-shadow(0 0 8px var(--cyber-cyan))' }}>
          <svg width="35" height="35" viewBox="-11.5 -10.23174 23 20.46348">
            <circle cx="0" cy="0" r="2.05" fill="var(--cyber-cyan)"/>
            <g stroke="var(--cyber-cyan)" strokeWidth="1.2" fill="none">
              <ellipse rx="11" ry="4.2"/>
              <ellipse rx="11" ry="4.2" transform="rotate(60)"/>
              <ellipse rx="11" ry="4.2" transform="rotate(120)"/>
            </g>
          </svg>
        </div>
      ), 
      level: 90, 
      type: 'Core Framework',
      status: 'SYSTEM_OPTIMAL',
      latency: '2ms'
    },
    { 
      name: 'JavaScript', 
      icon: <svg width="30" height="30" viewBox="0 0 630 630" fill="var(--cyber-cyan)"><rect width="630" height="630" fill="transparent" stroke="var(--cyber-cyan)" strokeWidth="40"/><path d="m423.2 492.19c12.69 20.72 29.2 35.95 58.4 35.95 24.53 0 40.2-12.26 40.2-29.2 0-20.3-16.1-27.49-43.1-39.3l-14.8-6.35c-42.72-18.2-71.1-41-71.1-89.2 0-44.4 33.83-78.2 86.7-78.2 37.64 0 64.7 13.1 84.2 47.4l-46.1 29.6c-10.15-18.2-21.1-25.37-38.1-25.37-17.34 0-28.33 9.3-28.33 21.1 0 16.5 10.15 21.6 34.26 31.7l14.8 6.35c52.87 22.4 81.23 42.7 81.23 92.2 0 49.9-41 82.5-98.1 82.5-59.8 0-87.96-25.4-106.6-58.4zm-215.8 0c12.69 20.72 29.2 35.95 58.4 35.95 24.53 0 40.2-12.26 40.2-29.2 0-20.3-16.1-27.49-43.1-39.3l-14.8-6.35c-42.72-18.2-71.1-41-71.1-89.2 0-44.4 33.83-78.2 86.7-78.2 37.64 0 64.7 13.1 84.2 47.4l-46.1 29.6c-10.15-18.2-21.1-25.37-38.1-25.37-17.34 0-28.33 9.3-28.33 21.1 0 16.5 10.15 21.6 34.26 31.7l14.8 6.35c52.87 22.4 81.23 42.7 81.23 92.2 0 49.9-41 82.5-98.1 82.5-59.8 0-87.96-25.4-106.6-58.4z" fill="var(--cyber-cyan)"/></svg>, 
      level: 85, 
      type: 'Core Runtime',
      status: 'CORE_STABLE',
      latency: '1ms'
    },
    { 
      name: 'HTML5', 
      icon: <svg width="32" height="32" viewBox="0 0 512 512"><path d="M108.4 0h295.1l-26.7 452.1L256 512l-120.8-59.9L108.4 0z" fill="transparent" stroke="var(--cyber-cyan)" strokeWidth="30"/><path d="M256 470.5l98.3-48.7 22.6-382.4H256v431.1z" fill="transparent" stroke="var(--cyber-cyan)" strokeWidth="20"/><path d="M166.4 125.1l6.1 69.1h167l-6.2 69.1H256v69.1l84.4-23.9 11.2-125.1H256V125.1h-89.6z" fill="var(--cyber-cyan)"/><path d="M256 125.1v69.1h81.2l-6.1 69.1H256v69.1l84.4-23.9 11.2-125.1H256z" fill="var(--cyber-cyan)"/></svg>, 
      level: 95, 
      type: 'Markup Structure',
      status: 'COMPILE_READY',
      latency: '0ms'
    },
    { 
      name: 'CSS3', 
      icon: <svg width="32" height="32" viewBox="0 0 512 512"><path d="M108.4 0h295.1l-26.7 452.1L256 512l-120.8-59.9L108.4 0z" fill="transparent" stroke="var(--cyber-cyan)" strokeWidth="30"/><path d="M256 470.5l98.3-48.7 22.6-382.4H256v431.1z" fill="transparent" stroke="var(--cyber-cyan)" strokeWidth="20"/><path d="M166.4 125.1l6.1 69.1h167l-6.2 69.1H256v69.1l84.4-23.9 11.2-125.1H256V125.1h-89.6z" fill="var(--cyber-cyan)"/><path d="M256 125.1v69.1h81.2l-6.1 69.1H256v69.1l84.4-23.9 11.2-125.1H256z" fill="var(--cyber-cyan)"/></svg>, 
      level: 95, 
      type: 'Kinetic Styling',
      status: 'GFX_ACCELERATED',
      latency: '3ms'
    },
    { 
      name: 'Git / GitHub', 
      icon: <svg width="32" height="32" viewBox="0 0 24 24" fill="var(--cyber-cyan)"><path d="M12 2C6.48 2 2 6.48 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.89 1.52 2.34 1.07 2.91.83.09-1.03.52-1.52.97-1.87-2.21-.25-4.54-1.1-4.54-4.91 0-1.08.39-1.96 1.03-2.65-.1-.25-.45-1.25.1-2.61 0 0 .83-.27 2.72 1.02.79-.22 1.63-.33 2.47-.33.84 0 1.68.11 2.47.33 1.89-1.29 2.72-1.02 2.72-1.02.55 1.36.2 2.36.1 2.61.64.69 1.03 1.57 1.03 2.65 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12c0-5.52-4.48-10-10-10z"/></svg>, 
      level: 80, 
      type: 'Distributed VCS',
      status: 'BRANCH_MERGED',
      latency: '5ms'
    },
  ];

  return (
    <section id="skills" className="skills-section reveal">
      <div className="skills-bg-text">TECH</div>
      
      <header className="skills-header reveal" style={{ transitionDelay: '0.1s' }}>
        <div className="telemetry-tag" style={{ marginBottom: '25px' }}>
          <span className="telemetry-dot"></span>
          <span>NEURAL_SYS://INTELLIGENCE_GRID</span>
        </div>
        <h2 className="skills-title">Core Subsystems</h2>
      </header>

      <div className="skills-grid">
        {skillsData.map((skill, index) => (
          <div key={index} className="skill-card reveal" style={{ transitionDelay: `${index * 0.1 + 0.2}s` }}>
            {/* Holographic Border Brackets */}
            <div className="card-bracket bracket-tl"></div>
            <div className="card-bracket bracket-tr"></div>
            <div className="card-bracket bracket-bl"></div>
            <div className="card-bracket bracket-br"></div>
            
            <div className="card-scanline"></div>

            <div className="skill-header">
              <div className="skill-icon-wrapper">
                {skill.icon}
              </div>
              <div className="skill-title-block">
                <span className="skill-type monospace">{skill.type}</span>
                <h3 className="skill-name">{skill.name}</h3>
              </div>
            </div>
            
            {/* High-fidelity Neural diagnostic info */}
            <div className="skill-hud-details">
              <div className="hud-row">
                <span className="hud-lbl">STATUS:</span>
                <span className="hud-val green-tag">{skill.status}</span>
              </div>
              <div className="hud-row">
                <span className="hud-lbl">I/O_SPEED:</span>
                <span className="hud-val monospace text-cyan">{skill.latency}</span>
              </div>
            </div>


          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
