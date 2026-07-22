import React, { useEffect, useRef } from 'react';
import '../style/Portfolio.css';

const Portfolio = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    
    let animationFrameId;
    
    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    
    window.addEventListener('resize', resize);
    resize();

    const particles = [];
    for (let i = 0; i < 60; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        radius: 1.2
      });
    }

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = 'rgba(255, 255, 255, 0.4)';
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
      ctx.lineWidth = 0.8;

      particles.forEach((p, i) => {
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();

        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dist = Math.hypot(p.x - p2.x, p.y - p2.y);
          if (dist < 150) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.stroke();
          }
        }
      });
      animationFrameId = requestAnimationFrame(draw);
    };

    draw();
    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div className="portfolio-wrapper">
      <section className="hero-section">
        {/* Background image & Overlay */}
        <div className="hero-bg"></div>
        <div className="hero-overlay"></div>
        <canvas ref={canvasRef} className="hero-canvas"></canvas>

        {/* Navigation */}
        <header className="main-header">
          <div className="logo">Janemon</div>
          <nav>
            <ul>
              <li>Home</li>
              <li>About</li>
              <li>Services</li>
              <li>Portfolio</li>
              <li>Resume</li>
              <li>Blog</li>
              <li>Contact</li>
            </ul>
            <div className="nav-indicator"></div>
          </nav>
        </header>

        {/* Hero Content */}
        <div className="hero-content">
          <span className="hero-subtitle">- I Am Jannatul Ferdousy</span>
          <h1 className="hero-title">DESIGNER</h1>
          
          <div className="hero-details">
            <div className="detail-item">
              <span className="label">Email:</span>
              <span className="value">info@example.com</span>
            </div>
            <div className="detail-item">
              <span className="label">Phone:</span>
              <span className="value">+456 789 321</span>
            </div>
            <div className="detail-item">
              <span className="label">Address:</span>
              <span className="value">New Winchester</span>
            </div>
            <div className="detail-item">
              <span className="label">Nationality:</span>
              <span className="value">USA</span>
            </div>
          </div>
        </div>
      </section>

      {/* Profile Section */}
      <section className="profile-section">
        <h2 className="profile-title">Profile</h2>
        <p className="profile-desc">Lorem ipsum dolor sit amet consectetur adipiscing elit</p>
      </section>
    </div>
  );
};

export default Portfolio;
