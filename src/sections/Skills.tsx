import { useEffect, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Sphere, Text } from '@react-three/drei';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import * as THREE from 'three';

gsap.registerPlugin(ScrollTrigger);

interface SkillSphereProps {
  position: [number, number, number];
  skill: string;
  level: number;
  color: string;
  index: number;
}

const SkillSphere = ({ position, skill, level, color, index }: SkillSphereProps) => {
  const meshRef = useRef<THREE.Mesh>(null);
  const [hovered, setHovered] = useState(false);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += 0.01;
      meshRef.current.position.y += Math.sin(state.clock.elapsedTime + index) * 0.01;
    }
  });

  return (
    <group position={position}>
      <Sphere
        ref={meshRef}
        args={[level * 0.3 + 0.2]}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
        scale={hovered ? 1.2 : 1}
      >
        <meshStandardMaterial
          color={color}
          metalness={0.8}
          roughness={0.2}
          transparent
          opacity={hovered ? 0.9 : 0.7}
        />
      </Sphere>
      <Text
        position={[0, level * 0.3 + 0.6, 0]}
        fontSize={0.2}
        color={color}
        anchorX="center"
        anchorY="middle"
      >
        {skill}
      </Text>
    </group>
  );
};

const Skills3DScene = () => {
  const skills = [
    { skill: 'React', level: 0.9, color: '#61dafb', position: [0, 0, 0] as [number, number, number] },
    { skill: 'Node.js', level: 0.85, color: '#339933', position: [2, 1, -1] as [number, number, number] },
    { skill: 'Python', level: 0.8, color: '#3776ab', position: [-2, 0.5, 0] as [number, number, number] },
    { skill: 'JavaScript', level: 0.9, color: '#f7df1e', position: [1.5, -1, 1] as [number, number, number] },
    { skill: 'MongoDB', level: 0.75, color: '#47a248', position: [-1.5, 1.5, -0.5] as [number, number, number] },
    { skill: 'Blockchain', level: 0.7, color: '#FFD700', position: [0, -1.5, -1] as [number, number, number] },
    { skill: 'Vue.js', level: 0.75, color: '#4fc08d', position: [2.5, 0, 0.5] as [number, number, number] },
    { skill: 'AI/ML', level: 0.65, color: '#ff6b6b', position: [-2.5, -0.5, 1] as [number, number, number] },
  ];

  return (
    <>
      <ambientLight intensity={0.4} />
      <pointLight position={[10, 10, 10]} />
      <spotLight position={[-10, -10, 10]} angle={0.3} />
      {skills.map((skill, index) => (
        <SkillSphere
          key={skill.skill}
          position={skill.position}
          skill={skill.skill}
          level={skill.level}
          color={skill.color}
          index={index}
        />
      ))}
    </>
  );
};

const SkillBar = ({ skill, level, category, delay }: {
  skill: string;
  level: number;
  category: string;
  delay: number;
}) => {
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (barRef.current) {
      gsap.fromTo(barRef.current,
        { width: "0%" },
        {
          width: `${level}%`,
          duration: 1.5,
          ease: "power3.out",
          delay,
          scrollTrigger: {
            trigger: barRef.current,
            start: "top 90%",
            toggleActions: "play none none none"
          }
        }
      );
    }
  }, [level, delay]);

  return (
    <motion.div
      className="skill-bar-container"
      initial={{ opacity: 0, x: -50 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ delay, duration: 0.6 }}
      viewport={{ once: true }}
    >
      <div className="skill-info">
        <span className="skill-name">{skill}</span>
        <span className="skill-level">{level}%</span>
      </div>
      <div className="skill-bar-track">
        <div
          ref={barRef}
          className={`skill-bar-fill ${category}`}
          style={{ width: '0%' }}
        ></div>
      </div>
    </motion.div>
  );
};

