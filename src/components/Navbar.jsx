import React from 'react';
import { Link } from 'react-router-dom';
import './navbar.css';

const Navbar = () => {
  return (
    <nav className="navbar">
      {/* Container for the navigation headings */}
      <ul className="nav-list">
        
        {/* 1. Link to Home */}
        <li className="nav-item">
          <Link to="/">Home</Link>
        </li>

        {/* 2. Link to About Me (Heading text is 'RAJ' as requested) */}
        <li className="nav-item">
          <Link to="/about">RAJ</Link>
        </li>

        {/* 3. Link to Scroll Down (Hash is not fixed yet) */}
        <li className="nav-item">
          <a href="#scroll-target">Scroll Down</a>
        </li>

      </ul>
    </nav>
  );
};

export default Navbar;