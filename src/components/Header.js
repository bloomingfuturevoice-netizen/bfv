import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { VOLUNTEER_FORM_URL } from './constants';

const Header = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogoClick = () => {
    navigate('/');
  };

  const handleNavClick = (path) => {
    if (path === '/') {
      navigate('/');
      window.scrollTo(0, 0);
    } else if (path === '/volunteer') {
      window.open(VOLUNTEER_FORM_URL, '_blank', 'noopener,noreferrer');
    } else {
      navigate(path);
    }
  };

  const handleSectionClick = (sectionId) => {
    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        const element = document.getElementById(sectionId);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    } else {
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <header className="header">
      <nav className="navbar">
        {/* ✅ Single logo/title block */}
        <div className="logo" onClick={handleLogoClick} style={{ cursor: 'pointer' }}>
          
        </div>
        <ul className="nav-links">
          <li><a href="#home" onClick={(e) => { e.preventDefault(); handleSectionClick('home'); }}>Home</a></li>
          <li><a href="#about" onClick={(e) => { e.preventDefault(); handleSectionClick('about'); }}>About</a></li>
          <li><a href="#projects" onClick={(e) => { e.preventDefault(); handleSectionClick('projects'); }}>Projects</a></li>
          <li><a href="/volunteer" onClick={(e) => { e.preventDefault(); handleNavClick('/volunteer'); }}>Volunteer</a></li>
          <li><a href="/donate" onClick={(e) => { e.preventDefault(); handleNavClick('/donate'); }} className="donate-nav-btn">Donate</a></li>
          <li><a href="/contact" onClick={(e) => { e.preventDefault(); handleNavClick('/contact'); }}>Contact</a></li>
        </ul>
      </nav>
    </header>
  );
};

export default Header;