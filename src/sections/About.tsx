import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const About = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Card entrance animation
      gsap.from(cardRef.current, {
        y: 100,
        opacity: 0,
        duration: 1.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          end: "bottom 20%",
          toggleActions: "play none none reverse"
        }
      });

      // Background glow effect
      gsap.to(cardRef.current, {
        boxShadow: "0 0 50px rgba(255, 215, 0, 0.3)",
        duration: 2,
        yoyo: true,
        repeat: -1,
        ease: "sine.inOut",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 50%",
          end: "bottom 50%",
          toggleActions: "play pause resume pause"
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  return (
    <section ref={sectionRef} id="about" className="about-section">
      <div className="about-container">
        <motion.div
          ref={cardRef}
          className="about-card card"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <motion.div className="about-header" variants={itemVariants}>
            <h2>Professional Summary</h2>
            <div className="decorative-line"></div>
          </motion.div>

          <motion.div className="about-content" variants={itemVariants}>
            <div className="profile-info">
              <motion.div className="profile-image" variants={itemVariants}>
                <div className="image-placeholder">
                  <span className="initials">YO</span>
                </div>
              </motion.div>

              <motion.div className="profile-details" variants={itemVariants}>
                <h3>Yasser Osama</h3>
                <p className="title">Civil Engineering Student & Tech Entrepreneur</p>
                <div className="location">
                  <span>📍 Ethiopia</span>
                  <span>🎓 Adama Science and Technology University</span>
                </div>
              </motion.div>
            </div>

            <motion.div className="summary-text" variants={itemVariants}>
              <p>
                Highly motivated Civil Engineering student and tech entrepreneur with a passion for 
                innovation at the intersection of technology and finance. I specialize in building 
                robust full-stack applications, automated trading platforms, and cutting-edge 
                fintech solutions that bridge traditional industries with emerging technologies.
              </p>
              
              <p>
                With expertise in web development, blockchain technology, AI/ML, and financial systems, 
                I've successfully developed and deployed multiple projects including crypto gaming 
                platforms, trading bots, and social media management solutions. My goal is to leverage 
                technology to create meaningful impact in both infrastructure development and 
                financial innovation.
              </p>
            </motion.div>

            <motion.div className="highlights" variants={containerVariants}>
              <motion.div className="highlight-item" variants={itemVariants}>
                <div className="highlight-icon">🚀</div>
                <div className="highlight-content">
                  <h4>Innovation Focus</h4>
                  <p>Bridging traditional engineering with cutting-edge technology</p>
                </div>
              </motion.div>

              <motion.div className="highlight-item" variants={itemVariants}>
                <div className="highlight-icon">💼</div>
                <div className="highlight-content">
                  <h4>Entrepreneurship</h4>
                  <p>Founder & developer of multiple tech startups and platforms</p>
                </div>
              </motion.div>

              <motion.div className="highlight-item" variants={itemVariants}>
                <div className="highlight-icon">🌐</div>
                <div className="highlight-content">
                  <h4>Full-Stack Expertise</h4>
                  <p>End-to-end development from concept to deployment</p>
                </div>
              </motion.div>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>

      <style jsx>{`
        .about-section {
          background: linear-gradient(135deg, rgba(0, 0, 0, 0.95) 0%, rgba(26, 26, 26, 0.95) 100%);
          position: relative;
          overflow: hidden;
        }

        .about-section::before {
          content: '';
          position: absolute;
          top: -50%;
          left: -50%;
          width: 200%;
          height: 200%;
          background: radial-gradient(circle, rgba(255, 215, 0, 0.05) 0%, transparent 70%);
          animation: rotate 30s linear infinite;
        }

        @keyframes rotate {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }

        .about-container {
          max-width: 900px;
          margin: 0 auto;
          position: relative;
          z-index: 2;
        }

        .about-card {
          background: linear-gradient(145deg, rgba(10, 10, 10, 0.95) 0%, rgba(26, 26, 26, 0.9) 100%);
          backdrop-filter: blur(20px);
          border: 2px solid rgba(255, 215, 0, 0.2);
          padding: var(--space-2xl);
        }

        .about-header {
          text-align: center;
          margin-bottom: var(--space-xl);
        }

        .decorative-line {
          height: 3px;
          width: 100px;
          background: var(--gradient-gold);
          margin: var(--space-sm) auto;
          border-radius: 2px;
        }

        .profile-info {
          display: flex;
          align-items: center;
          gap: var(--space-lg);
          margin-bottom: var(--space-xl);
        }

        .profile-image {
          flex-shrink: 0;
        }

        .image-placeholder {
          width: 120px;
          height: 120px;
          border-radius: 50%;
          background: var(--gradient-gold);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 2rem;
          font-weight: bold;
          color: var(--color-background);
          border: 3px solid rgba(255, 215, 0, 0.3);
        }

        .profile-details h3 {
          color: var(--color-text-primary);
          margin-bottom: var(--space-xs);
        }

        .title {
          color: var(--color-primary);
          font-weight: 600;
          font-size: 1.2rem;
          margin-bottom: var(--space-sm);
        }

        .location {
          display: flex;
          flex-direction: column;
          gap: var(--space-xs);
          font-size: 0.95rem;
          color: var(--color-text-secondary);
        }

        .summary-text {
          margin-bottom: var(--space-xl);
        }

        .summary-text p {
          margin-bottom: var(--space-md);
        }

        .highlights {
          display: grid;
          gap: var(--space-md);
        }

        .highlight-item {
          display: flex;
          align-items: flex-start;
          gap: var(--space-md);
          padding: var(--space-md);
          background: rgba(255, 215, 0, 0.05);
          border-radius: var(--radius-md);
          border: 1px solid rgba(255, 215, 0, 0.1);
          transition: var(--transition-normal);
        }

        .highlight-item:hover {
          background: rgba(255, 215, 0, 0.1);
          border-color: rgba(255, 215, 0, 0.3);
          transform: translateX(8px);
        }

        .highlight-icon {
          font-size: 1.5rem;
          flex-shrink: 0;
        }

        .highlight-content h4 {
          color: var(--color-text-primary);
          margin-bottom: var(--space-xs);
          font-size: 1.1rem;
        }

        .highlight-content p {
          font-size: 0.95rem;
          margin: 0;
        }

        @media (max-width: 768px) {
          .about-card {
            padding: var(--space-lg);
          }

          .profile-info {
            flex-direction: column;
            text-align: center;
          }

          .profile-details {
            text-align: center;
          }
        }
      `}</style>
    </section>
  );
};

export default About;