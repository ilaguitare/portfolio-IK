import React from "react";
import { Link } from "react-router-dom";
import { FaInstagram, FaFacebook } from "react-icons/fa";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        {/* Logo section - cohérent avec le header */}
        <div className="footer-left">
          <Link to="/" className="footer-logo-link">
            <img src="/logo.png" alt="Logo Ithar" className="footer-logo-img" />
            <span className="footer-brand">Ithar</span>
          </Link>
        </div>

        {/* Réseaux sociaux */}
        <div className="footer-center">
          <div className="footer-social">
            <a 
              href="https://www.instagram.com/tonprofil" 
              target="_blank" 
              rel="noreferrer" 
              className="footer-social-link"
              aria-label="Instagram"
            >
              <FaInstagram />
            </a>
            <a 
              href="https://www.facebook.com/tonprofil" 
              target="_blank" 
              rel="noreferrer" 
              className="footer-social-link"
              aria-label="Facebook"
            >
              <FaFacebook />
            </a>
          </div>
        </div>

        {/* Informations de contact */}
        <div className="footer-right">
          <div className="footer-contact">
            <Link to="/contact" className="footer-link">Contact</Link>
            <a href="mailto:contact@ithar.com" className="footer-link">contact@ithar.com</a>
            <Link to="/mentions-legales" className="footer-link">Mentions légales / CGU</Link>
          </div>
        </div>
      </div>
      
      {/* Copyright */}
      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} Ithar. Tous droits réservés.</p>
      </div>
    </footer>
  );
};

export default Footer;