const Skills = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeView, setActiveView] = useState<'3d' | 'bars'>('3d');

  const skillCategories = {
    frontend: [
      { skill: 'React', level: 90 },
      { skill: 'Vue.js', level: 75 },
      { skill: 'JavaScript', level: 90 },
      { skill: 'HTML/CSS', level: 85 },
    ],
    backend: [
      { skill: 'Node.js', level: 85 },
      { skill: 'Express', level: 80 },
      { skill: 'Python', level: 80 },
      { skill: 'MongoDB', level: 75 },
    ],
    blockchain: [
      { skill: 'Web3.js', level: 70 },
      { skill: 'TRC20 Wallets', level: 75 },
      { skill: 'Smart Contracts', level: 65 },
      { skill: 'Crypto APIs', level: 80 },
    ],
    other: [
      { skill: 'AI/ML', level: 65 },
      { skill: 'Git/GitHub', level: 85 },
      { skill: 'Telegram Bots', level: 80 },
      { skill: 'API Integration', level: 85 },
    ]
  };

  return (
    <section ref={sectionRef} id="skills" className="skills-section">
      <div className="skills-container">
        <motion.div
          className="skills-header"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2>Technical Skills</h2>
          <p>Technologies and tools I work with</p>
          
          <div className="view-toggle">
            <button
              className={`toggle-btn ${activeView === '3d' ? 'active' : ''}`}
              onClick={() => setActiveView('3d')}
            >
              3D View
            </button>
            <button
              className={`toggle-btn ${activeView === 'bars' ? 'active' : ''}`}
              onClick={() => setActiveView('bars')}
            >
              Progress View
            </button>
          </div>
        </motion.div>

        {activeView === '3d' ? (
          <motion.div
            className="skills-3d"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
          >
            <Canvas camera={{ position: [0, 0, 8], fov: 50 }}>
              <Skills3DScene />
            </Canvas>
            <p className="interaction-hint">🎯 Hover over the spheres to explore skills</p>
          </motion.div>
        ) : (
          <motion.div
            className="skills-bars"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            {Object.entries(skillCategories).map(([category, skills], categoryIndex) => (
              <div key={category} className="skill-category">
                <h3>{category.charAt(0).toUpperCase() + category.slice(1)} Development</h3>
                <div className="skills-grid">
                  {skills.map((skill, index) => (
                    <SkillBar
                      key={skill.skill}
                      skill={skill.skill}
                      level={skill.level}
                      category={category}
                      delay={categoryIndex * 0.1 + index * 0.1}
                    />
                  ))}
                </div>
              </div>
            ))}
          </motion.div>
        )}
      </div>

      <style jsx>{`
        .skills-section {
          background: linear-gradient(135deg, rgba(0, 0, 0, 0.98) 0%, rgba(20, 20, 20, 0.95) 100%);
          position: relative;
          overflow: hidden;
        }

        .skills-section::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: radial-gradient(ellipse 100% 50% at 50% 80%, rgba(255, 215, 0, 0.06) 0%, transparent 70%);
        }

        .skills-container {
          max-width: 1200px;
          margin: 0 auto;
          position: relative;
          z-index: 2;
        }

        .skills-header {
          text-align: center;
          margin-bottom: var(--space-3xl);
        }

        .skills-header h2 {
          margin-bottom: var(--space-sm);
        }

        .skills-header p {
          font-size: 1.2rem;
          color: var(--color-text-secondary);
          margin-bottom: var(--space-lg);
        }

        .view-toggle {
          display: flex;
          gap: var(--space-sm);
          justify-content: center;
          margin-bottom: var(--space-lg);
        }

        .toggle-btn {
          padding: var(--space-sm) var(--space-lg);
          background: rgba(255, 215, 0, 0.1);
          border: 1px solid rgba(255, 215, 0, 0.3);
          border-radius: var(--radius-md);
          color: var(--color-text-secondary);
          cursor: pointer;
          transition: var(--transition-normal);
          font-weight: 500;
        }

        .toggle-btn:hover {
          background: rgba(255, 215, 0, 0.2);
          color: var(--color-text-primary);
        }

        .toggle-btn.active {
          background: var(--gradient-gold);
          color: var(--color-background);
          border-color: var(--color-primary);
        }

        .skills-3d {
          height: 600px;
          position: relative;
        }

        .interaction-hint {
          text-align: center;
          margin-top: var(--space-md);
          color: var(--color-text-secondary);
          font-size: 0.9rem;
        }

        .skills-bars {
          display: grid;
          gap: var(--space-2xl);
        }

        .skill-category h3 {
          color: var(--color-primary);
          margin-bottom: var(--space-lg);
          font-size: 1.5rem;
          text-align: center;
        }

        .skills-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: var(--space-lg);
        }

        .skill-bar-container {
          background: rgba(10, 10, 10, 0.6);
          padding: var(--space-md);
          border-radius: var(--radius-md);
          border: 1px solid rgba(255, 215, 0, 0.1);
          backdrop-filter: blur(10px);
        }

        .skill-info {
          display: flex;
          justify-content: space-between;
          margin-bottom: var(--space-sm);
        }

        .skill-name {
          color: var(--color-text-primary);
          font-weight: 500;
        }

        .skill-level {
          color: var(--color-primary);
          font-weight: 600;
        }

        .skill-bar-track {
          height: 8px;
          background: rgba(255, 255, 255, 0.1);
          border-radius: 4px;
          overflow: hidden;
        }

        .skill-bar-fill {
          height: 100%;
          border-radius: 4px;
          position: relative;
          transition: var(--transition-normal);
        }

        .skill-bar-fill.frontend {
          background: linear-gradient(90deg, #61dafb 0%, #21d4fd 100%);
        }

        .skill-bar-fill.backend {
          background: linear-gradient(90deg, #339933 0%, #4fc08d 100%);
        }

        .skill-bar-fill.blockchain {
          background: var(--gradient-gold);
        }

        .skill-bar-fill.other {
          background: linear-gradient(90deg, #ff6b6b 0%, #ff8e8e 100%);
        }

        .skill-bar-fill::after {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.3) 50%, transparent 100%);
          animation: shimmer 2s ease-in-out infinite;
        }

        @keyframes shimmer {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }

        @media (max-width: 968px) {
          .skills-3d {
            height: 500px;
          }

          .skills-grid {
            grid-template-columns: 1fr;
            gap: var(--space-md);
          }
        }

        @media (max-width: 768px) {
          .view-toggle {
            flex-direction: column;
            align-items: center;
          }

          .toggle-btn {
            width: 200px;
          }

          .skills-3d {
            height: 400px;
          }
        }
      `}</style>
    </section>
  );
};

export default Skills;