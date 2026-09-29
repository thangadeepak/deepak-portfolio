import React from 'react';
import { content } from '../content';
import './Hero.css';

export default function Hero() {
  return <section className="hero-section" id="home">
    <div className="hero-content">
      <div className="hero-eyebrow"><i />{content.role}<i /></div>
      <h1>{content.name.toUpperCase()}</h1>
      <p>{content.taglineBefore}<strong>{content.taglineHighlightOne}</strong>{content.taglineMiddle}<strong>{content.taglineHighlightTwo}</strong></p>
      <div className="hero-actions">
        <a className="hero-button hero-button-primary" href="#projects">{content.heroActions.work}</a>
        <a className="hero-button" href="#contact">{content.heroActions.contact}</a>
      </div>
      <a href="#about" className="scroll-cue"><span />{content.heroActions.scroll}</a>
    </div>
  </section>;
}
