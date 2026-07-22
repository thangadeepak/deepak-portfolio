import React, { useState } from 'react';
import './ModernHero.css';

const ModernHero = () => {
  const [showDetails, setShowDetails] = useState(false);

  return (
    <div id="home" className={`modern-hero-container ${showDetails ? 'details-active' : 'portrait-active'}`}>
      

      {/* Main Mockup View Container */}
      <div className="view-container portrait-view">
        <main className="hero-main-layout">
          
          <div className="hero-split-grid">
            
            {/* Left Content Area */}
            <div className="hero-text-left">
              <span className="welcome-tag">Hi, I'm 👋</span>
              
              <h1 className="hero-main-heading">
                Thangadeepak <br />
                <span className="heading-gradient">Developer.</span>
              </h1>
              
              <p className="hero-subtitle">
                I build intelligent, scalable and beautiful digital experiences with code.
              </p>
              
              <div className="hero-actions">
                <a href="#projects" className="action-btn-primary">
                  <span>View My Work</span>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="7" y1="17" x2="17" y2="7"/><polyline points="7 7 17 7 17 17"/></svg>
                </a>
                <a href="#contact" className="action-btn-secondary">
                  <span>Download CV</span>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
                </a>
              </div>
            </div>

            {/* Right Sphere Globe Area with Orbiting Logos */}
            <div className="hero-globe-right" onClick={() => setShowDetails(true)}>
              <div className="globe-wrapper">
                {/* Globe Glow Backdrop */}
                <div className="globe-ambient-glow"></div>
                
                {/* Spinning SVG Particle Globe */}
                <svg className="globe-svg" viewBox="0 0 100 100">
                  <defs>
                    <radialGradient id="globeGrad" cx="50%" cy="50%" r="50%">
                      <stop offset="0%" stopColor="var(--cyber-cyan)" stopOpacity="0.8" />
                      <stop offset="100%" stopColor="var(--ai-violet)" stopOpacity="0.1" />
                    </radialGradient>
                    
                    {/* Glowing Core Gradient */}
                    <radialGradient id="coreGlowGrad" cx="50%" cy="50%" r="50%">
                      <stop offset="0%" stopColor="#ffffff" stopOpacity="1" />
                      <stop offset="30%" stopColor="var(--cyber-cyan)" stopOpacity="0.8" />
                      <stop offset="70%" stopColor="var(--ai-violet)" stopOpacity="0.4" />
                      <stop offset="100%" stopColor="transparent" stopOpacity="0" />
                    </radialGradient>
                  </defs>
                  
                  {/* Rotating latitude/longitude circles & dots */}
                  <g className="globe-g rotate-x">
                    <circle cx="50" cy="50" r="42" fill="none" stroke="rgba(0, 240, 255, 0.15)" strokeWidth="0.3" />
                    <ellipse cx="50" cy="50" rx="42" ry="12" fill="none" stroke="rgba(138, 43, 226, 0.15)" strokeWidth="0.3" />
                    <ellipse cx="50" cy="50" rx="12" ry="42" fill="none" stroke="rgba(138, 43, 226, 0.15)" strokeWidth="0.3" />
                    
                    {/* Animated Flowing Data Streams (Tethered to X rings) */}
                    <ellipse cx="50" cy="50" rx="42" ry="12" fill="none" stroke="var(--cyber-cyan)" strokeWidth="0.8" className="globe-stream stream-fast" />
                  </g>
                  
                  <g className="globe-g rotate-y">
                    <ellipse cx="50" cy="50" rx="42" ry="24" fill="none" stroke="rgba(0, 240, 255, 0.2)" strokeWidth="0.3" />
                    <ellipse cx="50" cy="50" rx="24" ry="42" fill="none" stroke="rgba(138, 43, 226, 0.2)" strokeWidth="0.3" />
                    
                    {/* Animated Flowing Data Streams (Tethered to Y rings) */}
                    <ellipse cx="50" cy="50" rx="42" ry="24" fill="none" stroke="var(--cyber-pink)" strokeWidth="0.8" className="globe-stream stream-medium" />
                  </g>

                  <g className="globe-g rotate-z">
                    <circle cx="50" cy="50" r="30" fill="none" stroke="rgba(255, 0, 85, 0.1)" strokeWidth="0.3" />
                    <ellipse cx="50" cy="50" rx="30" ry="8" fill="none" stroke="rgba(0, 240, 255, 0.15)" strokeWidth="0.3" />
                    
                    {/* Animated Flowing Data Streams (Tethered to Z rings) */}
                    <ellipse cx="50" cy="50" rx="30" ry="8" fill="none" stroke="var(--cyber-cyan)" strokeWidth="0.8" className="globe-stream stream-slow" />
                  </g>

                  {/* Glowing Neural AI Core in the absolute center */}
                  <circle cx="50" cy="50" r="8" fill="url(#coreGlowGrad)" className="globe-neural-core" />

                  {/* Nodes & Particle dots */}
                  <circle cx="16" cy="40" r="1" fill="var(--cyber-cyan)" className="globe-dot shadow-cyan" />
                  <circle cx="84" cy="60" r="1" fill="var(--cyber-cyan)" className="globe-dot shadow-cyan" />
                  <circle cx="50" cy="8" r="1.2" fill="var(--cyber-pink)" className="globe-dot shadow-pink" />
                  <circle cx="50" cy="92" r="1.2" fill="var(--cyber-pink)" className="globe-dot shadow-pink" />
                  <circle cx="30" cy="20" r="0.8" fill="#fff" />
                  <circle cx="70" cy="80" r="0.8" fill="#fff" />
                  <circle cx="18" cy="68" r="1.5" fill="var(--cyber-cyan)" className="globe-dot" />
                  <circle cx="82" cy="32" r="1.5" fill="var(--cyber-pink)" className="globe-dot" />
                </svg>

                {/* --- Orbiting Tech Logos --- */}
                <div className="orbit-path path-react">
                  <div className="orbiting-logo logo-react" title="React.js">
                    <svg width="22" height="22" viewBox="-11.5 -10.23174 23 20.46348">
                      <circle cx="0" cy="0" r="2.05" fill="#00d8ff"/>
                      <g stroke="#00d8ff" strokeWidth="1" fill="none">
                        <ellipse rx="11" ry="4.2"/>
                        <ellipse rx="11" ry="4.2" transform="rotate(60)"/>
                        <ellipse rx="11" ry="4.2" transform="rotate(120)"/>
                      </g>
                    </svg>
                  </div>
                </div>

                <div className="orbit-path path-html">
                  <div className="orbiting-logo logo-html" title="HTML5">
                    <svg width="18" height="18" viewBox="0 0 512 512"><path d="M108.4 0h295.1l-26.7 452.1L256 512l-120.8-59.9L108.4 0z" fill="#f06529"/><path d="M256 470.5l98.3-48.7 22.6-382.4H256v431.1z" fill="#f06529"/><path d="M166.4 125.1l6.1 69.1h167l-6.2 69.1H256v69.1l84.4-23.9 11.2-125.1H256V125.1h-89.6z" fill="#ebebeb"/><path d="M256 125.1v69.1h81.2l-6.1 69.1H256v69.1l84.4-23.9 11.2-125.1H256z" fill="#fff"/></svg>
                  </div>
                </div>

                <div className="orbit-path path-css">
                  <div className="orbiting-logo logo-css" title="CSS3">
                    <svg width="18" height="18" viewBox="0 0 512 512"><path d="M108.4 0h295.1l-26.7 452.1L256 512l-120.8-59.9L108.4 0z" fill="#30a9dc"/><path d="M256 470.5l98.3-48.7 22.6-382.4H256v431.1z" fill="#33a9dc"/><path d="M166.4 125.1l6.1 69.1h167l-6.2 69.1H256v69.1l84.4-23.9 11.2-125.1H256V125.1h-89.6z" fill="#ebebeb"/><path d="M256 125.1v69.1h81.2l-6.1 69.1H256v69.1l84.4-23.9 11.2-125.1H256z" fill="#fff"/></svg>
                  </div>
                </div>

                <div className="orbit-path path-js">
                  <div className="orbiting-logo logo-js" title="JavaScript">
                    <svg width="18" height="18" viewBox="0 0 630 630"><rect width="630" height="630" fill="#f7df1e"/><path d="m423.2 492.19c12.69 20.72 29.2 35.95 58.4 35.95 24.53 0 40.2-12.26 40.2-29.2 0-20.3-16.1-27.49-43.1-39.3l-14.8-6.35c-42.72-18.2-71.1-41-71.1-89.2 0-44.4 33.83-78.2 86.7-78.2 37.64 0 64.7 13.1 84.2 47.4l-46.1 29.6c-10.15-18.2-21.1-25.37-38.1-25.37-17.34 0-28.33 9.3-28.33 21.1 0 16.5 10.15 21.6 34.26 31.7l14.8 6.35c52.87 22.4 81.23 42.7 81.23 92.2 0 49.9-41 82.5-98.1 82.5-59.8 0-87.96-25.4-106.6-58.4zm-215.8 0c12.69 20.72 29.2 35.95 58.4 35.95 24.53 0 40.2-12.26 40.2-29.2 0-20.3-16.1-27.49-43.1-39.3l-14.8-6.35c-42.72-18.2-71.1-41-71.1-89.2 0-44.4 33.83-78.2 86.7-78.2 37.64 0 64.7 13.1 84.2 47.4l-46.1 29.6c-10.15-18.2-21.1-25.37-38.1-25.37-17.34 0-28.33 9.3-28.33 21.1 0 16.5 10.15 21.6 34.26 31.7l14.8 6.35c52.87 22.4 81.23 42.7 81.23 92.2 0 49.9-41 82.5-98.1 82.5-59.8 0-87.96-25.4-106.6-58.4z" fill="#323330"/></svg>
                  </div>
                </div>
                
                {/* Click hint tag */}
                <div className="click-to-reveal-tag">Click to Reveal</div>
              </div>

              {/* Floating Mockup Widgets */}
              <div className="floating-widget widget-status">
                <span className="status-dot-pulse"></span>
                <span className="widget-txt">Available for new opportunities</span>
              </div>
            </div>

          </div>

          {/* Bottom Stats Dashboard Panel */}
          <div className="hero-stats-panel">
            <div className="stat-card">
              <div className="stat-icon-wrap cyan-glow-bg">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="18" height="18" x="3" y="4" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
              </div>
              <div className="stat-info">
                <h3 className="stat-val text-cyan">2+</h3>
                <p className="stat-lbl">Years Experience</p>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-icon-wrap violet-glow-bg">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z"/><path d="m9 12 2 2 4-4"/></svg>
              </div>
              <div className="stat-info">
                <h3 className="stat-val text-violet">20+</h3>
                <p className="stat-lbl">Projects Completed</p>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-icon-wrap pink-glow-bg">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4.5 16.5c-1.5 1.26-2.5 3.19-2.5 5.5s1 4.24 2.5 5.5"/><path d="M19.5 16.5c1.5 1.26 2.5 3.19 2.5 5.5s-1 4.24-2.5 5.5"/><path d="M12 2v20"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>
              </div>
              <div className="stat-info">
                <h3 className="stat-val text-pink">10+</h3>
                <p className="stat-lbl">Technologies</p>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-icon-wrap cyan-glow-bg">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
              </div>
              <div className="stat-info">
                <h3 className="stat-val text-cyan">5★</h3>
                <p className="stat-lbl">Client Reviews</p>
              </div>
            </div>
          </div>

        </main>
      </div>

      {/* Details Terminal View Container */}
      <div className="view-container details-view">
        <div className="details-content" key={showDetails ? 'active' : 'inactive'}>
          <div className="terminal-header">
            <div className="terminal-dots">
              <span className="dot dot-red"></span>
              <span className="dot dot-yellow"></span>
              <span className="dot dot-green"></span>
            </div>
            <span className="terminal-title">DEEPAK_DIAGNOSTICS.SH</span>
          </div>
          
          <div className="terminal-body">
            <h2 className="details-hi">&gt; BOOTING PROFILE_PAYLOAD...</h2>
            <h1 className="details-name">Thangadeepak</h1>
            <p className="details-role">&gt; CORE: FULL-STACK & KINETIC FRONTEND ENGINEER</p>
            <p className="details-desc">
              Specialized in crafting premium dark mode user interfaces, smooth scroll physics, custom visual micro-interactions, and AI startup visual setups. Building high-end mathematical layouts that perform flawlessly.
            </p>
            <div className="terminal-metrics">
              <div className="t-metric"><span className="t-lbl">VIBE:</span> <span className="t-val">APPLE + CYBERPUNK + AI</span></div>
              <div className="t-metric"><span className="t-lbl">ETHOS:</span> <span className="t-val">PIXEL-PERFECT DIGITAL INTERFACES</span></div>
            </div>
          </div>
          
          <button className="back-btn" onClick={() => setShowDetails(false)}>
            TERMINATE_SESSION
          </button>
        </div>
      </div>

    </div>
  );
};

export default ModernHero;
