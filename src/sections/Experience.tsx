import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Experience = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const timelineRef = useRef<HTMLDivElement>(null);

  const experiences = [
    {
      period: "2023 - Present",
      title: "Founder & Lead Developer",
      company: "TradeBridge Fintech",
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

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Timeline line animation
      gsap.fromTo(".experience-line",
        { height: "0%" },
        {
          height: "100%",
          duration: 2,
          ease: "power2.out",
          scrollTrigger: {
            trigger: timelineRef.current,
            start: "top 80%",
            end: "bottom 20%",
            toggleActions: "play none none reverse"
          }
        }
      );

      // Experience items animation
      gsap.from(".experience-item", {
        x: -100,
        opacity: 0,
        duration: 1,
        stagger: 0.3,
        ease: "power3.out",
        scrollTrigger: {
          trigger: timelineRef.current,
          start: "top 70%",
          end: "bottom 30%",
          toggleActions: "play none none reverse"
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="experience" className="experience-section">
      <div className="experience-container">
        <motion.div
          className="experience-header"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2>Professional Experience</h2>
          <p>Building innovative solutions across multiple domains</p>
        </motion.div>

        <div ref={timelineRef} className="experience-timeline">
          <div className="experience-line"></div>
          
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              className="experience-item"
              whileHover={{ x: 20, scale: 1.02 }}
              transition={{ type: "spring", stiffness: 300 }}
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
            </motion.div>
          ))}
        </div>
      </div>

      <style jsx>{`
        .experience-section {
          background: linear-gradient(135deg, rgba(10, 10, 10, 0.95) 0%, rgba(0, 0, 0, 0.98) 100%);
          position: relative;
          overflow: hidden;
        }

        .experience-section::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: radial-gradient(ellipse 70% 40% at 30% 70%, rgba(255, 215, 0, 0.05) 0%, transparent 60%);
        }

        .experience-container {
          max-width: 1000px;
          margin: 0 auto;
          position: relative;
          z-index: 2;
        }

        .experience-header {
          text-align: center;
          margin-bottom: var(--space-3xl);
        }

        .experience-header h2 {
          margin-bottom: var(--space-sm);
        }

        .experience-header p {
          font-size: 1.2rem;
          color: var(--color-text-secondary);
        }

        .experience-timeline {
          position: relative;
          padding-left: var(--space-2xl);
        }

        .experience-line {
          position: absolute;
          left: 30px;
          top: 0;
          width: 4px;
          height: 0;
          background: var(--gradient-gold);
          border-radius: 2px;
          z-index: 1;
        }

        .experience-item {
          position: relative;
          margin-bottom: var(--space-3xl);
          padding: var(--space-xl);
          background: linear-gradient(145deg, rgba(15, 15, 15, 0.8) 0%, rgba(25, 25, 25, 0.6) 100%);
          border-radius: var(--radius-lg);
          border: 1px solid rgba(255, 215, 0, 0.2);
          backdrop-filter: blur(15px);
          transition: var(--transition-normal);
        }

        .experience-item:hover {
          border-color: var(--color-primary);
          box-shadow: 0 15px 30px rgba(255, 215, 0, 0.2);
        }

        .experience-marker {
          position: absolute;
          left: -62px;
          top: 40px;
          z-index: 2;
        }

        .marker-dot {
          width: 20px;
          height: 20px;
          background: var(--gradient-gold);
          border-radius: 50%;
          border: 4px solid var(--color-background);
          position: relative;
          z-index: 3;
        }

        .marker-pulse {
          position: absolute;
          top: -8px;
          left: -8px;
          width: 36px;
          height: 36px;
          border: 2px solid rgba(255, 215, 0, 0.3);
          border-radius: 50%;
          animation: pulse 2s ease-in-out infinite;
        }

        @keyframes pulse {
          0% { transform: scale(0.8); opacity: 1; }
          100% { transform: scale(1.5); opacity: 0; }
        }

        .experience-header-info {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: var(--space-sm);
        }

        .experience-period {
          color: var(--color-primary);
          font-weight: 600;
          font-size: 0.9rem;
          text-transform: uppercase;
          letter-spacing: 1px;
        }

        .experience-type {
          background: rgba(255, 215, 0, 0.1);
          color: var(--color-primary);
          padding: var(--space-xs) var(--space-sm);
          border-radius: var(--radius-sm);
          font-size: 0.8rem;
          font-weight: 500;
          border: 1px solid rgba(255, 215, 0, 0.3);
        }

        .experience-title {
          color: var(--color-text-primary);
          font-size: 1.4rem;
          margin-bottom: var(--space-xs);
        }

        .experience-company {
          color: var(--color-primary);
          font-size: 1.1rem;
          font-weight: 500;
          margin-bottom: var(--space-xs);
        }

        .experience-location {
          color: var(--color-text-secondary);
          font-size: 0.9rem;
          margin-bottom: var(--space-md);
        }

        .experience-achievements {
          margin-bottom: var(--space-md);
        }

        .experience-achievements h5,
        .experience-tech h5 {
          color: var(--color-text-primary);
          font-size: 1rem;
          margin-bottom: var(--space-sm);
          font-weight: 600;
        }

        .experience-achievements ul {
          list-style: none;
          padding: 0;
        }

        .experience-achievements li {
          color: var(--color-text-secondary);
          font-size: 0.95rem;
          line-height: 1.6;
          margin-bottom: var(--space-xs);
          padding-left: var(--space-md);
          position: relative;
        }

        .experience-achievements li::before {
          content: '▸';
          position: absolute;
          left: 0;
          color: var(--color-primary);
          font-weight: bold;
        }

        .tech-tags {
          display: flex;
          flex-wrap: wrap;
          gap: var(--space-xs);
        }

        .tech-tag {
          background: rgba(54, 69, 79, 0.3);
          color: var(--color-text-secondary);
          padding: var(--space-xs) var(--space-sm);
          border-radius: var(--radius-sm);
          font-size: 0.8rem;
          border: 1px solid rgba(54, 69, 79, 0.5);
          transition: var(--transition-fast);
        }

        .tech-tag:hover {
          background: rgba(255, 215, 0, 0.1);
          color: var(--color-primary);
          border-color: rgba(255, 215, 0, 0.3);
        }

        @media (max-width: 768px) {
          .experience-timeline {
            padding-left: var(--space-lg);
          }

          .experience-marker {
            left: -52px;
          }

          .marker-dot {
            width: 16px;
            height: 16px;
          }

          .marker-pulse {
            top: -6px;
            left: -6px;
            width: 28px;
            height: 28px;
          }

          .experience-item {
            padding: var(--space-lg);
          }

          .experience-header-info {
            flex-direction: column;
            align-items: flex-start;
            gap: var(--space-xs);
          }
        }
      `}</style>
    </section>
  );
};

export default Experience;