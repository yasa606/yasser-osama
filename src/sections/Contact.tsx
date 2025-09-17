import { useRef, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { Box, Sphere } from '@react-three/drei';
import { motion } from 'framer-motion';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import emailjs from '@emailjs/browser';
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const FloatingElements = () => {
  const groupRef = useRef<THREE.Group>(null);
  
  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += 0.005;
      groupRef.current.children.forEach((child, index) => {
        child.position.y += Math.sin(state.clock.elapsedTime + index) * 0.002;
      });
    }
  });

  return (
    <group ref={groupRef}>
      <Sphere position={[-2, 1, 0]} args={[0.3]}>
        <meshStandardMaterial color="#FFD700" transparent opacity={0.6} />
      </Sphere>
      <Box position={[2, -1, -1]} args={[0.4, 0.4, 0.4]} rotation={[0.5, 0.5, 0]}>
        <meshStandardMaterial color="#36454F" metalness={0.8} />
      </Box>
      <Sphere position={[0, -2, 1]} args={[0.2]}>
        <meshStandardMaterial color="#FDB931" />
      </Sphere>
    </group>
  );
};

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Send message to site owner
    emailjs.send(
      'service_dfyj4h8', // your EmailJS service ID
      'template_e4uwcec', // your EmailJS template ID for owner notification
      formData,
      'MiMNMbyvKXTKLL_JM' // your EmailJS user ID
    ).then(() => {
      toast.success('Thank you for reaching out! I will get back to you soon.');
      setFormData({ name: '', email: '', message: '' });
    }).catch((error) => {
      toast.error('Failed to send message. Please try again later.');
      console.error('Failed to send message to site owner:', error);
    });
  };

  const contactMethods = [
    {
      icon: '📧',
      title: 'Email',
      value: 'yassermuna01@gmail.com',
      link: 'mailto:yassermuna01@gmail.com',
      description: 'Send me an email anytime'
    },
    {
      icon: '📱',
      title: 'Phone',
      value: '+251 973 415854',
      link: 'tel:+251973415854',
      description: 'Call me for immediate response'
    },
    {
      icon: '🌐',
      title: 'GitHub',
      value: 'yasa606',
      link: 'https://github.com/yasa606',
      description: 'Check out my code repositories'
    },
    {
      icon: '📸',
      title: 'Instagram',
      value: '@yasa_muna',
      link: 'https://instagram.com/yasa_muna',
      description: 'Follow my journey and updates'
    }
  ];

  return (
    <section id="contact" className="contact-section">
      <div className="contact-container">
        <motion.div
          className="contact-header"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2>Let's Connect</h2>
          <p>Ready to collaborate on the next big innovation? Let's talk!</p>
        </motion.div>

        <div className="contact-content">
          <motion.div
            className="contact-form-section"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="contact-3d">
              <Canvas camera={{ position: [0, 0, 5] }}>
                <ambientLight intensity={0.4} />
                <pointLight position={[10, 10, 10]} />
                <spotLight position={[-10, 10, 5]} angle={0.3} />
                <FloatingElements />
              </Canvas>
            </div>

            <motion.form 
              className="contact-form"
              onSubmit={handleSubmit}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h3>Send me a message</h3>
              
              <div className="form-group">
                <label htmlFor="name">Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                  placeholder="Your full name"
                />
              </div>

              <div className="form-group">
                <label htmlFor="email">Email</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                  placeholder="your.email@example.com"
                />
              </div>

              <div className="form-group">
                <label htmlFor="message">Message</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  required
                  rows={5}
                  placeholder="Tell me about your project or just say hello..."
                />
              </div>

              <motion.button
                type="submit"
                className="btn-primary form-submit"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Send Message 
              </motion.button>
            </motion.form>
          </motion.div>

          <motion.div
            className="contact-methods"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h3>Other ways to reach me</h3>
            
            {contactMethods.map((method, index) => (
              <motion.a
                key={method.title}
                href={method.link}
                target={method.link.startsWith('http') ? '_blank' : '_self'}
                rel="noopener noreferrer"
                className="contact-method"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ x: 10, scale: 1.02 }}
                transition={{ 
                  delay: index * 0.1,
                  duration: 0.6,
                  type: "spring",
                  stiffness: 300
                }}
                viewport={{ once: true }}
              >
                <div className="method-icon">
                  <span>{method.icon}</span>
                </div>
                <div className="method-info">
                  <h4>{method.title}</h4>
                  <p className="method-value">{method.value}</p>
                  <p className="method-description">{method.description}</p>
                </div>
                <div className="method-arrow">→</div>
              </motion.a>
            ))}

            <div className="social-cta">
              <h4>Let's build something amazing together!</h4>
              <p>Whether it's fintech, blockchain, AI, or web development - I'm always excited to take on new challenges.</p>
            </div>
          </motion.div>
        </div>
      </div>

      <style>{`
        .contact-section {
          background: linear-gradient(180deg, rgba(0, 0, 0, 0.98) 0%, rgba(10, 10, 10, 0.95) 100%);
          position: relative;
          overflow: hidden;
          min-height: 100vh;
        }

        .contact-section::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: radial-gradient(ellipse 60% 40% at 70% 20%, rgba(255, 215, 0, 0.08) 0%, transparent 70%);
        }

        .contact-container {
          max-width: 1400px;
          margin: 0 auto;
          position: relative;
          z-index: 2;
        }

        .contact-header {
          text-align: center;
          margin-bottom: var(--space-3xl);
        }

        .contact-header h2 {
          margin-bottom: var(--space-sm);
        }

        .contact-header p {
          font-size: 1.2rem;
          color: var(--color-text-secondary);
        }

        .contact-content {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: var(--space-3xl);
          align-items: start;
        }

        .contact-form-section {
          display: flex;
          flex-direction: column;
          gap: var(--space-xl);
        }

        .contact-3d {
          height: 300px;
          border-radius: var(--radius-lg);
          overflow: hidden;
        }

        .contact-form {
          background: rgba(0, 0, 0, 0.8);
          padding: var(--space-xl);
          border-radius: var(--radius-lg);
          border: 2px solid rgba(255, 215, 0, 0.2);
          backdrop-filter: blur(20px);
        }

        .contact-form h3 {
          color: var(--color-text-primary);
          margin-bottom: var(--space-lg);
          font-size: 1.5rem;
        }

        .form-group {
          margin-bottom: var(--space-lg);
        }

        .form-group label {
          display: block;
          color: var(--color-primary);
          font-weight: 500;
          margin-bottom: var(--space-xs);
        }

        .form-group input,
        .form-group textarea {
          width: 100%;
          padding: var(--space-sm);
          background: rgba(0, 0, 0, 0.3);
          border: 1px solid rgba(255, 215, 0, 0.3);
          border-radius: var(--radius-sm);
          color: var(--color-text-primary);
          font-size: 1rem;
          transition: var(--transition-normal);
        }

        .form-group input:focus,
        .form-group textarea:focus {
          outline: none;
          border-color: var(--color-primary);
          box-shadow: 0 0 0 2px rgba(255, 215, 0, 0.2);
          background: rgba(0, 0, 0, 0.5);
        }

        .form-group input::placeholder,
        .form-group textarea::placeholder {
          color: var(--color-text-secondary);
        }

        .form-submit {
          width: 100%;
          padding: var(--space-sm) var(--space-lg);
          font-size: 1.1rem;
          font-weight: 600;
        }

        .contact-methods {
          display: flex;
          flex-direction: column;
          gap: var(--space-lg);
        }

        .contact-methods h3 {
          color: var(--color-text-primary);
          font-size: 1.5rem;
          margin-bottom: var(--space-md);
        }

        .contact-method {
          display: flex;
          align-items: center;
          gap: var(--space-md);
          padding: var(--space-lg);
          background: linear-gradient(145deg, rgba(15, 15, 15, 0.8) 0%, rgba(25, 25, 25, 0.6) 100%);
          border-radius: var(--radius-lg);
          border: 1px solid rgba(255, 215, 0, 0.2);
          backdrop-filter: blur(10px);
          transition: var(--transition-normal);
          text-decoration: none;
        }

        .contact-method:hover {
          border-color: var(--color-primary);
          box-shadow: 0 10px 30px rgba(255, 215, 0, 0.2);
        }

        .method-icon {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 60px;
          height: 60px;
          background: var(--gradient-gold);
          border-radius: 50%;
          font-size: 1.5rem;
          flex-shrink: 0;
        }

        .method-info {
          flex: 1;
        }

        .method-info h4 {
          color: var(--color-text-primary);
          font-size: 1.2rem;
          margin-bottom: var(--space-xs);
        }

        .method-value {
          color: var(--color-primary);
          font-weight: 600;
          font-size: 1rem;
          margin-bottom: var(--space-xs);
        }

        .method-description {
          color: var(--color-text-secondary);
          font-size: 0.9rem;
          margin: 0;
        }

        .method-arrow {
          color: var(--color-primary);
          font-size: 1.2rem;
          font-weight: bold;
          flex-shrink: 0;
          transition: var(--transition-normal);
        }

        .contact-method:hover .method-arrow {
          transform: translateX(5px);
        }

        .social-cta {
          background: rgba(255, 215, 0, 0.05);
          padding: var(--space-lg);
          border-radius: var(--radius-lg);
          border: 1px solid rgba(255, 215, 0, 0.2);
          text-align: center;
        }

        .social-cta h4 {
          color: var(--color-primary);
          margin-bottom: var(--space-sm);
        }

        .social-cta p {
          color: var(--color-text-secondary);
          margin: 0;
        }

        @media (max-width: 968px) {
          .contact-content {
            grid-template-columns: 1fr;
            gap: var(--space-xl);
          }

          .contact-3d {
            height: 250px;
          }
        }

        @media (max-width: 768px) {
          .contact-form {
            padding: var(--space-lg);
          }

          .method-icon {
            width: 50px;
            height: 50px;
            font-size: 1.2rem;
          }

          .contact-method {
            padding: var(--space-md);
          }
        }
      `}</style>
    </section>
  );
};

export default Contact;