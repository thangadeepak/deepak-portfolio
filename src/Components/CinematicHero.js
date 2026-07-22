import React, { useEffect, useState } from 'react';
import './CinematicHero.css';

const CinematicHero = () => {
  const [particles, setParticles] = useState([]);

  useEffect(() => {
    // Generate random particles for ambient motion
    const newParticles = Array.from({ length: 15 }).map((_, i) => ({
      id: i,
      size: Math.random() * 4 + 2,
      left: Math.random() * 100 + '%',
      top: Math.random() * 100 + '%',
      delay: Math.random() * 5 + 's',
      duration: Math.random() * 15 + 10 + 's'
    }));
    setParticles(newParticles);
  }, []);

  return (
    <div className="luxury-hero" id="home">
      {/* Background Lighting */}
      <div className="spotlight"></div>
      <div className="ambient-glow"></div>
      <div className="bg-title-large">PREMIUM</div>

      {/* Floating Particles */}
      {particles.map(p => (
        <div 
          key={p.id}
          className="gold-particle"
          style={{
            width: p.size,
            height: p.size,
            left: p.left,
            top: p.top,
            animationDelay: p.delay,
            animationDuration: p.duration
          }}
        />
      ))}

      {/* Luxury Navbar */}
      <nav className="luxury-nav">
        <a href="#home">HOME</a>
        <a href="#about">ABOUT</a>
        <a href="#skills">SKILLS</a>
        <a href="#projects">PROJECTS</a>
        <a href="#contact">CONTACT</a>
      </nav>

      {/* Main Content */}
      <main className="hero-main">
        <span className="hero-tagline">DIGITAL ARCHITECT</span>
        <h1 className="hero-name">Thanga<br/>Deepak</h1>
        <p className="hero-role">FRONTEND DEVELOPER & DESIGNER</p>
        
        <button className="cta-btn">
          VIEW PORTFOLIO
        </button>
      </main>

      {/* Scroll Indicator Decor */}
      <div style={{ position: 'absolute', bottom: '40px', left: '50%', transform: 'translateX(-50%)', opacity: 0.3, letterSpacing: '5px', fontSize: '0.6rem' }}>
        SCROLL TO EXPLORE
      </div>
    </div>
  );
};

export default CinematicHero;
