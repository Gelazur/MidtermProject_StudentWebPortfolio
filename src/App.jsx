import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link, Outlet } from 'react-router-dom';
import Home from './Home';
import AboutMe from './AboutMe';
import InterestsGoals from './InterestsGoals';
import Achievements from './Achievements';
import TechnicalSkills from './TechnicalSkills';
import Skills from './Skills';
import Projects from './Projects';
import Reflection from './Reflection';

function Layout() {
  return (
    <>
      <nav className="nav">
        <div className="nav-container">
          <Link to="/" className="nav-link">Home</Link>
          <Link to="/about" className="nav-link">About Me</Link>
          <Link to="/interests" className="nav-link">Interests & Goals</Link>
          <Link to="/achievements" className="nav-link">Achievements</Link>
          <Link to="/technical-skills" className="nav-link">Technical Skills</Link>
          <Link to="/skills" className="nav-link">Skills</Link>
          <Link to="/projects" className="nav-link">Projects</Link>
          <Link to="/reflection" className="nav-link">Reflection</Link>
        </div>
      </nav>
      <Outlet />
    </>
  );
}

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<AboutMe />} />
          <Route path="interests" element={<InterestsGoals />} />
          <Route path="achievements" element={<Achievements />} />
          <Route path="technical-skills" element={<TechnicalSkills />} />
          <Route path="skills" element={<Skills />} />
          <Route path="projects" element={<Projects />} />
          <Route path="reflection" element={<Reflection />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;