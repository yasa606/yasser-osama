import { useRef } from 'react';
import { Canvas } from '@react-three/fiber';
import { Box } from '@react-three/drei';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Project3D = () => (
  <Box args={[1, 1.4, 0.1]} rotation={[0, 0.2, 0]}>
    <meshStandardMaterial color="#FFD700" metalness={0.8} roughness={0.2} />
  </Box>
);

interface Project {
  title: string;
  status: string;
  description: string;
  technologies: string[];
  features: string[];
  links?: {
    demo?: string;
    github?: string;
  };
}

const ProjectCard = ({ project, index }: { project: Project; index: number }) => (
  <motion.div
    className="project-card card"
    initial={{ opacity: 0, y: 100 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ delay: index * 0.2, duration: 0.8 }}
    whileHover={{ y: -10 }}
    viewport={{ once: true }}
  >
    <div className="project-3d">
      <Canvas camera={{ position: [0, 0, 3] }}>
        <ambientLight intensity={0.6} />
        <pointLight position={[10, 10, 10]} />
        <Project3D />
      </Canvas>
    </div>
    
    <div className="project-content">
      <div className="project-header">
        <h3>{project.title}</h3>
        <span className="project-status">{project.status}</span>
      </div>
      
      <p className="project-description">{project.description}</p>
      
      <div className="project-tech">
        {project.technologies.map((tech: string) => (
          <span key={tech} className="tech-tag">{tech}</span>
        ))}
      </div>
      
      <div className="project-features">
        {project.features.map((feature: string, i: number) => (
          <div key={i} className="feature-item">
            <span className="feature-icon">✓</span>
            <span>{feature}</span>
          </div>
        ))}
      </div>
      
      {project.links && (
        <div className="project-links">
          {project.links.demo && (
            <a href={project.links.demo} target="_blank" rel="noopener noreferrer" className="btn-primary">
              Live Demo
            </a>
          )}
          {project.links.github && (
            <a href={project.links.github} target="_blank" rel="noopener noreferrer" className="project-link">
              GitHub
            </a>
          )}
        </div>
      )}
    </div>
  </motion.div>
);

