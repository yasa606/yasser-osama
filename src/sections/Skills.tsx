import { useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Sphere, Html } from '@react-three/drei';
import * as THREE from 'three';
import './Skills.css';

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
      <Html position={[0, 1, 0]} center>
        <div className="skill-label">
          <div className="skill-name">{skill}</div>
          <div className="skill-level">{Math.round(level * 100)}%</div>
        </div>
      </Html>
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

const SkillBar = ({ skill, level, category }: {
  skill: string;
  level: number;
  category: string;
}) => {
  return (
    <div className="skill-bar-container">
      <div className="skill-info">
        <span className="skill-name">{skill}</span>
        <span className="skill-level">{level}%</span>
      </div>
      <div className="skill-bar-track">
        <div
          className={`skill-bar-fill ${category}`}
          style={{ width: `${level}%` }}
        ></div>
      </div>
    </div>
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
        <div className="skills-header">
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
        </div>

        {activeView === '3d' ? (
          <div className="skills-3d">
            <Canvas camera={{ position: [0, 0, 8], fov: 50 }}>
              <Skills3DScene />
            </Canvas>
            <p className="interaction-hint">🎯 Hover over the spheres to explore skills</p>
          </div>
        ) : (
          <div className="skills-bars">
            {Object.entries(skillCategories).map(([category, skills]) => (
              <div key={category} className="skill-category">
                <h3>{category.charAt(0).toUpperCase() + category.slice(1)} Development</h3>
                <div className="skills-grid">
                  {skills.map((skill) => (
                    <SkillBar
                      key={skill.skill}
                      skill={skill.skill}
                      level={skill.level}
                      category={category}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default Skills;