import React from 'react';

const Hero = () => {
  return (
    <section className="relative min-h-screen flex flex-col justify-center items-center overflow-hidden">
      <div className="mesh-gradient animate-mesh"></div>
      
      <div className="section-container text-center reveal">
        <h2 className="text-accent text-lg font-mono mb-4 tracking-[0.3em] uppercase">
          Frontend Developer
        </h2>
        <h1 className="text-7xl md:text-9xl font-bold mb-8 tracking-tighter text-white">
        Deepak<span className="text-accent">.</span>
        </h1>
    
        <div className="flex flex-col sm:flex-row gap-6 justify-center">
          <a href="#projects" className="btn-primary">
            Explore My Work
          </a>
          <a href="#contact" className="px-8 py-3 bg-white/5 backdrop-blur-md border border-white/10 text-white font-bold rounded-lg hover:bg-white/10 transition-all">
            Get In Touch
          </a>
        </div>
      </div>
      
      <div className="absolute bottom-10 animate-bounce text-accent/30 hidden md:block">
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 14l-7 7m0 0l-7-7m7 7V3"></path>
        </svg>
      </div>
    </section>
  );
};

export default Hero;
