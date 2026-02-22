import { useState } from 'react'
import { motion } from 'framer-motion'
import { ExternalLink, Github, Filter } from 'lucide-react'
import LazyImage from '../components/LazyImage'
import { useTranslation } from 'react-i18next'

const Projects = () => {
  const { t } = useTranslation()
  const [filter, setFilter] = useState('all')
  const publicAsset = (fileName: string) => `${import.meta.env.BASE_URL}${fileName}`

  const projects = [
    {
      id: 1,
      title: 'Restaurant Order Management System',
      description: 'A sophisticated desktop application built with C# WinForms that provides a complete solution for restaurant operations management. Features include dine-in/takeout order processing, kitchen dashboard, menu management, payment processing, and comprehensive reporting with SQLite database integration.',
      image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=400&q=80',
      imageAlt: 'Restaurant Order Management System - Desktop Application',
      category: 'desktop',
      technologies: ['C#', 'WinForms', '.NET 9.0', 'SQLite', 'Entity Framework Core', 'N-tier Architecture'],
      github: 'https://github.com/VibeCodeEz/resto-management',
      live: undefined,
      featured: true
    },
    {
      id: 2,
      title: 'The Wicked Daze Clothing',
      description: 'A modern, responsive e-commerce website built for "The Wicked Daze Clothing" brand using React, TypeScript, and Vite. Features include responsive design, dark/light theme toggle, interactive product gallery, shopping cart system, size guide integration, and smooth navigation with auto-hiding navbar.',
      image: `${publicAsset('wicked-daze-mnl.png')}?v=2`,
      imageAlt: 'The Wicked Daze Clothing - E-commerce Website',
      category: 'frontend',
      technologies: ['React 19', 'TypeScript', 'Vite', 'CSS3', 'E-commerce', 'Responsive Design'],
      github: 'https://github.com/VibeCodeEz/SHOP-WICKED',
      live: 'https://wicked-daze-mnl.netlify.app/',
      featured: true
    },
    {
      id: 3,
      title: 'Weather Web App',
      description: t('projects.weatherDesc'),
      image: `${publicAsset('weather-app.png')}?v=2`,
      imageAlt: 'Weather Web App - Real-time weather information',
      category: 'frontend',
      technologies: ['HTML5', 'CSS3', 'JavaScript', 'OpenWeatherMap API'],
      github: 'https://github.com/VibeCodeEz/weather-app',
      live: 'https://weather-app-morabe.netlify.app/',
      featured: true
    },
    {
      id: 4,
      title: 'Scientific Calculator',
      description: t('projects.calcDesc'),
      image: `${publicAsset('sci-calculator.png')}?v=2`,
      imageAlt: 'Scientific Calculator - Advanced calculation tool',
      category: 'frontend',
      technologies: ['HTML5', 'CSS3', 'JavaScript', 'Responsive Design'],
      github: 'https://github.com/VibeCodeEz/calculator',
      live: 'https://calculator-morabe.netlify.app/',
      featured: false
    },
    {
      id: 5,
      title: 'Portfolio Website',
      description: t('projects.portfolioDesc'),
      image: `${publicAsset('My Portfolio - Morabe.png')}?v=2`,
      imageAlt: 'Portfolio Website - Personal portfolio showcase',
      category: 'frontend',
      technologies: ['React', 'TypeScript', 'Framer Motion', 'Vite'],
      github: 'https://github.com/VibeCodeEz/Port-folio',
      live: 'https://morabeportfolio.netlify.app/',
      featured: false
    },
    {
      id: 6,
      title: 'Task Management System',
      description: 'A task management web application for organizing, tracking, and managing tasks with a clean and responsive user interface.',
      image: `${publicAsset('task-management-system.png')}?v=2`,
      imageAlt: 'Task Management System - Task tracking dashboard',
      category: 'frontend',
      technologies: ['React', 'JavaScript', 'Responsive Design', 'Task Management'],
      github: 'https://github.com/Zackkk023/Task-Management-System---Ez-Morabe',
      live: 'https://task-management-system-morabe.netlify.app/',
      featured: false
    }
  ]

  const categories = [
    { id: 'all', label: t('projects.all') },
    { id: 'frontend', label: t('projects.frontend') },
    { id: 'desktop', label: 'Desktop Applications' },
    { id: 'fullstack', label: t('projects.fullstack') }
  ]

  const filteredProjects = filter === 'all' 
    ? projects 
    : projects.filter(project => project.category === filter)

  return (
    <div className="projects">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="projects-header"
      >
        <h1>{t('projects.title')}</h1>
        <p>{t('projects.subtitle')}</p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="filter-section"
      >
        <div className="filter-container">
          <Filter size={20} />
          <div className="filter-buttons">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setFilter(category.id)}
                className={`filter-btn ${filter === category.id ? 'active' : ''}`}
              >
                {category.label}
              </button>
            ))}
          </div>
        </div>
      </motion.div>

      <div className="projects-grid">
        {filteredProjects.map((project, index) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
          >
            <div className="project-card-3d">
              <div className={`project-card ${project.featured ? 'featured' : ''}`}>
                <div className="project-image">
                  <LazyImage
                    src={project.image}
                    alt={project.imageAlt}
                    className="project-lazy-image"
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    srcSet={project.image.includes('unsplash.com')
                      ? `${project.image} 400w, ${project.image.replace('w=400', 'w=800')} 800w, ${project.image.replace('w=400', 'w=1200')} 1200w`
                      : undefined}
                  />
                  {project.featured && <span className="featured-badge">{t('projects.featured')}</span>}
                </div>
                
                <div className="project-content">
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  
                  <div className="project-technologies">
                    {project.technologies.map((tech) => (
                      <span key={tech} className="tech-tag">{tech}</span>
                    ))}
                  </div>
                  
                  <div className="project-links">
                    <a 
                      href={project.github} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="project-link"
                    >
                      <Github size={20} />
                      {t('projects.code')}
                    </a>
                    {project.live && (
                    <a 
                      href={project.live} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="project-link"
                    >
                      <ExternalLink size={20} />
                      {t('projects.liveDemo')}
                    </a>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {filteredProjects.length === 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="no-projects"
        >
          <p>{t('projects.noProjects')}</p>
        </motion.div>
      )}
    </div>
  )
}

export default Projects 
