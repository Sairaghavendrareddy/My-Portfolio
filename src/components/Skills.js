import React from 'react';
import { motion } from 'framer-motion';
import { FaCode, FaChartLine, FaBrain, FaCloud, FaCalculator, FaUsers } from 'react-icons/fa';
import './Skills.css';

const Skills = () => {
  const skillCategories = [
    {
      icon: <FaCode />,
      title: 'Programming Languages',
      skills: ['Java', 'Python', 'C#', 'Go', 'JavaScript', 'TypeScript', 'SQL', 'HTML/CSS', 'C/C++'],
      color: '#6366f1',
      proficiency: 95
    },
    {
      icon: <FaChartLine />,
      title: 'Frameworks & Libraries',
      skills: ['ASP.NET', 'React.js', 'Angular', 'Node.js', 'Django', 'Flask', 'Redux.js', 'Bootstrap', 'Hibernate'],
      color: '#06b6d4',
      proficiency: 90
    },
    {
      icon: <FaCloud />,
      title: 'Cloud & Infrastructure',
      skills: ['AWS', 'Microsoft Azure', 'Azure DevOps', 'Docker', 'Kubernetes', 'Jenkins', 'Terraform', 'Elasticsearch'],
      color: '#f59e0b',
      proficiency: 85
    },
    {
      icon: <FaBrain />,
      title: 'Databases',
      skills: ['Azure SQL', 'SQL Server', 'Oracle 12c/19c', 'PostgreSQL', 'Azure Cosmos', 'MySQL'],
      color: '#ef4444',
      proficiency: 88
    },
    {
      icon: <FaCalculator />,
      title: 'Tools & Technologies',
      skills: ['Git', 'GitHub Actions', 'GraphQL', 'REST APIs', 'CI/CD', 'JIRA', 'Apache Kafka', 'RabbitMQ', 'Prometheus'],
      color: '#8b5cf6',
      proficiency: 87
    },
    {
      icon: <FaUsers />,
      title: 'Methodologies',
      skills: ['Agile', 'SCRUM', 'SOLID Principles', 'Microservices', 'DevOps', 'Test-Driven Development'],
      color: '#10b981',
      proficiency: 90
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 }
    }
  };

  return (
    <section id="skills" className="skills section-padding">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title">
            Technical <span className="gradient-text">Skills</span>
          </h2>
          <p className="section-subtitle">
            A comprehensive toolkit across programming, frameworks, cloud, and methodologies
          </p>
        </motion.div>

        <motion.div
          className="skills-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {skillCategories.map((category, index) => (
            <motion.div
              key={index}
              className="skill-card"
              variants={cardVariants}
              whileHover={{ y: -5, scale: 1.02 }}
            >
              <div className="skill-header">
                <div className="skill-icon" style={{ color: category.color }}>
                  {category.icon}
                </div>
                <h3 className="skill-title">{category.title}</h3>
              </div>
              
              <div className="skill-badges">
                {category.skills.map((skill, idx) => (
                  <span key={idx} className="skill-badge">
                    {skill}
                  </span>
                ))}
              </div>

              <div className="skill-progress">
                <div className="progress-label">
                  <span>Proficiency</span>
                  <span>{category.proficiency}%</span>
                </div>
                <div className="progress-bar">
                  <motion.div
                    className="progress-fill"
                    style={{ background: category.color }}
                    initial={{ width: 0 }}
                    whileInView={{ width: `${category.proficiency}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: 0.3 }}
                  />
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;

