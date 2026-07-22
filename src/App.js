import React, { useEffect } from 'react';
import './App.css';
import MouseFollower from './Components/MouseFollower';
import ModernHero from './Components/ModernHero';
import About from './Components/About';
import Skills from './Components/Skills';
import Projects from './Components/Projects';
import Contact from './Components/Contact';

import Lenis from 'lenis';

const App = () => {
  useEffect(() => {
    // Initialize Lenis for smooth scroll
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    const observerOptions = {
      threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
        } else {
          entry.target.classList.remove('active');
        }
      });
    }, observerOptions);

    const revealElements = document.querySelectorAll('.reveal');
    revealElements.forEach(el => observer.observe(el));

    // ==========================================
    // CINEMATIC MOTION & LERP SPRING-INERTIA PHYSICS
    // ==========================================

    // Dynamic state trackers
    let activeCard = null;
    const cardTarget = { rotX: 0, rotY: 0, scale: 1, sheenX: 50, sheenY: 50 };
    const cardCurrent = { rotX: 0, rotY: 0, scale: 1, sheenX: 50, sheenY: 50 };

    let activeBtn = null;
    const btnTarget = { x: 0, y: 0, scale: 1 };
    const btnCurrent = { x: 0, y: 0, scale: 1 };

    // Linear Interpolation helper
    const lerp = (start, end, speed) => start + (end - start) * speed;

    // Core Animation Frame Loop
    const animateInteractions = () => {
      // 1. Butter-smooth 3D Card Tilt Interpolation
      if (activeCard) {
        cardCurrent.rotX = lerp(cardCurrent.rotX, cardTarget.rotX, 0.08); // Higher dampening = smoother motion
        cardCurrent.rotY = lerp(cardCurrent.rotY, cardTarget.rotY, 0.08);
        cardCurrent.scale = lerp(cardCurrent.scale, cardTarget.scale, 0.08);
        cardCurrent.sheenX = lerp(cardCurrent.sheenX, cardTarget.sheenX, 0.08);
        cardCurrent.sheenY = lerp(cardCurrent.sheenY, cardTarget.sheenY, 0.08);

        activeCard.style.transform = `perspective(1000px) rotateX(${cardCurrent.rotX}deg) rotateY(${cardCurrent.rotY}deg) scale3d(${cardCurrent.scale}, ${cardCurrent.scale}, ${cardCurrent.scale})`;
        activeCard.style.setProperty('--sheen-x', `${cardCurrent.sheenX}%`);
        activeCard.style.setProperty('--sheen-y', `${cardCurrent.sheenY}%`);
      } else if (cardCurrent.rotX !== 0 || cardCurrent.rotY !== 0 || cardCurrent.scale !== 1) {
        // Smooth return spring logic on mouse leave
        cardCurrent.rotX = lerp(cardCurrent.rotX, 0, 0.08);
        cardCurrent.rotY = lerp(cardCurrent.rotY, 0, 0.08);
        cardCurrent.scale = lerp(cardCurrent.scale, 1, 0.08);
        cardCurrent.sheenX = lerp(cardCurrent.sheenX, 50, 0.1);
        cardCurrent.sheenY = lerp(cardCurrent.sheenY, 50, 0.1);

        // Snap threshold check to shut down transitions when idle
        if (Math.abs(cardCurrent.rotX) < 0.01) cardCurrent.rotX = 0;
        if (Math.abs(cardCurrent.rotY) < 0.01) cardCurrent.rotY = 0;
        if (Math.abs(cardCurrent.scale - 1) < 0.001) cardCurrent.scale = 1;

        // Apply resetting values to any active transform cards in standard DOM
        const activeTransforms = document.querySelectorAll('.project-card, .skill-card, .capability-card, .about-image-left');
        activeTransforms.forEach(el => {
          if (el.style.transform && el.style.transform !== 'none') {
            el.style.transform = `perspective(1000px) rotateX(${cardCurrent.rotX}deg) rotateY(${cardCurrent.rotY}deg) scale3d(${cardCurrent.scale}, ${cardCurrent.scale}, ${cardCurrent.scale})`;
            el.style.setProperty('--sheen-x', `${cardCurrent.sheenX}%`);
            el.style.setProperty('--sheen-y', `${cardCurrent.sheenY}%`);
          }
        });
      }

      // 2. Butter-smooth Magnetic CTA Button Attraction Interpolation
      if (activeBtn) {
        btnCurrent.x = lerp(btnCurrent.x, btnTarget.x, 0.12);
        btnCurrent.y = lerp(btnCurrent.y, btnTarget.y, 0.12);
        btnCurrent.scale = lerp(btnCurrent.scale, btnTarget.scale, 0.12);

        activeBtn.style.transform = `translate3d(${btnCurrent.x}px, ${btnCurrent.y}px, 0) scale(${btnCurrent.scale})`;
      } else if (btnCurrent.x !== 0 || btnCurrent.y !== 0 || btnCurrent.scale !== 1) {
        // Return bounce-back logic on mouse leave
        btnCurrent.x = lerp(btnCurrent.x, 0, 0.1);
        btnCurrent.y = lerp(btnCurrent.y, 0, 0.1);
        btnCurrent.scale = lerp(btnCurrent.scale, 1, 0.1);

        if (Math.abs(btnCurrent.x) < 0.01) btnCurrent.x = 0;
        if (Math.abs(btnCurrent.y) < 0.01) btnCurrent.y = 0;
        if (Math.abs(btnCurrent.scale - 1) < 0.001) btnCurrent.scale = 1;

        const activeButtons = document.querySelectorAll('.action-btn-primary, .action-btn-secondary, .nav-cta-btn, .back-btn');
        activeButtons.forEach(el => {
          if (el.style.transform && el.style.transform !== 'none') {
            el.style.transform = `translate3d(${btnCurrent.x}px, ${btnCurrent.y}px, 0) scale(${btnCurrent.scale})`;
          }
        });
      }

      animFrameId = requestAnimationFrame(animateInteractions);
    };

    // Register active mouse movement target indicators
    const handleMouseMove3D = (e) => {
      const card = e.target.closest('.project-card, .skill-card, .capability-card, .about-image-left');
      if (!card) return;

      activeCard = card;
      card.style.transition = 'none'; // Disable standard CSS transitions during manual movement for instant frame response

      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const width = rect.width;
      const height = rect.height;

      // Centered coordinate calculation
      const xc = x / width - 0.5;
      const yc = y / height - 0.5;

      const maxRotation = 10;
      cardTarget.rotY = xc * maxRotation * 2;
      cardTarget.rotX = -yc * maxRotation * 2;
      cardTarget.scale = 1.025;
      cardTarget.sheenX = (x / width) * 100;
      cardTarget.sheenY = (y / height) * 100;
    };

    const handleMouseLeave3D = (e) => {
      const card = e.target.closest('.project-card, .skill-card, .capability-card, .about-image-left');
      if (!card) return;
      activeCard = null; // Clear active card reference, allowing the LERP loops to execute spring back
    };

    const handleMagneticMove = (e) => {
      const btn = e.target.closest('.action-btn-primary, .action-btn-secondary, .nav-cta-btn, .back-btn');
      if (!btn) return;

      activeBtn = btn;
      btn.style.transition = 'none'; // Disable CSS transitions

      const rect = btn.getBoundingClientRect();
      const x = e.clientX - (rect.left + rect.width / 2);
      const y = e.clientY - (rect.top + rect.height / 2);

      const maxPull = 8;
      btnTarget.x = (x / (rect.width / 2)) * maxPull;
      btnTarget.y = (y / (rect.height / 2)) * maxPull;
      btnTarget.scale = 1.025;
    };

    const handleMagneticLeave = (e) => {
      const btn = e.target.closest('.action-btn-primary, .action-btn-secondary, .nav-cta-btn, .back-btn');
      if (!btn) return;
      activeBtn = null; // Clear active button reference
    };

    // Attach listeners and start anim loops
    window.addEventListener('mousemove', handleMouseMove3D);
    document.addEventListener('mouseout', handleMouseLeave3D);
    
    window.addEventListener('mousemove', handleMagneticMove);
    document.addEventListener('mouseout', handleMagneticLeave);

    let animFrameId = requestAnimationFrame(animateInteractions);

    return () => {
      observer.disconnect();
      lenis.destroy();
      cancelAnimationFrame(animFrameId);

      window.removeEventListener('mousemove', handleMouseMove3D);
      document.removeEventListener('mouseout', handleMouseLeave3D);
      
      window.removeEventListener('mousemove', handleMagneticMove);
      document.removeEventListener('mouseout', handleMagneticLeave);
    };
  }, []);

  return (
    <div className="portfolio-app">
      {/* Mockup Background Glow Panels & corner wavy particle grids */}
      <div className="ambient-glow-container">
        {/* Glowing Wavy Dot Grid - Left (Purple) */}
        <svg className="bottom-wave-left" viewBox="0 0 200 100" preserveAspectRatio="none">
          <path d="M0,90 Q40,60 80,90 T160,90 T200,80 L200,100 L0,100 Z" fill="none" stroke="currentColor" strokeWidth="0.5" strokeDasharray="2 3" />
          <path d="M0,80 Q40,50 80,80 T160,80 T200,70 L200,100 L0,100 Z" fill="none" stroke="currentColor" strokeWidth="0.3" opacity="0.6" strokeDasharray="1 4" />
          <path d="M0,70 Q40,40 80,70 T160,70 T200,60 L200,100 L0,100 Z" fill="none" stroke="currentColor" strokeWidth="0.2" opacity="0.3" strokeDasharray="2 6" />
        </svg>

        {/* Glowing Wavy Dot Grid - Right (Cyan) */}
        <svg className="bottom-wave-right" viewBox="0 0 200 100" preserveAspectRatio="none">
          <path d="M0,80 Q40,90 80,70 T160,80 T200,90 L200,100 L0,100 Z" fill="none" stroke="currentColor" strokeWidth="0.5" strokeDasharray="2 3" />
          <path d="M0,70 Q40,80 80,60 T160,70 T200,80 L200,100 L0,100 Z" fill="none" stroke="currentColor" strokeWidth="0.3" opacity="0.6" strokeDasharray="1 4" />
          <path d="M0,60 Q40,70 80,50 T160,60 T200,70 L200,100 L0,100 Z" fill="none" stroke="currentColor" strokeWidth="0.2" opacity="0.3" strokeDasharray="2 6" />
        </svg>
      </div>

      {/* Floating Vertical Glass Sidebar */}
      <aside className="left-sidebar-nav">
        <a href="#home" className="sidebar-link active" aria-label="Home">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>
        </a>
        <a href="#about" className="sidebar-link" aria-label="About">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
        </a>
        <a href="#skills" className="sidebar-link" aria-label="Skills">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>
        </a>
        <a href="#projects" className="sidebar-link" aria-label="Projects">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="18" height="18" x="3" y="3" rx="2"/><path d="M3 9h18"/><path d="M9 21V9"/></svg>
        </a>
        <a href="#contact" className="sidebar-link" aria-label="Contact">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
        </a>

        {/* Mini telemetry divider */}
        <div className="sidebar-divider"></div>

        {/* Social shortcut triggers */}
        <div className="sidebar-socials">
          <a href="#" className="sidebar-social-link" aria-label="Github">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/></svg>
          </a>
          <a href="#" className="sidebar-social-link" aria-label="LinkedIn">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>
          </a>
        </div>
      </aside>

      <MouseFollower />
      <ModernHero />
      <About />
      <Skills />
      <Projects />
      <Contact />
    </div>
  );
};

export default App;
