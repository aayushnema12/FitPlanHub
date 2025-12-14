import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

const Footer = () => {
    return (
        <footer className="site-footer">
            <div className="footer-content">
                <div className="footer-section brand">
                    <h3><img src="/favicon.svg" alt="F" className="navbar-logo" />  FitPlanHub</h3>
                    <p>Transform your life with expert guidance.</p>
                </div>

                <div className="footer-section links">
                    <h4>Quick Links</h4>
                    <ul>
                        <li><Link to="/">Home</Link></li>
                        <li><Link to="/trainers">Trainers</Link></li>
                        <li><Link to="/health-guide">Health Guide</Link></li>
                    </ul>
                </div>

                <div className="footer-section social">
                    <h4>Connect With Us</h4>
                    <div className="social-icons">
                        <a href="#" className="social-icon">🐦 Twitter</a>
                        <a href="#" className="social-icon">📘 Facebook</a>
                        <a href="#" className="social-icon">📸 Instagram</a>
                        <a href="#" className="social-icon">💼 LinkedIn</a>
                    </div>
                </div>
            </div>

            <div className="footer-bottom">
                <p>&copy; 2025 FitPlanHub. All rights reserved.</p>
            </div>
        </footer>
    );
};

export default Footer;
