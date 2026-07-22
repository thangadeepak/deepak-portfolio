import React from 'react';
import './About.css';
import aboutAvatar from '../images/about_avatar.png';

const About = () => {
  return (
    <section id="about" className="about-section reveal">
      {/* Background Subtle Watermark */}
      <div className="about-bg-text">STORY</div>

      <div className="about-container">
        {/* Left Column: Widescreen Holographic Glass Terminal Frame */}
        <div className="about-image-wrapper-left reveal" style={{ transitionDelay: '0.1s' }}>
          {/* Holographic Ambient Back-glow */}
          <div className="avatar-ambient-glow"></div>

          {/* Interactive Floating HUD Badges */}
          <div className="hud-badge status-badge">
            <span className="hud-pulse-dot"></span>
            <span className="hud-txt">SYS: ONLINE</span>
          </div>

          <div className="hud-badge version-badge">
            <span className="hud-orange-dot"></span>
            <span className="hud-txt">CORE: v1.0.4</span>
          </div>

          <div className="hud-badge location-badge">
            <span className="hud-cyan-dot"></span>
            <span className="hud-txt">LOC: TN_IND</span>
          </div>

          <div className="hud-badge role-badge">
            <span className="hud-purple-dot"></span>
            <span className="hud-txt">DEV: FRONTEND</span>
          </div>

          {/* Glowing Glass Terminal Container */}
          <div className="about-image-left">
            {/* Cyber Corner Brackets */}
            <div className="card-bracket bracket-tl"></div>
            <div className="card-bracket bracket-tr"></div>
            <div className="card-bracket bracket-bl"></div>
            <div className="card-bracket bracket-br"></div>
            
            {/* Diagonal Sheen Reflection Light */}
            <div className="image-glass-sheen"></div>
            
            {/* Matrix Laser Scanning Sweep */}
            <div className="image-scanline"></div>
            
            {/* Widescreen 3D Avatar Image */}
            <img src={aboutAvatar} alt="Thangadeepak 3D Avatar" className="about-img" />
            
            {/* Interactive Scanning HUD Overlay */}
            <div className="image-hud-tag monospace">
              <span className="tag-scanning">SCANNING_PROFILE... OK</span>
            </div>
          </div>
        </div>

        {/* Right Column: Descriptions & Subsystems */}
        <div className="about-content-right">
          <div className="about-text-block reveal" style={{ transitionDelay: '0.25s' }}>
            <div className="telemetry-tag">
              <span className="telemetry-dot"></span>
              <span>SYSTEM_DIAGNOSTIC://IDENTITY_LOG</span>
            </div>
            
            <h2 className="about-title">Architecting Kinetic & High-Performance Web Infrastructures</h2>
            
            <div className="about-description">
              <p>
                I am a passionate <span className="highlight-text cyan-glow">Frontend Developer</span> dedicated to engineering 
                high-fidelity digital environments. I combine robust responsive code architectures with breathtaking 
                visual designs, creating digital interfaces that feel alive, responsive, and tactile.
              </p>
              <p style={{ marginTop: '16px' }}>
                My development ethos revolves around <span className="highlight-text magenta-glow">Mathematical Rigor</span> and 
                <span className="highlight-text violet-glow"> Aesthetic Refinement</span>. Every pixel, micro-animation, and 
                state hook is tuned to compile ultra-premium web environments.
              </p>
            </div>
          </div>

          {/* Luxury Capability Pillars 2x2 Grid */}
          <div className="capability-grid">
            <div className="capability-card reveal" style={{ transitionDelay: '0.35s' }}>
              <div className="cap-header">
                <span className="cap-index">[01]</span>
                <h4 className="cap-title">MODERN INTERACTION</h4>
              </div>
              <p className="cap-desc">Compiling dynamic React systems with clean state management, modular components, and optimal load performance.</p>
            </div>

            <div className="capability-card reveal" style={{ transitionDelay: '0.45s' }}>
              <div className="cap-header">
                <span className="cap-index">[02]</span>
                <h4 className="cap-title">KINETIC PHYSICS</h4>
              </div>
              <p className="cap-desc">Orchestrating hardware-accelerated animations, smooth scroll layers, and responsive CSS micro-motions.</p>
            </div>

            <div className="capability-card reveal" style={{ transitionDelay: '0.55s' }}>
              <div className="cap-header">
                <span className="cap-index">[03]</span>
                <h4 className="cap-title">INFRASTRUCTURE</h4>
              </div>
              <p className="cap-desc">Authoring highly structured, semantically clean, and standard-compliant HTML5/CSS3 templates for web scalability.</p>
            </div>

            <div className="capability-card reveal" style={{ transitionDelay: '0.65s' }}>
              <div className="cap-header">
                <span className="cap-index">[04]</span>
                <h4 className="cap-title">OPTIMIZATION</h4>
              </div>
              <p className="cap-desc">Devoted to achieving lightning-fast loading speeds, strict cross-device layouts, and absolute SEO compliance.</p>
            </div>
          </div>

          {/* IDE Console Styled Philosophy Board */}
          <div className="ide-ethos-card reveal" style={{ transitionDelay: '0.75s' }}>
            {/* IDE Header Controls */}
            <div className="ide-header">
              <div className="ide-dots">
                <span className="ide-dot dot-close"></span>
                <span className="ide-dot dot-minimize"></span>
                <span className="ide-dot dot-maximize"></span>
              </div>
              <span className="ide-title">dev_philosophy.css</span>
            </div>

            {/* IDE Editor Lines */}
            <div className="ide-body monospace">
              <div className="ide-line">
                <span className="line-num">1</span>
                <span className="code-comment">{"/* SYSTEM PROTOCOLS & CORE ETHOS */"}</span>
              </div>
              <div className="ide-line">
                <span className="line-num">2</span>
                <span className="code-selector">.developer-profile</span> <span className="code-punctuation">&#123;</span>
              </div>
              <div className="ide-line">
                <span className="line-num">3</span>
                <span className="code-indent"></span>
                <span className="code-property">systematic-elegance</span>: <span className="code-value">mandatory</span>;
              </div>
              <div className="ide-line">
                <span className="line-num">4</span>
                <span className="code-indent"></span>
                <span className="code-property">ux-micro-precision</span>: <span className="code-value">100%</span>;
              </div>
              <div className="ide-line">
                <span className="line-num">5</span>
                <span className="code-indent"></span>
                <span className="code-property">accessibility-protocol</span>: <span className="code-value">non-negotiable</span>;
              </div>
              <div className="ide-line">
                <span className="line-num">6</span>
                <span className="code-punctuation">&#125;</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
