import React from 'react';
import { motion } from 'framer-motion';
import './Projects.css';

const Projects = () => {
  const projects = [
    {
      title: 'AWS Cloud Facial Recognition App',
      description: 'Implemented an elastic, multi-layered architecture face recognition application on AWS leveraging EC2, S3, and SQS. Built serverless video analysis pipeline with AWS Lambda and S3. Classified 1000 videos in under 3 minutes with ResNet-based deep learning model.',
      technologies: ['AWS', 'Lambda', 'S3', 'EC2', 'SQS', 'Deep Learning', 'ResNet'],
      github: 'https://github.com/Sairaghavendrareddy',
      color: '#f59e0b',
      image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80',
      category: 'Cloud & AI'
    },
    {
      title: 'E-Commerce Website',
      description: 'Built secure REST APIs for authentication, product management, and payments using C#/.NET and MySQL. Frontend using HTML5, CSS3, Bootstrap, and JavaScript. Deployed with Docker and AWS for scalability.',
      technologies: ['C#', '.NET', 'MySQL', 'Docker', 'AWS', 'REST API', 'Bootstrap'],
      github: 'https://github.com/Sairaghavendrareddy',
      color: '#6366f1',
      image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1200&q=80',
      category: 'Full-Stack Commerce'
    },
    {
      title: 'Scalable Microservices Architecture',
      description: 'Developed scalable backend Java microservices using Spring Boot, improving backend efficiency by 25% via modular orchestration, thread management, and resilient transaction handling in Kubernetes environments.',
      technologies: ['Java', 'Spring Boot', 'Kubernetes', 'Microservices', 'Docker'],
      github: 'https://github.com/Sairaghavendrareddy',
      color: '#06b6d4',
      image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=80',
      category: 'Distributed Systems'
    },
    {
      title: 'React.js AG Grid Application',
      description: 'Implemented AG Grid with ReactJS to efficiently render large datasets with advanced features such as pagination, sorting, filtering, and custom cell rendering, significantly improving data visualization and user interaction.',
      technologies: ['React.js', 'AG Grid', 'JavaScript', 'REST API', 'Bootstrap'],
      github: 'https://github.com/Sairaghavendrareddy',
      color: '#8b5cf6',
      image: 'https://images.unsplash.com/photo-1517433456452-f9633a875f6f?auto=format&fit=crop&w=1200&q=80',
      category: 'Data Experience'
    },
    {
      title: 'Azure Cloud Integration',
      description: 'Designed and developed solutions using C#, .NET Core, .NET 8.0, Web API, and Azure services. Implemented Managed Identity integration in all Azure services to mitigate security alerts.',
      technologies: ['C#', '.NET Core', 'Azure', 'Web API', 'Security'],
      github: 'https://github.com/Sairaghavendrareddy',
      color: '#ef4444',
      image: 'https://images.unsplash.com/photo-1487058792275-0ad4aaf24ca7?auto=format&fit=crop&w=1200&q=80',
      category: 'Azure Engineering'
    },
    {
      title: 'OAuth Secured REST API',
      description: 'Developed REST API and implemented OAuth based authentication to secure the Restful .NET Core Web API to provide authorization. Created and consumed services in Web API 2 for CRUD operations.',
      technologies: ['.NET Core', 'OAuth', 'REST API', 'Security', 'C#'],
      github: 'https://github.com/Sairaghavendrareddy',
      color: '#10b981',
      image: 'https://images.unsplash.com/photo-1510511459019-5dda7724fd87?auto=format&fit=crop&w=1200&q=80',
      category: 'Security & APIs'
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
    <section id="projects" className="projects section-padding">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <p className="section-subtitle">
            Showcasing real-world work across full‑stack engineering, cloud architectures, and secure APIs.
          </p>
        </motion.div>

        <motion.div
          className="projects-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {projects.map((project, index) => (
            <motion.div
              key={index}
              className="project-card"
              variants={cardVariants}
              whileHover={{ y: -10, scale: 1.02 }}
            >
              <div className="project-cover" style={{ backgroundColor: `${project.color}10` }}>
                {project.image && (
                  <img
                    src={project.image}
                    alt={project.title}
                    className="project-cover-img"
                  />
                )}
              </div>
              <div className="project-header" style={{ borderLeftColor: project.color }}>
                <h3 className="project-title">{project.title}</h3>
              </div>
              <div className="project-meta">
                <span className="project-bubble" style={{ background: project.color }} />
                <span className="project-category">{project.category}</span>
                <span className="project-year-tag">2024 – Present</span>
              </div>
              
              <p className="project-description">{project.description}</p>

              <div className="project-technologies">
                {project.technologies.map((tech, idx) => (
                  <span key={idx} className="project-tech-badge" style={{ background: `${project.color}15`, color: project.color }}>
                    {tech}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;

