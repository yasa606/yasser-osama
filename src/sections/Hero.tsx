import { useRef, useEffect } from 'react';
import { Canvas } from '@react-three/fiber';
import { Center, OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import gsap from 'gsap';
import ErrorBoundary from '../components/ErrorBoundary';
import './Hero.css';

const AnimatedText3D = () => {
  const textRef = useRef<THREE.Mesh>(null);

  useEffect(() => {
    if (textRef.current) {
      gsap.to(textRef.current.rotation, {
        y: Math.PI * 2,
        duration: 20,
        repeat: -1,
        ease: "none"
      });
    }
  }, []);

  return (
    <Center>
      <mesh ref={textRef}>
        <boxGeometry args={[3, 0.8, 0.2]} />
        <meshStandardMaterial color="#FFD700" metalness={0.8} roughness={0.2} />
      </mesh>
      <mesh position={[0, -1, 0]}>
        <boxGeometry args={[2.5, 0.3, 0.1]} />
        <meshStandardMaterial color="#FDB931" metalness={0.6} roughness={0.3} />
      </mesh>
    </Center>
  );
};

const ContactIcon = ({ icon, text, link, delay }: {
  icon: string;
  text: string;
  link: string;
  delay: number;
}) => (
  <a
    href={link}
    target="_blank"
    rel="noopener noreferrer"
    className="contact-icon"
    style={{ '--delay': `${delay}s` } as React.CSSProperties}
  >
    <span className="icon">{icon}</span>
    <span className="text">{text}</span>
  </a>
);

const Hero = () => {
  const heroRef = useRef<HTMLElement>(null);

  return (
    <section ref={heroRef} id="hero" className="hero-section">
      <div className="hero-content">
        <h1 className="hero-title">
          Yasser Osama
        </h1>
        
        <h3 className="hero-subtitle">
          Civil Engineering Student & Tech Entrepreneur
        </h3>

        <div className="hero-3d">
          <ErrorBoundary>
            <Canvas className="hero-canvas" camera={{ position: [0, 0, 5] }}>
              <ambientLight intensity={0.5} />
              <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} />
              <pointLight position={[-10, -10, -10]} />
              <AnimatedText3D />
              <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={0.5} />
            </Canvas>
          </ErrorBoundary>
        </div>
        
        <h2 className="hero-tagline">
          Innovating at the Intersection of Tech & Finance
        </h2>

        <div className="contact-icons">
          <ContactIcon
            icon="📧"
            text="yassermuna01@gmail.com"
            link="mailto:yassermuna01@gmail.com"
            delay={1.5}
          />
          <ContactIcon
            icon="📱"
            text="+251 973 415854"
            link="tel:+251973415854"
            delay={1.7}
          />
          <ContactIcon
            icon="🌐"
            text="yasa606"
            link="https://github.com/yasa606"
            delay={1.9}
          />
          <ContactIcon
            icon="📸"
            text="@yasa_muna"
            link="https://instagram.com/yasa_muna"
            delay={2.1}
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;
