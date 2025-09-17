import React from 'react';
import './Experience.css';

const Experience = () => {
  const experiences = [
    {
      period: "2023 - Present",
      title: "Founder & Lead Developer",
      company: "SpliTrust Fintech",
      type: "Entrepreneurship",
      location: "Ethiopia",
      achievements: [
        "Built automated trading platform with 95% uptime",
        "Developed sophisticated profit-loss algorithms",
        "Created investor-ready MVP with comprehensive dashboard",
        "Implemented real-time market analysis features"
      ],
      technologies: ["React", "Node.js", "MongoDB", "Trading APIs", "WebSocket"]
    },
    {
      period: "2022 - Present", 
      title: "Freelance Full-Stack Developer",
      company: "Various Clients",
      type: "Freelance",
      location: "Remote",
      achievements: [
        "Delivered 15+ successful web applications",
        "Built social media management bots for multiple clients",
        "Created Telegram bots with advanced automation features",
        "Maintained 100% client satisfaction rate"
      ],
      technologies: ["Vue.js", "Express.js", "Python", "Telegram API", "Netlify"]
    },
    {
      period: "2022 - 2024",
      title: "Blockchain Developer",
      company: "Crypto Gaming Projects",
      type: "Project-based",
      location: "Remote",
      achievements: [
        "Developed crypto-powered Ludo game with TRC20 integration",
        "Implemented automated wallet payout systems",
        "Built secure smart contract interactions",
        "Created fair-play gaming algorithms"
      ],
      technologies: ["Web3.js", "TRC20", "Smart Contracts", "Socket.io", "Vue.js"]
    },
    {
      period: "2021 - 2022",
      title: "Tech Entrepreneur",
      company: "AI Voice Assistant Project",
      type: "Startup",
      location: "Ethiopia",
      achievements: [
        "Conceptualized Amharic AI voice assistant",
        "Conducted market research and feasibility studies",
        "Built proof-of-concept NLP models",
        "Participated in SDG essay competitions"
      ],
      technologies: ["Python", "NLP", "TensorFlow", "Speech Recognition"]
    }
  ];

  return (
    <section id="experience" className="experience-section">
      <div className="experience-container">
        <div className="experience-header">
          <h2>Professional Experience</h2>
          <p>Building innovative solutions across multiple domains</p>
        </div>

        <div className="experience-timeline">
          <div className="experience-line"></div>
          
          {experiences.map((exp, index) => (
            <div
              key={index}
              className="experience-item"
            >
              <div className="experience-marker">
                <div className="marker-dot"></div>
                <div className="marker-pulse"></div>
              </div>
              
              <div className="experience-content">
                <div className="experience-header-info">
                  <div className="experience-period">{exp.period}</div>
                  <div className="experience-type">{exp.type}</div>
                </div>
                
                <h3 className="experience-title">{exp.title}</h3>
                <h4 className="experience-company">{exp.company}</h4>
                <p className="experience-location">📍 {exp.location}</p>
                
                <div className="experience-achievements">
                  <h5>Key Achievements:</h5>
                  <ul>
                    {exp.achievements.map((achievement, i) => (
                      <li key={i}>{achievement}</li>
                    ))}
                  </ul>
                </div>
                
                <div className="experience-tech">
                  <h5>Technologies Used:</h5>
                  <div className="tech-tags">
                    {exp.technologies.map((tech) => (
                      <span key={tech} className="tech-tag">{tech}</span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;