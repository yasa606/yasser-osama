import { useEffect, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Box, Sphere, Html } from '@react-three/drei';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import * as THREE from 'three';

gsap.registerPlugin(ScrollTrigger);

const FloatingBook = ({ position, rotation, color, title, onClick }: {
  position: [number, number, number];
  rotation: [number, number, number];
  color: string;
  title: string;
  onClick: () => void;
}) => {
  const meshRef = useRef<THREE.Mesh>(null);
  const [hovered, setHovered] = useState(false);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += 0.005;
      meshRef.current.position.y += Math.sin(state.clock.elapsedTime + position[0]) * 0.005;
    }
  });

  return (
    <group position={position}>
      <Box
        ref={meshRef}
        args={[0.3, 0.4, 0.05]}
        rotation={rotation}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
        onClick={onClick}
        scale={hovered ? 1.1 : 1}
      >
        <meshStandardMaterial
          color={color}
          metalness={0.3}
          roughness={0.4}
          transparent
          opacity={hovered ? 0.9 : 0.8}
        />
      </Box>
      {hovered && (
        <Html position={[0, 0.3, 0]} center>
          <div className="book-tooltip">{title}</div>
        </Html>
      )}
    </group>
  );
};

const FloatingParticles = () => {
  const particlesRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (particlesRef.current) {
      particlesRef.current.rotation.y += 0.002;
      particlesRef.current.children.forEach((child, i) => {
        if (child instanceof THREE.Mesh) {
          child.position.y += Math.sin(state.clock.elapsedTime * 0.5 + i) * 0.01;
        }
      });
    }
  });

  return (
    <group ref={particlesRef}>
      {Array.from({ length: 20 }, (_, i) => (
        <Sphere
          key={i}
          position={[
            (Math.random() - 0.5) * 4,
            (Math.random() - 0.5) * 4,
            (Math.random() - 0.5) * 2
          ]}
          args={[0.02]}
        >
          <meshStandardMaterial
            color="#FFD700"
            transparent
            opacity={0.3}
          />
        </Sphere>
      ))}
    </group>
  );
};

const FloatingBooks = ({ onBookClick }: { onBookClick: (book: string) => void }) => {
  const groupRef = useRef<THREE.Group>(null);

  useEffect(() => {
    if (groupRef.current) {
      gsap.to(groupRef.current.rotation, {
        y: Math.PI * 2,
        duration: 20,
        repeat: -1,
        ease: "none"
      });
    }
  }, []);

  const books = [
    { position: [0, 0, 0] as [number, number, number], rotation: [0.1, 0.2, 0] as [number, number, number], color: "#FFD700", title: "Civil Engineering" },
    { position: [0.4, 0.2, 0.1] as [number, number, number], rotation: [0.2, -0.1, 0.1] as [number, number, number], color: "#36454F", title: "Mathematics" },
    { position: [-0.3, -0.1, -0.1] as [number, number, number], rotation: [-0.1, 0.3, 0.05] as [number, number, number], color: "#8B4513", title: "Physics" },
    { position: [0.2, -0.3, 0.2] as [number, number, number], rotation: [0.15, 0.1, -0.1] as [number, number, number], color: "#4169E1", title: "Programming" },
    { position: [-0.2, 0.4, 0.05] as [number, number, number], rotation: [0.05, -0.2, 0.08] as [number, number, number], color: "#228B22", title: "Project Management" },
  ];

  return (
    <group ref={groupRef}>
      {books.map((book, index) => (
        <FloatingBook
          key={index}
          position={book.position}
          rotation={book.rotation}
          color={book.color}
          title={book.title}
          onClick={() => onBookClick(book.title)}
        />
      ))}
      <FloatingParticles />
    </group>
  );
};

