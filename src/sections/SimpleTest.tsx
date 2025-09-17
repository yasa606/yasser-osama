import { motion } from 'framer-motion';

const SimpleTest = () => {
  return (
    <section style={{ 
      minHeight: '100vh', 
      background: '#000000',
      color: '#FFFFFF',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      flexDirection: 'column',
      padding: '2rem'
    }}>
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        style={{ textAlign: 'center' }}
      >
        <h1 style={{ 
          fontSize: '3rem', 
          background: 'linear-gradient(135deg, #FFD700 0%, #FDB931 100%)',
          backgroundClip: 'text',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          marginBottom: '1rem'
        }}>
          Yasser Osama
        </h1>
        <h2 style={{ 
          fontSize: '1.5rem', 
          color: '#B0B0B0',
          marginBottom: '2rem'
        }}>
          Civil Engineering Student & Tech Entrepreneur
        </h2>
        
        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          <motion.a
            href="mailto:yassermuna01@gmail.com"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              padding: '1rem',
              background: 'rgba(255, 215, 0, 0.1)',
              border: '1px solid rgba(255, 215, 0, 0.3)',
              borderRadius: '8px',
              color: '#FFD700',
              textDecoration: 'none'
            }}
            whileHover={{ scale: 1.05 }}
          >
            📧 yassermuna01@gmail.com
          </motion.a>
          
          <motion.a
            href="tel:+251973415854"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              padding: '1rem',
              background: 'rgba(255, 215, 0, 0.1)',
              border: '1px solid rgba(255, 215, 0, 0.3)',
              borderRadius: '8px',
              color: '#FFD700',
              textDecoration: 'none'
            }}
            whileHover={{ scale: 1.05 }}
          >
            📱 +251 973 415854
          </motion.a>
          
          <motion.a
            href="https://github.com/yasa606"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              padding: '1rem',
              background: 'rgba(255, 215, 0, 0.1)',
              border: '1px solid rgba(255, 215, 0, 0.3)',
              borderRadius: '8px',
              color: '#FFD700',
              textDecoration: 'none'
            }}
            whileHover={{ scale: 1.05 }}
          >
            🌐 GitHub: yasa606
          </motion.a>
        </div>

        <motion.div
          style={{ 
            marginTop: '3rem',
            padding: '2rem',
            background: 'rgba(10, 10, 10, 0.8)',
            borderRadius: '16px',
            border: '1px solid rgba(255, 215, 0, 0.2)',
            maxWidth: '600px',
            margin: '3rem auto 0'
          }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          <h3 style={{ color: '#FFD700', marginBottom: '1rem' }}>About</h3>
          <p style={{ color: '#B0B0B0', lineHeight: '1.6' }}>
            Highly motivated Civil Engineering student and tech entrepreneur with expertise in 
            web development, blockchain, AI, and fintech solutions. Currently building innovative 
            projects including TradeBridge fintech platform and crypto gaming solutions.
          </p>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default SimpleTest;