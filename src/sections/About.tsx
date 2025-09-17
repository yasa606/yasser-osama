import React from 'react';
import './About.css';

const About = () => {
  return (
    <section id="about" className="about-section">
      <div className="about-container">
        <div className="about-card">
          <div className="about-header">
            <h2>Professional Summary</h2>
            <div className="decorative-line"></div>
          </div>

          <div className="about-content">
            <div className="profile-info">
              <div className="profile-image">
                <div className="image-placeholder">
                  <span className="initials">YO</span>
                </div>
              </div>

              <div className="profile-details">
                <h3>Yasser Osama</h3>
                <p className="title">Civil Engineering Student & Tech Entrepreneur</p>
                <div className="location">
                  <span>📍 Ethiopia</span>
                  <span>🎓 Adama Science and Technology University</span>
                </div>
              </div>
            </div>

            <div className="summary-text">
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
            </div>

            <div className="highlights">
              <div className="highlight-item">
                <div className="highlight-icon">🚀</div>
                <div className="highlight-content">
                  <h4>Innovation Focus</h4>
                  <p>Bridging traditional engineering with cutting-edge technology</p>
                </div>
              </div>

              <div className="highlight-item">
                <div className="highlight-icon">💼</div>
                <div className="highlight-content">
                  <h4>Entrepreneurship</h4>
                  <p>Founder & developer of multiple tech startups and platforms</p>
                </div>
              </div>

              <div className="highlight-item">
                <div className="highlight-icon">🌐</div>
                <div className="highlight-content">
                  <h4>Full-Stack Expertise</h4>
                  <p>End-to-end development from concept to deployment</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
