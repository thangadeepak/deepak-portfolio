import React, { useEffect, useRef, useState } from 'react';
import './MouseFollower.css';

const MouseFollower = () => {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const glowRef = useRef(null);
  const [isHovering, setIsHovering] = useState(false);
  const [isClicked, setIsClicked] = useState(false);

  useEffect(() => {
    // Disable custom cursor on mobile touchscreens
    if (window.matchMedia('(pointer: coarse)').matches) {
      return;
    }

    const mouse = { x: -100, y: -100 }; // offscreen initially
    const ringPos = { x: -100, y: -100 };
    const glowPos = { x: -100, y: -100 };
    const lerpSpeed = 0.15; // trailing lag multiplier

    const handleMouseMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };

    const handleMouseDown = () => {
      setIsClicked(true);
    };

    const handleMouseUp = () => {
      setIsClicked(false);
    };

    const handleMouseOver = (e) => {
      const target = e.target;
      if (!target) return;

      if (
        target.tagName === 'A' ||
        target.tagName === 'BUTTON' ||
        target.closest('a') ||
        target.closest('button') ||
        target.closest('.project-card') ||
        target.closest('.skill-card') ||
        target.closest('.centered-avatar-container') ||
        target.classList.contains('hover-trigger')
      ) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);
    window.addEventListener('mouseover', handleMouseOver);

    let animationId;
    const animate = () => {
      // Smooth physical lag LERP calculation
      ringPos.x += (mouse.x - ringPos.x) * lerpSpeed;
      ringPos.y += (mouse.y - ringPos.y) * lerpSpeed;

      // Even smoother, slower trailing LERP for ambient glow spotlight (cinematic lag)
      glowPos.x += (mouse.x - glowPos.x) * 0.06;
      glowPos.y += (mouse.y - glowPos.y) * 0.06;

      // Translate both dot and ring centered at mouse pointer coordinate
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouse.x}px, ${mouse.y}px, 0) translate3d(-50%, -50%, 0)`;
      }

      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringPos.x}px, ${ringPos.y}px, 0) translate3d(-50%, -50%, 0)`;
      }

      if (glowRef.current) {
        glowRef.current.style.transform = `translate3d(${glowPos.x}px, ${glowPos.y}px, 0) translate3d(-50%, -50%, 0)`;
      }

      animationId = requestAnimationFrame(animate);
    };

    animationId = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      window.removeEventListener('mouseover', handleMouseOver);
      cancelAnimationFrame(animationId);
    };
  }, []);

  return (
    <>
      {/* Massive soft follow glow spotlight floating behind glass cards */}
      <div
        ref={glowRef}
        className={`mouse-ambient-glow ${isHovering ? 'cursor-hover' : ''}`}
      />
      <div
        ref={dotRef}
        className={`custom-cursor-dot ${isHovering ? 'cursor-hover' : ''} ${isClicked ? 'cursor-clicked' : ''}`}
      />
      <div
        ref={ringRef}
        className={`custom-cursor-ring ${isHovering ? 'cursor-hover' : ''} ${isClicked ? 'cursor-clicked' : ''}`}
      >
        <div className="cursor-hud-spinner"></div>
        <div className="cursor-hud-crosshairs"></div>
        <span className="cursor-hud-label">{isHovering ? 'SYS_LOCK://ACTIVE' : 'SYS_TRK://IDLE'}</span>
      </div>
    </>
  );
};

export default MouseFollower;
