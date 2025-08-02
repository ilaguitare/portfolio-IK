// src/components/Header.jsx
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './Header.css';

const Header = () => {
  const [showDropdown, setShowDropdown] = useState(false);

  return (
    <header>
      <div className="logo">
        <Link to="/">
          <img src="/pictures/logo.png" alt="Logo" />
        </Link>
      </div>

      <nav>
        <ul>
          <li><Link to="/">Accueil</Link></li>

          <li
            className="dropdown"
            onMouseEnter={() => setShowDropdown(true)}
            onMouseLeave={() => setShowDropdown(false)}
          >
            <span>Création</span>
            {showDropdown && (
              <ul className="dropdown-menu">
                <li><Link to="/creation/cv">CV</Link></li>
                <li><Link to="/creation/social">Social Media Post</Link></li>
                <li><Link to="/creation/poster">Poster Design</Link></li>
                <li><Link to="/creation/presentation">Presentation Design</Link></li>
              </ul>
            )}
          </li>

          <li><Link to="/contact">Contact</Link></li>
        </ul>
      </nav>
    </header>
  );
};

export default Header;
