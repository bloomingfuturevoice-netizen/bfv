import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import projectData from '../projectData';
import { VOLUNTEER_FORM_URL } from './constants';

const ProjectDetail = () => {
  const { projectId } = useParams();
  const navigate = useNavigate();

  const project = projectData[projectId];

  if (!project) {
    return (
      <div className="project-not-found">
        <h2>Project Not Found</h2>
        <button onClick={() => navigate('/')}>Back to Home</button>
      </div>
    );
  }

  const handleVolunteerClick = () => {
    window.open(VOLUNTEER_FORM_URL, '_blank', 'noopener,noreferrer');
  };

  const handleDonateClick = () => {
    navigate('/donate');
  };

  return (
    <div className="project-detail">
      <div className="project-hero" style={{backgroundImage: `url(${project.image})`}}>
        <div className="project-hero-content">
          <h1>{project.title}</h1>
          <p>{project.description}</p>
        </div>
      </div>

      <div className="project-content">
        <div className="container">
          <button className="back-btn" onClick={() => navigate('/')}>
            ← Back to Projects
          </button>

          <div className="project-info">
            <div className="project-description">
              <h2>About the Project</h2>
              <p>{project.fullDescription}</p>
            </div>

            <div className="project-objectives">
              <h2>What We Provide</h2>
              <ul>
                {project.objectives.map((objective, index) => (
                  <li key={index}>{objective}</li>
                ))}
              </ul>
            </div>

            <div className="project-impact">
              <h2>Impact</h2>
              <p>{project.impact}</p>
            </div>

            <div className="project-gallery">
              <h2>Project Gallery</h2>
              <div className="gallery-grid">
                {project.gallery.map((image, index) => (
                  <div key={index} className="gallery-item">
                    <img 
                      src={image} 
                      alt={`${project.title} ${index + 1}`}
                      onError={(e) => {
                        e.target.src = 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80';
                      }}
                    />
                  </div>
                ))}
              </div>
            </div>

            <div className="project-cta">
              <h2>Want to Support This Project?</h2>
              <p>Join us in making a difference. Volunteer or donate to support our initiatives.</p>
              <div className="cta-buttons">
                <button 
                  onClick={handleVolunteerClick}
                  className="volunteer-btn"
                >
                  Become a Volunteer
                </button>
                <button 
                  onClick={handleDonateClick}
                  className="donate-btn"
                >
                  Donate Now
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectDetail;