import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../components/layout/Layout';
import Card from '../components/common/Card';
import Button from '../components/common/Button';
import Input from '../components/common/Input';
import { Search, MapPin, Calendar, Clock, ArrowRight } from 'lucide-react';
import { HOW_IT_WORKS, FEATURES, TESTIMONIALS } from '../utils/landingData';
import './LandingPage.css';

const LandingPage = () => {
    const [searchParams, setSearchParams] = useState({
        origin: '',
        destination: '',
        date: '',
        time: ''
    });
    const navigate = useNavigate();

    const handleSearch = (e) => {
        e.preventDefault();
        navigate('/results', { state: searchParams });
    };

    const handleUseLocation = () => {
        if (navigator.geolocation) {
            // enhancing the UX with a "loading" state could be good, but keeping it simple for now
            const originalText = searchParams.origin;
            setSearchParams({ ...searchParams, origin: 'Locating...' });

            navigator.geolocation.getCurrentPosition(
                (position) => {
                    // In a real app, we'd use a reverse geocoding API here
                    // For now, we'll simulate it after a brief delay
                    setTimeout(() => {
                        setSearchParams(prev => ({ ...prev, origin: 'Current Location (Mumbai)' }));
                    }, 800);
                },
                (error) => {
                    console.error("Error getting location:", error);
                    alert("Could not access location. Please enter manually.");
                    setSearchParams(prev => ({ ...prev, origin: '' }));
                }
            );
        } else {
            alert("Geolocation is not supported by this browser.");
        }
    };

    return (
        <Layout>
            {/* 1. Hero Section */}
            <section className="hero-section">
                <div className="hero-bg-glow"></div>
                <div className="container hero-container">
                    <div className="hero-content animate-slide-up">
                        <h1 className="hero-title title-display">
                            Travel Smart. <br />
                            <span className="text-gradient">Door-to-Door.</span>
                        </h1>
                        <p className="hero-subtitle">
                            India's first multimodal journey planner. We combine Bus, Train, Metro, and Cabs to give you the perfect route.
                        </p>
                    </div>

                    <Card className="search-card glass-panel animate-fade-in" padding="lg">
                        <form onSubmit={handleSearch} className="search-form">
                            <div className="search-grid">
                                <div className="input-group relative">
                                    <div className="flex justify-between items-center mb-1">
                                        <label className="input-label">Origin</label>
                                        <button
                                            type="button"
                                            onClick={handleUseLocation}
                                            className="text-xs text-primary font-semibold hover:underline flex items-center gap-1"
                                        >
                                            <MapPin size={12} /> Use Current Location
                                        </button>
                                    </div>
                                    <div className="relative">
                                        <Input
                                            placeholder="e.g. IIT Bombay, Mumbai"
                                            value={searchParams.origin}
                                            onChange={(e) => setSearchParams({ ...searchParams, origin: e.target.value })}
                                            required
                                            icon={<MapPin size={16} />}
                                            className="w-full"
                                        />
                                    </div>
                                </div>
                                <Input
                                    label="Destination"
                                    placeholder="e.g. Phoenix Mall, Pune"
                                    value={searchParams.destination}
                                    onChange={(e) => setSearchParams({ ...searchParams, destination: e.target.value })}
                                    required
                                    icon={<MapPin size={16} />}
                                />
                                <Input
                                    label="Date"
                                    type="date"
                                    value={searchParams.date}
                                    onChange={(e) => setSearchParams({ ...searchParams, date: e.target.value })}
                                    required
                                    icon={<Calendar size={16} />}
                                />
                                <div className="input-group">
                                    <label className="input-label">Time</label>
                                    <div className="relative">
                                        <select
                                            className="input-field appearance-none bg-white"
                                            value={searchParams.time}
                                            onChange={(e) => setSearchParams({ ...searchParams, time: e.target.value })}
                                            style={{ backgroundImage: 'none' }} // Remove default arrow if needed or keep standard
                                        >
                                            <option value="">Select Time</option>
                                            {/* Morning Slots */}
                                            <optgroup label="Morning">
                                                <option value="06:00">06:00 AM</option>
                                                <option value="07:00">07:00 AM</option>
                                                <option value="08:00">08:00 AM</option>
                                                <option value="09:00">09:00 AM</option>
                                                <option value="10:00">10:00 AM</option>
                                                <option value="11:00">11:00 AM</option>
                                            </optgroup>
                                            {/* Afternoon/Evening Slots */}
                                            <optgroup label="Afternoon/Evening">
                                                <option value="12:00">12:00 PM</option>
                                                <option value="13:00">01:00 PM</option>
                                                <option value="14:00">02:00 PM</option>
                                                <option value="15:00">03:00 PM</option>
                                                <option value="16:00">04:00 PM</option>
                                                <option value="17:00">05:00 PM</option>
                                                <option value="18:00">06:00 PM</option>
                                                <option value="19:00">07:00 PM</option>
                                                <option value="20:00">08:00 PM</option>
                                                <option value="21:00">09:00 PM</option>
                                            </optgroup>
                                        </select>
                                        <div className="absolute right-3 top-3 text-gray-400 pointer-events-none">
                                            <Clock size={16} />
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="search-actions">
                                <Button type="submit" variant="primary" size="lg" className="search-btn pulse-on-hover">
                                    <Search size={20} className="mr-2" />
                                    Find My Best Route
                                </Button>
                            </div>
                        </form>
                    </Card>
                </div>
            </section>

            {/* 2. How It Works - Glass Cards */}
            <section className="section bg-glass">
                <div className="container">
                    <div className="section-header text-center mb-12">
                        <h2 className="section-title title-display">How SafarFlow Works</h2>
                        <p className="section-desc">From your doorstep to your destination in 3 steps.</p>
                    </div>
                    <div className="grid-3">
                        {HOW_IT_WORKS.map((item, idx) => (
                            <div key={idx} className="feature-card glass-panel text-center">
                                <div className="icon-circle mb-4">
                                    <item.icon size={32} color="var(--primary)" />
                                </div>
                                <h3 className="font-bold text-lg mb-2">{item.title}</h3>
                                <p className="text-muted">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* 3. Why Choose Us - Bento Grid Style */}
            <section className="section">
                <div className="container">
                    <div className="section-header text-center mb-12">
                        <h2 className="section-title title-display">Why Choose SafarFlow?</h2>
                    </div>
                    <div className="grid-3">
                        {FEATURES.map((item, idx) => (
                            <div key={idx} className="bento-card">
                                <div className="bento-icon"><item.icon size={24} /></div>
                                <div>
                                    <h4 className="font-bold">{item.title}</h4>
                                    <p className="text-sm text-muted">{item.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* 4. Popular Routes (Static) */}
            <section className="section bg-dark text-white">
                <div className="container">
                    <h2 className="section-title title-display mb-8">Popular Routes</h2>
                    <div className="routes-scroll">
                        {['Mumbai → Pune', 'Delhi → Jaipur', 'Bangalore → Mysore', 'Chennai → Pondicherry'].map(route => (
                            <div key={route} className="route-pill glass-panel">{route}</div>
                        ))}
                    </div>
                </div>
            </section>

            {/* 5. Testimonials */}
            <section className="section">
                <div className="container">
                    <h2 className="section-title title-display text-center mb-12">Loved by Travelers</h2>
                    <div className="grid-3">
                        {TESTIMONIALS.map((t, i) => (
                            <div key={i} className="quote-card glass-panel">
                                <p className="italic mb-4">"{t.text}"</p>
                                <div className="flex items-center gap-2">
                                    <div className="avatar-circle">{t.name[0]}</div>
                                    <div>
                                        <div className="font-bold">{t.name}</div>
                                        <div className="text-xs text-muted upper">{t.role}</div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* 6. CTA Section */}
            <section className="section cta-section">
                <div className="container text-center">
                    <h2 className="title-display text-3xl mb-4">Ready to Travel Smart?</h2>
                    <p className="mb-8 max-w-md mx-auto">Join thousands of users saving time and money on intercity travel.</p>
                    <Button variant="secondary" size="lg" onClick={() => window.scrollTo(0, 0)}>Start Planning Now <ArrowRight size={16} className="ml-2" /></Button>
                </div>
            </section>
        </Layout>
    );
};

export default LandingPage;
