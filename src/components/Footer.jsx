import React from "react";
import { Link } from "react-router-dom";
import { FaInstagram, FaFacebook } from "react-icons/fa";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-left">
        <img src="/pictures/logo.png" alt="Logo Ithar" className="footer-logo" />
        <span className="footer-brand">Ithar</span>
      </div>

      <div className="footer-center">
        <a href="https://www.instagram.com/tonprofil" target="_blank" rel="noreferrer" className="footer-icon">
          <FaInstagram />
        </a>
        <a href="https://www.facebook.com/tonprofil" target="_blank" rel="noreferrer" className="footer-icon">
          <FaFacebook />
        </a>
      </div>

      <div className="footer-right">
        <Link to="/contact" className="footer-link">Contact</Link>
        <a href="mailto:contact@ithar.com" className="footer-link">contact@ithar.com</a>
        <Link to="/mentions-legales" className="footer-link">Mentions légales / CGU</Link>
      </div>
    </footer>
  );
};

export default Footer;
