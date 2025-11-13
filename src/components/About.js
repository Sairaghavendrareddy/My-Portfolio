import React from 'react';
import { motion } from 'framer-motion';
import { FaMapMarkerAlt, FaEnvelope, FaPhone, FaGraduationCap } from 'react-icons/fa';
import profileImg from '../assets/Sai_Raghavendra_Beeravalli.jpeg';
import resumePdf from '../assets/Sai_Raghavendra_Beeravalli_Resume.pdf';
import './About.css';

const About = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 }
    }
  };

  return (
    <section id="about" className="about section-padding">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title">
            About <span className="gradient-text">Me</span>
          </h2>
          <p className="section-subtitle">
            Full-stack Software Engineer passionate about building scalable solutions
          </p>
        </motion.div>

        <motion.div
          className="about-content"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <motion.div className="about-text" variants={itemVariants}>
            <h3 className="about-heading">
              👋 Hi, I'm Sai Raghavendra Reddy
            </h3>
            <p className="about-paragraph">
              I'm a <strong>Full-Stack Software Engineer</strong> with around <strong>4 years of experience</strong> developing 
              scalable microservices and secure APIs using <strong>C#, .NET Core, .NET 8.0, ASP.NET MVC, Web API, and Azure Cloud</strong>. 
              Skilled in <strong>React.js, JavaScript, HTML, CSS, and Bootstrap</strong> with strong knowledge of SOLID principles, 
              Entity Framework, and SQL Server.
            </p>
            <p className="about-paragraph">
              I specialize in delivering <strong>cloud-native, high-performance systems</strong> focused on maintainability and reliability. 
              Experienced in designing and implementing distributed systems, utilizing expertise in multiple programming languages, 
              including <strong>C#, Java, and Python</strong>. Proficient in contributing to the architecture and design of product features.
            </p>
            <p className="about-paragraph">
              Through my experience at <strong>TekBlu LLC, eMaestro Technologies, Accenture, and Innosoft Datalinks</strong>, 
              I've developed predictive models, automated pipelines, and scalable applications that improved system performance 
              and user engagement. My key achievements include improving backend efficiency by 25% and increasing user engagement by 40%.
            </p>

            <div className="about-info-grid">
              <div className="info-item">
                <FaMapMarkerAlt className="info-icon" />
                <div>
                  <span className="info-label">Location</span>
                  <span className="info-value">McKinney, TX, USA</span>
                </div>
              </div>
              <div className="info-item">
                <FaEnvelope className="info-icon" />
                <div>
                  <span className="info-label">Email</span>
                  <span className="info-value">raghavendrareddy3011@gmail.com</span>
                </div>
              </div>
              <div className="info-item">
                <FaPhone className="info-icon" />
                <div>
                  <span className="info-label">Phone</span>
                  <span className="info-value">+1 (518) 614-6410</span>
                </div>
              </div>
              <div className="info-item">
                <FaGraduationCap className="info-icon" />
                <div>
                  <span className="info-label">Education</span>
                  <span className="info-value">Master's in Computer Science</span>
                </div>
              </div>
            </div>

            <div className="about-actions">
              <motion.a
                href="https://github.com/Sairaghavendrareddy"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
              >
                <i className="fab fa-github"></i> GitHub
              </motion.a>
              <motion.a
                href="https://www.linkedin.com/in/sai-raghavendra-reddy-beeravalli/"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
              >
                <i className="fab fa-linkedin"></i> LinkedIn
              </motion.a>
              <motion.a
                href={resumePdf}
                className="btn btn-outline"
                download
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
              >
                <i className="fas fa-download"></i> Resume
              </motion.a>
            </div>
          </motion.div>

          <motion.div className="about-image-container" variants={itemVariants}>
            <div className="about-image-wrapper">
              <div className="image-glow"></div>
              <div className="about-image-frame">
                <img
                  src={profileImg}
                  alt="Sai Raghavendra Reddy Beeravalli"
                  className="about-profile-image"
                />
                <div className="about-ring about-ring-1" />
                <div className="about-ring about-ring-2" />
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;