const Education = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const timelineRef = useRef<HTMLDivElement>(null);
  // Removed unused selectedBook and handleBookClick to fix lint errors
  // Added dummy handleBookClick to fix reference error

  const handleBookClick = () => {
    // No-op or add desired behavior here
  };

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Timeline animation - start with visible state and animate on scroll
      gsap.set(".timeline-item", { x: 0, opacity: 1 });
      gsap.from(".timeline-item", {
        x: -100,
        opacity: 0,
        duration: 1,
        stagger: 0.3,
        ease: "power3.out",
        scrollTrigger: {
          trigger: timelineRef.current,
          start: "top 80%",
          end: "bottom 20%",
          toggleActions: "play none none reverse"
        }
      });

      // Progress line animation
      gsap.fromTo(".timeline-line",
        { height: "0%" },
        {
          height: "100%",
          duration: 2,
          ease: "power2.out",
          scrollTrigger: {
            trigger: timelineRef.current,
            start: "top 70%",
            end: "bottom 30%",
            toggleActions: "play none none reverse"
          }
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="education" className="education-section">
      <div className="education-container">
        <motion.div
          className="education-header"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: true }}
        >
          <h2>Education Journey</h2>
          <p>Building a foundation in engineering excellence</p>
        </motion.div>

        <div className="education-content">
          <div className="education-3d">
            <Canvas camera={{ position: [0, 0, 3] }}>
              <ambientLight intensity={0.6} />
              <pointLight position={[10, 10, 10]} />
              <spotLight position={[-10, -10, 10]} angle={0.3} />
              <FloatingBooks onBookClick={handleBookClick} />
            </Canvas>
          </div>

          <div ref={timelineRef} className="timeline">
            <div className="timeline-line"></div>
            
            <motion.div 
              className="timeline-item"
              whileHover={{ scale: 1.02, x: 10 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <div className="timeline-marker"></div>
              <div className="timeline-content">
                <div className="timeline-date">2022 - Present</div>
                <h3>Bachelor of Science in Civil Engineering</h3>
                <h4>Adama Science and Technology University</h4>
                <p>3rd Year Student • Ethiopia</p>
                <div className="timeline-details">
                  <div className="detail-item">
                    <span className="icon">🎯</span>
                    <span>Focus on Infrastructure Development & Smart Engineering Solutions</span>
                  </div>
                  <div className="detail-item">
                    <span className="icon">📚</span>
                    <span>Relevant Coursework: Structural Analysis, Project Management, Engineering Mathematics</span>
                  </div>
                  <div className="detail-item">
                    <span className="icon">🏆</span>
                    <span>Academic Excellence in Technology Integration</span>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div 
              className="timeline-item"
              whileHover={{ scale: 1.02, x: 10 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <div className="timeline-marker secondary"></div>
              <div className="timeline-content">
                <div className="timeline-date">2020 - 2022</div>
                <h3>Self-Directed Tech Education</h3>
                <h4>Online Platforms & Bootcamps</h4>
                <p>Parallel Technology Learning Journey</p>
                <div className="timeline-details">
                  <div className="detail-item">
                    <span className="icon">💻</span>
                    <span>Completed courses in AI Fundamentals, Programming Fundamentals, and Android Developer Fundamentals</span>
                  </div>
                  <div className="detail-item">
                    <span className="icon">📄</span>
                    <span>
                      <a href="/ai fundamentals.pdf" download style={{color: '#FFD700', textDecoration: 'underline'}}>
                        AI Fundamentals Certificate
                      </a>
                    </span>
                  </div>
                  <div className="detail-item">
                    <span className="icon">📄</span>
                    <span>
                      <a href="/programming.pdf" download style={{color: '#FFD700', textDecoration: 'underline'}}>
                        Programming Fundamentals Certificate
                      </a>
                    </span>
                  </div>
                  <div className="detail-item">
                    <span className="icon">📄</span>
                    <span>
                      <a href="/android developer.pdf" download style={{color: '#FFD700', textDecoration: 'underline'}}>
                        Android Developer Fundamentals Certificate
                      </a>
                    </span>
                  </div>
                  <div className="detail-item">
                    <span className="icon">🚀</span>
                    <span>Built first entrepreneurial projects and trading platforms</span>
                  </div>
                  <div className="detail-item">
                    <span className="icon">🌟</span>
                    <span>Developed expertise in React, Node.js, Python, and Web3 technologies</span>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div 
              className="timeline-item future"
              whileHover={{ scale: 1.02, x: 10 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <div className="timeline-marker future"></div>
              <div className="timeline-content">
                <div className="timeline-date">2025 - Future</div>
                <h3>Graduate Studies & Specialization</h3>
                <h4>Advanced Engineering & Tech Entrepreneurship</h4>
                <p>Planned Advanced Education</p>
                <div className="timeline-details">
                  <div className="detail-item">
                    <span className="icon">🎓</span>
                    <span>Master's in Smart Infrastructure or Engineering Management</span>
                  </div>
                  <div className="detail-item">
                    <span className="icon">🏢</span>
                    <span>Focus on Tech-Engineering Integration and Startup Scaling</span>
                  </div>
                  <div className="detail-item">
                    <span className="icon">🌍</span>
                    <span>Global perspective on sustainable development and fintech innovation</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      <style>{`
        .education-section {
          background: linear-gradient(180deg, rgba(26, 26, 26, 0.95) 0%, rgba(0, 0, 0, 0.98) 100%);
          position: relative;
          overflow: hidden;
        }

        .education-section::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: radial-gradient(ellipse 80% 50% at 50% 20%, rgba(255, 215, 0, 0.08) 0%, transparent 50%);
        }

        .education-container {
          max-width: 1200px;
          margin: 0 auto;
          position: relative;
          z-index: 2;
        }

        .education-header {
          text-align: center;
          margin-bottom: var(--space-3xl);
        }

        .education-header h2 {
          margin-bottom: var(--space-sm);
        }

        .education-header p {
          font-size: 1.2rem;
          color: var(--color-text-secondary);
        }

        .education-content {
          display: grid;
          grid-template-columns: 1fr 2fr;
          gap: var(--space-3xl);
          align-items: start;
        }

        .education-3d {
          height: 400px;
          position: sticky;
          top: 100px;
        }

        .timeline {
          position: relative;
          padding-left: var(--space-xl);
        }

        .timeline-line {
          position: absolute;
          left: 20px;
          top: 0;
          width: 3px;
          height: 100%;
          background: var(--gradient-gold);
          border-radius: 2px;
        }

        .timeline-item {
          position: relative;
          margin-bottom: var(--space-3xl);
          padding: var(--space-lg);
          background: rgba(10, 10, 10, 0.8);
          border-radius: var(--radius-lg);
          border: 1px solid rgba(255, 215, 0, 0.2);
          backdrop-filter: blur(10px);
          transition: var(--transition-normal);
          color: var(--color-text-primary);
        }

        .timeline-item:hover {
          border-color: var(--color-primary);
          box-shadow: 0 8px 32px rgba(255, 215, 0, 0.2);
        }

        .timeline-item.future {
          border-color: rgba(255, 215, 0, 0.3);
          background: rgba(255, 215, 0, 0.05);
        }

        .timeline-marker {
          position: absolute;
          left: -52px;
          top: 30px;
          width: 24px;
          height: 24px;
          background: var(--gradient-gold);
          border-radius: 50%;
          border: 4px solid var(--color-background);
          z-index: 3;
        }

        .timeline-marker.secondary {
          background: var(--gradient-charcoal);
        }

        .timeline-marker.future {
          background: linear-gradient(135deg, #FFD700 0%, #FFFFFF 100%);
          animation: pulse 2s ease-in-out infinite;
        }

        @keyframes pulse {
          0%, 100% { transform: scale(1); opacity: 1; }
          50% { transform: scale(1.2); opacity: 0.8; }
        }

        .timeline-content {
          position: relative;
        }

        .timeline-date {
          color: var(--color-primary);
          font-weight: 600;
          font-size: 0.9rem;
          text-transform: uppercase;
          letter-spacing: 1px;
          margin-bottom: var(--space-xs);
        }

        .timeline-content h3 {
          color: var(--color-text-primary);
          margin-bottom: var(--space-xs);
          font-size: 1.3rem;
        }

        .timeline-content h4 {
          color: var(--color-primary);
          font-weight: 500;
          margin-bottom: var(--space-xs);
        }

        .timeline-content > p {
          color: var(--color-text-secondary);
          margin-bottom: var(--space-md);
          font-size: 1rem;
        }

        .timeline-details {
          display: flex;
          flex-direction: column;
          gap: var(--space-sm);
        }

        .detail-item {
          display: flex;
          align-items: flex-start;
          gap: var(--space-sm);
          font-size: 0.95rem;
          color: var(--color-text-secondary);
          line-height: 1.5;
        }

        .detail-item .icon {
          flex-shrink: 0;
          font-size: 1rem;
        }

        @media (max-width: 968px) {
          .education-content {
            grid-template-columns: 1fr;
            gap: var(--space-xl);
          }

          .education-3d {
            height: 300px;
            position: static;
          }
        }

        @media (max-width: 768px) {
          .timeline {
            padding-left: var(--space-lg);
          }

          .timeline-marker {
            left: -42px;
            width: 20px;
            height: 20px;
          }

          .timeline-item {
            padding: var(--space-md);
          }
        }
      `}</style>
    </section>
  );
};

export default Education;