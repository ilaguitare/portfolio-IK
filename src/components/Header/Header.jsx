import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Header.css';

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const creationPages = [
    { name: 'CV', path: '/creation/cv' },
    { name: 'Réseaux Sociaux', path: '/creation/social' },
    { name: 'Posters', path: '/creation/poster' },
    { name: 'Présentations', path: '/creation/presentation' }
  ];

  const mainNavItems = [
    { name: 'Accueil', path: '/' },
    { 
      name: 'Créations', 
      path: '/creations',
      dropdown: creationPages
    },
    { name: 'Contact', path: '/contact' }
  ];

  const closeMenu = () => {
    setIsOpen(false);
    setActiveDropdown(null);
  };

  const toggleDropdown = (itemName) => {
    if (window.innerWidth <= 768) {
      setActiveDropdown(activeDropdown === itemName ? null : itemName);
    }
  };

  const isActivePath = (path) => {
    return location.pathname === path;
  };

  const isActiveDropdownPath = (dropdown) => {
    return dropdown?.some(item => location.pathname === item.path);
  };

  return (
    <>
      <nav className={`header ${isScrolled ? 'scrolled' : ''}`}>
        <div className="header-container">
          
          {/* Logo - Option 1 : Votre logo avec style amélioré */}
          <Link to="/" className="header-logo" onClick={closeMenu}>
            <img src="/logo.png" alt="Logo Ithar" className="header-logo-img" />
            <span className="header-brand">Ithar</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="header-menu desktop-only">
            {mainNavItems.map((item) => (
              <div 
                key={item.name} 
                className="header-item-wrapper"
                onMouseEnter={() => setActiveDropdown(item.dropdown ? item.name : null)}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                {item.dropdown ? (
                  <div className="dropdown-container">
                    <Link
                      to={item.path}
                      className={`header-link dropdown-trigger ${
                        isActivePath(item.path) || isActiveDropdownPath(item.dropdown) ? 'active' : ''
                      }`}
                      onClick={closeMenu}
                    >
                      {item.name}
                      <span className="dropdown-arrow">⌄</span>
                    </Link>
                    
                    {/* Dropdown Menu */}
                    <div className={`dropdown-menu ${activeDropdown === item.name ? 'show' : ''}`}>
                      {item.dropdown.map((dropdownItem) => (
                        <Link
                          key={dropdownItem.name}
                          to={dropdownItem.path}
                          className={`dropdown-link ${isActivePath(dropdownItem.path) ? 'active' : ''}`}
                          onClick={closeMenu}
                        >
                          {dropdownItem.name}
                        </Link>
                      ))}
                    </div>
                  </div>
                ) : (
                  <Link
                    to={item.path}
                    className={`header-link ${isActivePath(item.path) ? 'active' : ''}`}
                    onClick={closeMenu}
                  >
                    {item.name}
                  </Link>
                )}
              </div>
            ))}
            
            {/* CTA Button */}
            <Link to="/contact" className="header-cta" onClick={closeMenu}>
              Projet ?
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            className="mobile-menu-button mobile-only"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            <span className={`hamburger ${isOpen ? 'open' : ''}`}>
              <span></span>
              <span></span>
              <span></span>
            </span>
          </button>
        </div>

        {/* Mobile Navigation */}
        <div className={`mobile-menu ${isOpen ? 'open' : ''}`}>
          <div className="mobile-menu-content">
            {mainNavItems.map((item) => (
              <div key={item.name} className="mobile-menu-item">
                {item.dropdown ? (
                  <div>
                    <button
                      className={`mobile-menu-link dropdown-trigger ${
                        isActivePath(item.path) || isActiveDropdownPath(item.dropdown) ? 'active' : ''
                      }`}
                      onClick={() => toggleDropdown(item.name)}
                    >
                      {item.name}
                      <span className={`dropdown-arrow ${activeDropdown === item.name ? 'open' : ''}`}>
                        ⌄
                      </span>
                    </button>
                    
                    <div className={`mobile-dropdown ${activeDropdown === item.name ? 'show' : ''}`}>
                      {item.dropdown.map((dropdownItem) => (
                        <Link
                          key={dropdownItem.name}
                          to={dropdownItem.path}
                          className={`mobile-dropdown-link ${isActivePath(dropdownItem.path) ? 'active' : ''}`}
                          onClick={closeMenu}
                        >
                          {dropdownItem.name}
                        </Link>
                      ))}
                    </div>
                  </div>
                ) : (
                  <Link
                    to={item.path}
                    className={`mobile-menu-link ${isActivePath(item.path) ? 'active' : ''}`}
                    onClick={closeMenu}
                  >
                    {item.name}
                  </Link>
                )}
              </div>
            ))}
          </div>
        </div>
      </nav>

      {/* Spacer for fixed header */}
      <div className="header-spacer"></div>
    </>
  );
};

export default Header;