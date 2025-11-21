import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import VolunteerForm from './components/VolunteerForm';
import Footer from './components/Footer';
import ProjectDetail from './components/ProjectDetail';
import Donate from './components/Donate';
import Contact from './components/Contact';

function App() {
  return (
    <Router>
      <div className="App">
        <Header />
        <main>
          <Routes>
            <Route path="/" element={
              <>
                <Hero />
                <About />
                <Projects />
              </>
            } />
            <Route path="/project/:projectId" element={<ProjectDetail />} />
            <Route path="/volunteer" element={<VolunteerForm />} />
            <Route path="/donate" element={<Donate />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;