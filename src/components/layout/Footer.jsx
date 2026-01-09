import React from 'react';
import './Footer.css';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="container footer-container">
                <div className="footer-section">
                    <h3 className="footer-title">SafarFlow</h3>
                    <p className="footer-text">Seamless door-to-door intercity travel planning for India.</p>
                </div>
                <div className="footer-section">
                    <p className="footer-copyright">&copy; {new Date().getFullYear()} SafarFlow. Hackathon Project.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
