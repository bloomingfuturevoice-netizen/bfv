import React from 'react';
import { VOLUNTEER_FORM_URL } from './constants';

const Hero = () => {
  const handleJoinMission = () => {
    // Redirect to Google Form
    window.open(VOLUNTEER_FORM_URL, '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="home" className="hero">
      <div className="hero-content">
        <h1>Together We Can Make a Difference</h1>
        <p>Empowering communities, transforming lives, and building a better future for all</p>
        <button onClick={handleJoinMission} className="cta-button">Join Our Mission</button>
      </div>
    </section>
  );
};

export default Hero;