const Projects = () => {
  const sectionRef = useRef<HTMLElement>(null);

  const projects = [
    {
      title: "SplitRust ",
      status: "MVP Ready",
      description: "Advanced fintech platform featuring automated trading systems with sophisticated profit-loss logic and investor-ready dashboard design.",
      technologies: ["React", "Node.js", "MongoDB", "Trading APIs", "Chart.js"],
      features: [
        "Automated trading algorithms",
        "Real-time market analysis",
        "Risk management system",
        "Investor dashboard",
        "Portfolio optimization"
      ],
      links: {
        demo: "https://splitrust.netlify.app/",
        github: "https://github.com/yasa606/splitrust-demo"
      }
    },
    {
      title: "Crypto Ludo Web Game",
      status: "In Development",
      description: "Innovative crypto-powered gaming platform with automated TRC20 wallet integration and real-time payout systems.",
      technologies: ["Vue.js", "Web3.js", "TRC20", "Socket.io", "Express"],
      features: [
        "Real-time multiplayer gameplay",
        "Automated crypto payouts",
        "TRC20 wallet integration",
        "Fair play algorithms",
        "Cross-platform compatibility"
      ],
      links: {
        github: "https://github.com/yasa606"
      }
    },
    {
      title: "AI Voice Assistant (Amharic)",
      status: "Concept",
      description: "Cutting-edge AI voice assistant designed specifically for Amharic language processing with advanced NLP capabilities.",
      technologies: ["Python", "TensorFlow", "NLP", "Speech Recognition", "FastAPI"],
      features: [
        "Amharic speech recognition",
        "Natural language processing",
        "Context-aware responses",
        "Voice synthesis",
        "Cultural adaptation"
      ]
    },
    {
      title: "Smart Farming Solution",
      status: "Concept",
      description: "IoT-powered agricultural platform combining AI analytics with real-time monitoring for optimized crop management.",
      technologies: ["IoT", "AI/ML", "React", "Python", "Sensor Integration"],
      features: [
        "IoT sensor network",
        "AI-powered crop analysis",
        "Weather prediction",
        "Automated irrigation",
        "Yield optimization"
      ]
    }
  ];

  return (
    <section ref={sectionRef} id="projects" className="projects-section">
      <div className="projects-container">
        <motion.div
          className="projects-header"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2>Featured Projects</h2>
          <p>Innovative solutions at the intersection of technology and real-world impact</p>
        </motion.div>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <ProjectCard key={project.title} project={project} index={index} />
          ))}
        </div>
      </div>

      <style>{`
        .projects-section {
          background: linear-gradient(180deg, rgba(0, 0, 0, 0.98) 0%, rgba(15, 15, 15, 0.95) 100%);
          position: relative;
          overflow: hidden;
        }

        .projects-container {
          max-width: 1400px;
          margin: 0 auto;
          position: relative;
          z-index: 2;
        }

        .projects-header {
          text-align: center;
          margin-bottom: var(--space-3xl);
        }

        .projects-header h2 {
          margin-bottom: var(--space-sm);
        }

        .projects-header p {
          font-size: 1.2rem;
          color: var(--color-text-secondary);
        }

        .projects-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
          gap: var(--space-xl);
        }

        .project-card {
          display: flex;
          flex-direction: column;
          height: 100%;
          background: linear-gradient(145deg, rgba(10, 10, 10, 0.9) 0%, rgba(20, 20, 20, 0.8) 100%);
          border: 2px solid rgba(255, 215, 0, 0.2);
          transition: var(--transition-normal);
        }

        .project-card:hover {
          border-color: var(--color-primary);
          box-shadow: 0 20px 40px rgba(255, 215, 0, 0.2);
        }

        .project-3d {
          height: 200px;
          margin-bottom: var(--space-md);
        }

        .project-content {
          flex: 1;
          display: flex;
          flex-direction: column;
        }

        .project-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          margin-bottom: var(--space-md);
        }

        .project-header h3 {
          color: var(--color-text-primary);
          font-size: 1.4rem;
        }

        .project-status {
          background: var(--gradient-gold);
          color: var(--color-background);
          padding: var(--space-xs) var(--space-sm);
          border-radius: var(--radius-sm);
          font-size: 0.8rem;
          font-weight: 600;
          text-transform: uppercase;
        }

        .project-description {
          margin-bottom: var(--space-md);
          flex-grow: 1;
        }

        .project-tech {
          display: flex;
          flex-wrap: wrap;
          gap: var(--space-xs);
          margin-bottom: var(--space-md);
        }

        .tech-tag {
          background: rgba(255, 215, 0, 0.1);
          color: var(--color-primary);
          padding: var(--space-xs) var(--space-sm);
          border-radius: var(--radius-sm);
          font-size: 0.85rem;
          border: 1px solid rgba(255, 215, 0, 0.3);
        }

        .project-features {
          margin-bottom: var(--space-lg);
        }

        .feature-item {
          display: flex;
          align-items: center;
          gap: var(--space-sm);
          margin-bottom: var(--space-xs);
          font-size: 0.9rem;
          color: var(--color-text-secondary);
        }

        .feature-icon {
          color: var(--color-primary);
          font-weight: bold;
        }

        .project-links {
          display: flex;
          gap: var(--space-sm);
          margin-top: auto;
        }

        .project-link {
          padding: var(--space-sm) var(--space-md);
          border: 1px solid rgba(255, 215, 0, 0.3);
          border-radius: var(--radius-sm);
          color: var(--color-primary);
          transition: var(--transition-normal);
        }

        .project-link:hover {
          background: rgba(255, 215, 0, 0.1);
          border-color: var(--color-primary);
        }

        @media (max-width: 768px) {
          .projects-grid {
            grid-template-columns: 1fr;
            gap: var(--space-lg);
          }

          .project-header {
            flex-direction: column;
            gap: var(--space-sm);
            align-items: flex-start;
          }

          .project-links {
            flex-direction: column;
          }
        }
      `}</style>
    </section>
  );
};

export default Projects;