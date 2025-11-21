import React, { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import projectData from '../projectData';

const Projects = () => {
  const navigate = useNavigate();

  // Memoize the projects list to avoid recalculating on every render
  const projects = useMemo(() => 
    Object.keys(projectData).map(key => ({
      id: key,
      title: projectData[key].title,
      description: projectData[key].description,
      image: projectData[key].image
    })), []);

  const handleReadMore = (projectId) => {
    navigate(`/project/${projectId}`);
  };

  return (
    <section id="projects" className="projects">
      <h2 className="section-title">Our Projects</h2>
      <div className="projects-grid">
        {projects.map((project) => (
          <div key={project.id} className="project-card">
            <div className="project-image">
              <img 
                src={project.image} 
                alt={project.title}
                onError={(e) => {
                  e.target.src = 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80';
                }}
              />
              <div className="project-overlay"></div>
            </div>
            <div className="project-content">
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <button 
                onClick={() => handleReadMore(project.id)}
                className="read-more-btn"
              >
                Read More →
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;