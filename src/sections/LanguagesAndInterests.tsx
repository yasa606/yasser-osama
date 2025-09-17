import { motion } from 'framer-motion';

const LanguagesAndInterests = () => {
  const languages = [
    {
      language: 'English',
      proficiency: 'Fluent',
      level: 95,
      description: 'Professional working proficiency'
    },
    {
      language: 'Amharic',
      proficiency: 'Native',
      level: 100,
      description: 'Mother tongue'
    }
  ];

  const interests = [
    {
      category: 'Technology',
      items: ['Fintech', 'Blockchain', 'AI/ML', 'Web Development'],
      icon: '💻'
    },
    {
      category: 'Finance',
      items: ['Trading Systems', 'Cryptocurrency', 'Algorithmic Trading', 'Financial Innovation'],
      icon: '📈'
    },
    {
      category: 'Engineering',
      items: ['Smart Infrastructure', 'Sustainable Development', 'Project Management', 'Innovation'],
      icon: '🏗️'
    },
    {
      category: 'Entrepreneurship',
      items: ['Startup Development', 'Product Strategy', 'Team Leadership', 'Business Innovation'],
      icon: '🚀'
    }
  ];

  return (
    <section id="languages-interests" className="languages-interests-section">
      <div className="languages-interests-container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2>Languages & Interests</h2>
          <p>Communication skills and passion areas</p>
        </motion.div>

        <div className="content-grid">
          <motion.div
            className="languages-section"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h3>Languages</h3>
            <div className="languages-grid">
              {languages.map((lang, index) => (
                <motion.div
                  key={lang.language}
                  className="language-card"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  whileHover={{ scale: 1.05 }}
                  transition={{ delay: index * 0.2, duration: 0.6 }}
                  viewport={{ once: true }}
                >
                  <div className="language-header">
                    <h4>{lang.language}</h4>
                    <span className="proficiency-badge">{lang.proficiency}</span>
                  </div>
                  <p className="language-description">{lang.description}</p>
                  <div className="proficiency-bar">
                    <div 
                      className="proficiency-fill"
                      style={{ width: `${lang.level}%` }}
                    />
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            className="interests-section"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h3>Areas of Interest</h3>
            <div className="interests-grid">
              {interests.map((interest, index) => (
                <motion.div
                  key={interest.category}
                  className="interest-card"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  whileHover={{ y: -5, scale: 1.02 }}
                  transition={{ delay: index * 0.15, duration: 0.6 }}
                  viewport={{ once: true }}
                >
                  <div className="interest-icon">{interest.icon}</div>
                  <h4>{interest.category}</h4>
                  <div className="interest-items">
                    {interest.items.map((item, itemIndex) => (
                      <motion.span
                        key={item}
                        className="interest-item"
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ delay: index * 0.15 + itemIndex * 0.1, duration: 0.4 }}
                        viewport={{ once: true }}
                      >
                        {item}
                      </motion.span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      <style jsx>{`
        .languages-interests-section {
          background: linear-gradient(135deg, rgba(5, 5, 5, 0.98) 0%, rgba(20, 20, 20, 0.95) 100%);
          position: relative;
          overflow: hidden;
          min-height: 100vh;
          display: flex;
          align-items: center;
          padding: var(--space-3xl) var(--space-md);
        }

        .languages-interests-container {
          max-width: 1200px;
          margin: 0 auto;
          position: relative;
          z-index: 2;
          width: 100%;
        }

        .section-header {
          text-align: center;
          margin-bottom: var(--space-3xl);
        }

        .section-header h2 {
          margin-bottom: var(--space-sm);
        }

        .section-header p {
          font-size: 1.2rem;
          color: var(--color-text-secondary);
        }

        .content-grid {
          display: grid;
          grid-template-columns: 1fr 2fr;
          gap: var(--space-3xl);
          align-items: start;
        }

        .languages-section h3,
        .interests-section h3 {
          color: var(--color-primary);
          font-size: 1.5rem;
          margin-bottom: var(--space-lg);
          text-align: center;
        }

        .languages-grid {
          display: flex;
          flex-direction: column;
          gap: var(--space-lg);
        }

        .language-card {
          background: linear-gradient(145deg, rgba(15, 15, 15, 0.8) 0%, rgba(25, 25, 25, 0.6) 100%);
          padding: var(--space-lg);
          border-radius: var(--radius-lg);
          border: 1px solid rgba(255, 215, 0, 0.2);
          backdrop-filter: blur(10px);
          transition: var(--transition-normal);
        }

        .language-card:hover {
          border-color: var(--color-primary);
          box-shadow: 0 10px 30px rgba(255, 215, 0, 0.2);
        }

        .language-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: var(--space-sm);
        }

        .language-header h4 {
          color: var(--color-text-primary);
          font-size: 1.3rem;
        }

        .proficiency-badge {
          background: var(--gradient-gold);
          color: var(--color-background);
          padding: var(--space-xs) var(--space-sm);
          border-radius: var(--radius-sm);
          font-size: 0.8rem;
          font-weight: 600;
          text-transform: uppercase;
        }

        .language-description {
          color: var(--color-text-secondary);
          margin-bottom: var(--space-md);
        }

        .proficiency-bar {
          height: 8px;
          background: rgba(255, 255, 255, 0.1);
          border-radius: 4px;
          overflow: hidden;
        }

        .proficiency-fill {
          height: 100%;
          background: var(--gradient-gold);
          border-radius: 4px;
          transition: width 1s ease-out;
        }

        .interests-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: var(--space-lg);
        }

        .interest-card {
          background: linear-gradient(145deg, rgba(10, 10, 10, 0.8) 0%, rgba(20, 20, 20, 0.6) 100%);
          padding: var(--space-lg);
          border-radius: var(--radius-lg);
          border: 1px solid rgba(255, 215, 0, 0.15);
          backdrop-filter: blur(10px);
          text-align: center;
          transition: var(--transition-normal);
        }

        .interest-card:hover {
          border-color: var(--color-primary);
          box-shadow: 0 15px 30px rgba(255, 215, 0, 0.2);
        }

        .interest-icon {
          font-size: 2.5rem;
          margin-bottom: var(--space-md);
        }

        .interest-card h4 {
          color: var(--color-text-primary);
          font-size: 1.2rem;
          margin-bottom: var(--space-md);
        }

        .interest-items {
          display: flex;
          flex-wrap: wrap;
          gap: var(--space-xs);
          justify-content: center;
        }

        .interest-item {
          background: rgba(255, 215, 0, 0.1);
          color: var(--color-text-secondary);
          padding: var(--space-xs) var(--space-sm);
          border-radius: var(--radius-sm);
          font-size: 0.85rem;
          border: 1px solid rgba(255, 215, 0, 0.2);
          transition: var(--transition-fast);
        }

        .interest-item:hover {
          background: rgba(255, 215, 0, 0.2);
          color: var(--color-primary);
          border-color: var(--color-primary);
        }

        @media (max-width: 968px) {
          .content-grid {
            grid-template-columns: 1fr;
            gap: var(--space-xl);
          }
        }

        @media (max-width: 768px) {
          .interests-grid {
            grid-template-columns: 1fr;
          }

          .language-card,
          .interest-card {
            padding: var(--space-md);
          }
        }
      `}</style>
    </section>
  );
};

export default LanguagesAndInterests;