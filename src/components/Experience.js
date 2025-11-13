import React from 'react';
import { motion } from 'framer-motion';
import { FaBriefcase, FaGraduationCap } from 'react-icons/fa';
import './Experience.css';

const Experience = () => {
  const experiences = [
    {
      type: 'experience',
      title: 'Software Engineer',
      company: 'TekBlu LLC',
      location: 'McKinney, TX',
      period: 'Nov 2024 - Present',
      achievements: [
        'Developed scalable backend Java microservices using Spring Boot, improving backend efficiency by 25% via modular orchestration, thread management, and resilient transaction handling in Kubernetes environments.',
        'Working on designing and developing solutions using React JS, C#, .NET Core, .NET 8.0, Web API, and Azure services.',
        'Implemented AG Grid with ReactJS to efficiently render large datasets with advanced features such as pagination, sorting, filtering, and custom cell rendering, significantly improving data visualization and user interaction.',
        'Integrated ReactJS to build dynamic and responsive user interfaces, leading to a 40% increase in user engagement and satisfaction.',
        'Implemented Managed Identity integration in all Azure services in our project that helps us to mitigate Security alerts.'
      ]
    },
    {
      type: 'experience',
      title: 'Software Developer',
      company: 'eMaestro Technologies Inc',
      location: 'Alpharetta, GA',
      period: 'Apr 2024 – Oct 2024',
      achievements: [
        'Collaborated with cross functional teams located across the world to design and implement solutions using C#, .NET Core, NET 6.0, Web API, and Azure Services.',
        'Created and consumed services in Web API 2 for CRUD operations, leveraging HTTP methods (GET, POST, PUT, DELETE) for efficient data processing.',
        'Developed Rest API and implemented OAuth based authentication to secure the Restful .NET Core Web API to provide authorization.',
        'Leveraged DevOps tools like Azure CI/CD Pipelines, Docker and Kubernetes for streamlined development workflows.',
        'Worked with data migration and used tools like MS SQL Server integration services (SSIS) in transferring data from one database to another.'
      ]
    },
    {
      type: 'experience',
      title: 'Application Development Associate',
      company: 'Accenture',
      location: 'Hyderabad, TG, India',
      period: 'Oct 2021 – July 2022',
      achievements: [
        'Worked on the development of Web Applications using .NET Core, C# and Azure Services.',
        'Implemented CRUD Operations using REST API\'s.',
        'Utilized Microsoft Azure services such as Azure App Service, Azure SQL Database, and Azure Functions to build robust cloud-based applications.',
        'Implemented Git for version control, ensuring code integrity, collaboration, and efficient management of code repositories.',
        'Utilized Entity Framework for efficient data access and manipulation, fetching data from databases and transmitting it to the front end in JSON/XML format.'
      ]
    },
    {
      type: 'experience',
      title: 'Associate Software Engineer & Intern',
      company: 'Innosoft Datalinks',
      location: 'Bengalore, KA, India',
      period: 'Nov 2019 – Oct 2021',
      achievements: [
        'Built and maintained backend logic in Java and Python, including data ingestion pipelines, input validation, and REST API testing across critical modules for improved system performance and reliability.',
        'Partnered with frontend teams to test data services and troubleshoot service-level issues during rollouts using Postman, Git, and shared debug environments.',
        'Wrote and executed comprehensive unit and integration tests, enhancing backend stability and reducing defect rates across releases.',
        'Documented service behavior and test protocols for internal knowledge sharing and onboarding, improving team productivity.',
        'Collaborated in Agile sprints, contributing to planning, backlog grooming, and retrospective sessions for feature estimation and quality delivery.'
      ]
    }
  ];

  const education = [
    {
      type: 'education',
      title: 'Master\'s in Computer Science',
      company: 'Bradley University',
      location: 'Peoria, IL',
      period: 'Aug 2022 - Dec 2023',
      achievements: [
        'Focused on advanced software engineering, cloud computing, and distributed systems.',
        'Completed coursework in algorithms, database systems, and software architecture.'
      ]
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

  const itemVariants = {
    hidden: { opacity: 0, x: -30 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.5 }
    }
  };

  return (
    <section id="experience" className="experience section-padding">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title">
            Professional <span className="gradient-text">Experience</span>
          </h2>
          <p className="section-subtitle">
            My journey in software engineering and continuous learning
          </p>
        </motion.div>

        <div className="experience-layout">
          <motion.div
            className="experience-section"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
          >
            <h3 className="subsection-title">
              <FaBriefcase className="subsection-icon" />
              Experience
            </h3>
            {experiences.map((exp, index) => (
              <motion.div
                key={index}
                className="timeline-item"
                variants={itemVariants}
              >
                <div className="timeline-dot"></div>
                <div className="timeline-content">
                  <h4 className="timeline-title">{exp.title}</h4>
                  <p className="timeline-company">
                    <span className="gradient-text">{exp.company}</span> • {exp.location} • {exp.period}
                  </p>
                  <ul className="timeline-achievements">
                    {exp.achievements.map((achievement, idx) => (
                      <li key={idx}>{achievement}</li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            className="education-section"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
          >
            <h3 className="subsection-title">
              <FaGraduationCap className="subsection-icon" />
              Education
            </h3>
            {education.map((edu, index) => (
              <motion.div
                key={index}
                className="timeline-item"
                variants={itemVariants}
              >
                <div className="timeline-dot"></div>
                <div className="timeline-content">
                  <h4 className="timeline-title">{edu.title}</h4>
                  <p className="timeline-company">
                    <span className="gradient-text">{edu.company}</span> • {edu.location} • {edu.period}
                  </p>
                  <ul className="timeline-achievements">
                    {edu.achievements.map((achievement, idx) => (
                      <li key={idx}>{achievement}</li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Experience;

