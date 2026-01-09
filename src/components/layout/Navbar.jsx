import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { MapPin, HelpCircle } from 'lucide-react';
import Button from '../common/Button';
import UserGuideModal from '../common/UserGuideModal';
import './Navbar.css';

import { useAuth } from '../../context/AuthContext';
import { CircleUser, LogOut, Menu, X } from 'lucide-react';

const Navbar = () => {
    const [showGuide, setShowGuide] = useState(false);
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const { user, logout } = useAuth();

    const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

    return (
        <nav className="navbar">
            <div className="container navbar-container">
                <Link to="/" className="navbar-logo">
                    <div className="logo-icon">
                        <MapPin size={24} color="white" />
                    </div>
                    <span className="logo-text">SafarFlow</span>
                </Link>

                <div className="navbar-links">
                    <button className="nav-link-btn" onClick={() => setShowGuide(true)}>
                        <HelpCircle size={18} className="mr-1" /> Guide
                    </button>
                    <Link to="/" className="nav-link">Home</Link>
                    <Link to="/plans" className="nav-link">My Trips</Link>

                    {user ? (
                        <div className="flex items-center gap-4">
                            <span className="text-sm font-semibold flex items-center gap-2">
                                <CircleUser size={18} className="text-primary" />
                                Hi, {(user.displayName || user.email || 'Traveler').split(' ')[0]}
                            </span>
                            <button
                                onClick={logout}
                                className="flex items-center text-sm text-red-600 hover:text-red-700 font-medium"
                            >
                                <LogOut size={16} className="mr-1" /> Logout
                            </button>
                        </div>
                    ) : (
                        <Link to="/auth">
                            <Button variant="primary" size="sm">Sign In</Button>
                        </Link>
                    )}
                </div>

                {/* Mobile Menu Button */}
                <button className="mobile-menu-btn" onClick={toggleMenu}>
                    {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
            </div>

            {/* Mobile Menu Overlay */}
            <div className={`mobile-menu ${isMenuOpen ? 'active' : ''}`}>
                <div className="mobile-menu-container">
                    <button className="nav-link-btn mobile-link" onClick={() => { setShowGuide(true); setIsMenuOpen(false); }}>
                        <HelpCircle size={18} className="mr-1" /> Guide
                    </button>
                    <Link to="/" className="nav-link mobile-link" onClick={() => setIsMenuOpen(false)}>Home</Link>
                    <Link to="/plans" className="nav-link mobile-link" onClick={() => setIsMenuOpen(false)}>My Trips</Link>

                    {user ? (
                        <>
                            <div className="mobile-user-info">
                                <CircleUser size={18} className="text-primary" />
                                <span className="font-semibold">
                                    {(user.displayName || user.email || 'Traveler').split(' ')[0]}
                                </span>
                            </div>
                            <button
                                onClick={() => { logout(); setIsMenuOpen(false); }}
                                className="nav-link mobile-link text-red-600"
                            >
                                <LogOut size={16} className="mr-1" /> Logout
                            </button>
                        </>
                    ) : (
                        <Link to="/auth" onClick={() => setIsMenuOpen(false)} className="mobile-auth-btn">
                            <Button variant="primary" size="sm" className="w-full">Sign In</Button>
                        </Link>
                    )}
                </div>
            </div>

            <UserGuideModal isOpen={showGuide} onClose={() => setShowGuide(false)} />
        </nav >
    );
};

export default Navbar;
