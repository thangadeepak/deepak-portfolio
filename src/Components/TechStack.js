import React from 'react';

const TechStack = () => {
  const techs = [
    { name: "React", color: "#61DAFB" },
    { name: "JavaScript", color: "#F7DF1E" },
    { name: "HTML5", color: "#E34F26" },
    { name: "CSS3", color: "#1572B6" },
    { name: "Tailwind", color: "#06B6D4" },
    { name: "Bootstrap", color: "#7952B3" },
    { name: "Git", color: "#F05032" },
    { name: "Figma", color: "#F24E1E" },
    { name: "VS Code", color: "#007ACC" }
  ];

  return (
    <section id="tech" className="section-container reveal">
      <h2 className="section-title">Technical Expertise</h2>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
        {techs.map((tech) => (
          <div 
            key={tech.name} 
            className="p-8 glass-card text-center group cursor-default transition-all duration-300"
            style={{ '--hover-color': tech.color }}
          >
            <div 
              className="text-lg font-bold transition-all duration-300 group-hover:scale-110"
              style={{ color: 'white' }}
            >
              <div className="mb-2 opacity-30 group-hover:opacity-100 transition-opacity" style={{ color: tech.color }}>●</div>
              {tech.name}
            </div>
            <div 
              className="mt-4 h-1 w-0 bg-accent mx-auto transition-all duration-500 group-hover:w-full"
              style={{ backgroundColor: tech.color, boxShadow: `0 0 15px ${tech.color}` }}
            ></div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default TechStack;
