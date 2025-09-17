import { useEffect, useRef } from 'react';
import { Canvas } from '@react-three/fiber';
import { Text3D, Center, OrbitControls } from '@react-three/drei';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import * as THREE from 'three';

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
      <Text3D
        ref={textRef}
        font="/fonts/helvetiker_regular.typeface.json"
        size={0.5}
        height={0.1}
        curveSegments={12}
        bevelEnabled
        bevelThickness={0.02}
        bevelSize={0.02}
        bevelOffset={0}
        bevelSegments={5}
      >
        YASSER OSAMA
        <meshStandardMaterial color="#FFD700" metalness={0.8} roughness={0.2} />
      </Text3D>
    </Center>
  );
};

const ContactIcon = ({ icon, text, link, delay }: {
  icon: string;
  text: string;
  link: string;
  delay: number;
}) => (
  <motion.a
    href={link}
    target="_blank"
    rel="noopener noreferrer"
    className="contact-icon"
    initial={{ opacity: 0, y: 50 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay, duration: 0.8, ease: "easeOut" }}
    whileHover={{ scale: 1.1, rotateZ: 5 }}
  >
    <span className="icon">{icon}</span>
    <span className="text">{text}</span>
  </motion.a>
);

const Hero = () => {
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".hero-tagline", {
        opacity: 0,
        y: 100,
        duration: 1.5,
        delay: 0.5,
        ease: "power3.out"
      });

      gsap.from(".hero-canvas", {
        opacity: 0,
        scale: 0.8,
        duration: 2,
        ease: "power3.out"
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={heroRef} id="hero" className="hero-section">
      <div className="hero-content">
        <div className="hero-3d">
          <Canvas className="hero-canvas" camera={{ position: [0, 0, 5] }}>
            <ambientLight intensity={0.5} />
            <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} />
            <pointLight position={[-10, -10, -10]} />
            <AnimatedText3D />
            <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={0.5} />
          </Canvas>
        </div>
        
        <motion.h2 
          className="hero-tagline"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
        >
          Innovating at the Intersection of Tech & Finance
        </motion.h2>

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