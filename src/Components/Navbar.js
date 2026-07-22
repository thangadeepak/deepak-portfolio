import React from 'react';

const Navbar = () => {
  return (
    <nav className="fixed top-0 w-full z-[100] backdrop-blur-xl bg-dark/30 border-b border-white/5 px-6 md:px-12 py-5 flex justify-between items-center transition-all">
      <div className="text-xl font-bold text-white tracking-tighter flex items-center gap-2">
        <div className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center text-dark font-black"></div>
       
      </div>
      <ul className="hidden md:flex gap-10 text-[13px] font-semibold uppercase tracking-[0.2em] text-slate-300">
        <li className="hover:text-accent cursor-pointer transition-colors"><a href="#home">Home</a></li>
        <li className="hover:text-accent cursor-pointer transition-colors"><a href="#about">About</a></li>
        <li className="hover:text-accent cursor-pointer transition-colors"><a href="#projects">Work</a></li>
        <li className="hover:text-accent cursor-pointer transition-colors"><a href="#tech">Skills</a></li>
        <li className="hover:text-accent cursor-pointer transition-colors"><a href="#contact">Contact</a></li>
      </ul>
      <button className="md:hidden text-accent">
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7"></path>
        </svg>
      </button>
    </nav>
  );
};

export default Navbar;
