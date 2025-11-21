import React from 'react';
import { useNavigate } from 'react-router-dom';

const VolunteerForm = () => {
  const navigate = useNavigate();

  React.useEffect(() => {
    // Redirect to Google Form when component mounts
    window.open('https://docs.google.com/forms/d/e/1FAIpQLSeuj4vK2d1o4jHTKkYbklLNT2J98RYZl0BIs3ziZ8VAaTtMrg/viewform?usp=sharing&ouid=108040299765456335902', '_blank');
    navigate('/'); // Redirect back to home
  }, [navigate]);

  return (
    <div className="volunteer-page">
      <section className="volunteer-hero">
        <div className="volunteer-hero-content">
          <h1>Redirecting to Volunteer Form...</h1>
          <p>Please wait while we redirect you to our volunteer application form.</p>
        </div>
      </section>
    </div>
  );
};

export default VolunteerForm;