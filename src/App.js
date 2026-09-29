import React, { useEffect, useState } from 'react';
import './App.css';
import './index.css';
import MouseFollower from './Components/MouseFollower';
import Hero from './Components/Hero';
import About from './Components/About';
import Projects from './Components/Projects';
import Skills from './Components/Skills';
import Contact from './Components/Contact';
import { content } from './content';

const sections = [
  ['home', content.sectionLabels[0]], ['about', content.sectionLabels[1]], ['projects', content.sectionLabels[2]],
  ['skills', content.sectionLabels[3]], ['services', content.sectionLabels[4]], ['contact', content.sectionLabels[5]],
];

function SiteChrome() {
  const [active, setActive] = useState('home');

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) setActive(entry.target.id);
      });
    }, { threshold: 0.55 });
    sections.forEach(([id]) => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });
    return () => observer.disconnect();
  }, []);

  return <>
    <a className="site-logo" href="#home" aria-label="Deepak, home">DP.</a>
    <div className="availability"><i />Available for work</div>
    <nav className="section-nav" aria-label="Page sections">
      {sections.map(([id, label]) => <a key={id} href={`#${id}`} className={active === id ? 'current' : ''} aria-label={label}>
        <span className="section-label">{label}</span><i />
      </a>)}
    </nav>
  </>;
}

export default function App() {
  useEffect(() => {
    document.documentElement.style.scrollBehavior = 'smooth';
    return () => { document.documentElement.style.scrollBehavior = ''; };
  }, []);

  return <div className="portfolio-app">
    <div className="ambient-background" aria-hidden="true" />
    <SiteChrome />
    <MouseFollower />
    <Hero />
    <About />
    <Projects />
    <Skills />
    <Contact />
  </div>;
}
