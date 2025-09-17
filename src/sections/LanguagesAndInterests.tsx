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
          {/* Languages Section */}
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
                    ></div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Interests Section */}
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
                    ))}\n                  </div>\n                </motion.div>\n              ))}\n            </div>\n          </motion.div>\n        </div>\n      </div>\n\n      <style jsx>{`\n        .languages-interests-section {\n          background: linear-gradient(135deg, rgba(5, 5, 5, 0.98) 0%, rgba(20, 20, 20, 0.95) 100%);\n          position: relative;\n          overflow: hidden;\n        }\n\n        .languages-interests-container {\n          max-width: 1200px;\n          margin: 0 auto;\n          position: relative;\n          z-index: 2;\n        }\n\n        .section-header {\n          text-align: center;\n          margin-bottom: var(--space-3xl);\n        }\n\n        .section-header h2 {\n          margin-bottom: var(--space-sm);\n        }\n\n        .section-header p {\n          font-size: 1.2rem;\n          color: var(--color-text-secondary);\n        }\n\n        .content-grid {\n          display: grid;\n          grid-template-columns: 1fr 2fr;\n          gap: var(--space-3xl);\n          align-items: start;\n        }\n\n        .languages-section h3,\n        .interests-section h3 {\n          color: var(--color-primary);\n          font-size: 1.5rem;\n          margin-bottom: var(--space-lg);\n          text-align: center;\n        }\n\n        .languages-grid {\n          display: flex;\n          flex-direction: column;\n          gap: var(--space-lg);\n        }\n\n        .language-card {\n          background: linear-gradient(145deg, rgba(15, 15, 15, 0.8) 0%, rgba(25, 25, 25, 0.6) 100%);\n          padding: var(--space-lg);\n          border-radius: var(--radius-lg);\n          border: 1px solid rgba(255, 215, 0, 0.2);\n          backdrop-filter: blur(10px);\n          transition: var(--transition-normal);\n        }\n\n        .language-card:hover {\n          border-color: var(--color-primary);\n          box-shadow: 0 10px 30px rgba(255, 215, 0, 0.2);\n        }\n\n        .language-header {\n          display: flex;\n          justify-content: space-between;\n          align-items: center;\n          margin-bottom: var(--space-sm);\n        }\n\n        .language-header h4 {\n          color: var(--color-text-primary);\n          font-size: 1.3rem;\n        }\n\n        .proficiency-badge {\n          background: var(--gradient-gold);\n          color: var(--color-background);\n          padding: var(--space-xs) var(--space-sm);\n          border-radius: var(--radius-sm);\n          font-size: 0.8rem;\n          font-weight: 600;\n          text-transform: uppercase;\n        }\n\n        .language-description {\n          color: var(--color-text-secondary);\n          margin-bottom: var(--space-md);\n        }\n\n        .proficiency-bar {\n          height: 8px;\n          background: rgba(255, 255, 255, 0.1);\n          border-radius: 4px;\n          overflow: hidden;\n        }\n\n        .proficiency-fill {\n          height: 100%;\n          background: var(--gradient-gold);\n          border-radius: 4px;\n          transition: width 1s ease-out;\n        }\n\n        .interests-grid {\n          display: grid;\n          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));\n          gap: var(--space-lg);\n        }\n\n        .interest-card {\n          background: linear-gradient(145deg, rgba(10, 10, 10, 0.8) 0%, rgba(20, 20, 20, 0.6) 100%);\n          padding: var(--space-lg);\n          border-radius: var(--radius-lg);\n          border: 1px solid rgba(255, 215, 0, 0.15);\n          backdrop-filter: blur(10px);\n          text-align: center;\n          transition: var(--transition-normal);\n        }\n\n        .interest-card:hover {\n          border-color: var(--color-primary);\n          box-shadow: 0 15px 30px rgba(255, 215, 0, 0.2);\n        }\n\n        .interest-icon {\n          font-size: 2.5rem;\n          margin-bottom: var(--space-md);\n        }\n\n        .interest-card h4 {\n          color: var(--color-text-primary);\n          font-size: 1.2rem;\n          margin-bottom: var(--space-md);\n        }\n\n        .interest-items {\n          display: flex;\n          flex-wrap: wrap;\n          gap: var(--space-xs);\n          justify-content: center;\n        }\n\n        .interest-item {\n          background: rgba(255, 215, 0, 0.1);\n          color: var(--color-text-secondary);\n          padding: var(--space-xs) var(--space-sm);\n          border-radius: var(--radius-sm);\n          font-size: 0.85rem;\n          border: 1px solid rgba(255, 215, 0, 0.2);\n          transition: var(--transition-fast);\n        }\n\n        .interest-item:hover {\n          background: rgba(255, 215, 0, 0.2);\n          color: var(--color-primary);\n          border-color: var(--color-primary);\n        }\n\n        @media (max-width: 968px) {\n          .content-grid {\n            grid-template-columns: 1fr;\n            gap: var(--space-xl);\n          }\n        }\n\n        @media (max-width: 768px) {\n          .interests-grid {\n            grid-template-columns: 1fr;\n          }\n\n          .language-card,\n          .interest-card {\n            padding: var(--space-md);\n          }\n        }\n      `}</style>\n    </section>\n  );\n};\n\nexport default LanguagesAndInterests;