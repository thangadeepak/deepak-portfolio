import React, { useEffect, useRef } from 'react';
import './MouseFollower.css';

export default function MouseFollower() {
  const dot = useRef(null);
  const ring = useRef(null);

  useEffect(() => {
    if (window.matchMedia('(pointer: coarse)').matches) return undefined;
    const target = { x: -100, y: -100 };
    const position = { x: -100, y: -100 };
    const move = (event) => { target.x = event.clientX; target.y = event.clientY; };
    let frame;
    const animate = () => {
      position.x += (target.x - position.x) * 0.16;
      position.y += (target.y - position.y) * 0.16;
      if (dot.current) dot.current.style.transform = `translate3d(${target.x}px,${target.y}px,0) translate(-50%,-50%)`;
      if (ring.current) ring.current.style.transform = `translate3d(${position.x}px,${position.y}px,0) translate(-50%,-50%)`;
      frame = requestAnimationFrame(animate);
    };
    window.addEventListener('mousemove', move);
    frame = requestAnimationFrame(animate);
    return () => { window.removeEventListener('mousemove', move); cancelAnimationFrame(frame); };
  }, []);

  return <><span ref={dot} className="custom-cursor-dot" /><span ref={ring} className="custom-cursor-ring" /></>;
}
