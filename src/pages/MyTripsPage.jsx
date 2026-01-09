import React, { useState } from 'react';
import Layout from '../components/layout/Layout';
import { MapPin, Calendar, ArrowRight, Clock, X } from 'lucide-react';
import JourneyDetails from '../components/journey/JourneyDetails';
import './MyTripsPage.css';

import { getUserTrips } from '../utils/storage';
import { useAuth } from '../context/AuthContext';

const MyTripsPage = () => {
    const [selectedTrip, setSelectedTrip] = useState(null);
    const [activeTab, setActiveTab] = useState('upcoming'); // 'upcoming' or 'completed'
    const [storedTrips, setStoredTrips] = useState([]);
    const [loading, setLoading] = useState(true);
    const { user } = useAuth(); // Re-fetch on auth change

    React.useEffect(() => {
        const fetchTrips = async () => {
            setLoading(true);
            const trips = await getUserTrips();
            setStoredTrips(trips);
            setLoading(false);
        };
        fetchTrips();
    }, [user]);

    // Mock saved trips + Stored trips
    const allTrips = [
        ...storedTrips,
        // Upcoming Mock
        {
            id: 1,
            from: 'Mumbai',
            to: 'Pune',
            date: '2026-01-15',
            cost: 292,
            status: 'Upcoming',
            duration: '3h 15m',
            type: 'upcoming',
            fullDetails: {
                totalCost: 292,
                segments: [
                    { type: 'first_mile', mode: 'Auto', from: 'Home', to: 'Dadar Station', duration: 15, cost: 45, distance: 3 },
                    { type: 'main', mode: 'Train', vehicle: 'Deccan Queen', from: 'Dadar Station', to: 'Pune Station', duration: 165, cost: 230, distance: 150 },
                    { type: 'last_mile', mode: 'Cab', from: 'Pune Station', to: 'Phoenix Mall', duration: 25, cost: 17, distance: 5 }
                ]
            }
        },
        // Completed Mock
        {
            id: 3,
            from: 'Bangalore',
            to: 'Mysore',
            date: '2025-11-20',
            cost: 450,
            status: 'Completed',
            duration: '2h 10m',
            type: 'completed',
            bookedHotel: {
                name: 'Royal Palace Stay',
                rating: 4.5,
                price: 1800,
                dist: '0.5km from Palace'
            },
            fullDetails: {
                totalCost: 450,
                segments: [
                    { type: 'first_mile', mode: 'Cab', from: 'Indiranagar', to: 'KSR Station', duration: 40, cost: 200, distance: 10 },
                    { type: 'main', mode: 'Train', vehicle: 'Vande Bharat', from: 'KSR Station', to: 'Mysore Jn', duration: 120, cost: 500, distance: 140 },
                    { type: 'last_mile', mode: 'Auto', from: 'Mysore Jn', to: 'Palace', duration: 15, cost: 50, distance: 3 }
                ]
            }
        }
    ];

    const filteredTrips = allTrips.filter(trip => trip.type === activeTab);

    return (
        <Layout>
            <div className="container section">
                <div className="flex justify-between items-center mb-8">
                    <h1 className="title-display text-3xl">My Trips</h1>
                    <div className="tabs-container">
                        <button
                            className={`tab-btn ${activeTab === 'upcoming' ? 'active' : ''}`}
                            onClick={() => setActiveTab('upcoming')}
                        >
                            Upcoming & Saved
                        </button>
                        <button
                            className={`tab-btn ${activeTab === 'completed' ? 'active' : ''}`}
                            onClick={() => setActiveTab('completed')}
                        >
                            Completed
                        </button>
                    </div>
                </div>

                <div className="trips-grid">
                    {filteredTrips.length > 0 ? (
                        filteredTrips.map(trip => {
                            // Safety checks to prevent blank screen crashes
                            const fromCity = trip.from || trip.segments?.[0]?.from || 'Unknown';
                            const toCity = trip.to || trip.segments?.[trip.segments.length - 1]?.to || 'Unknown';
                            const date = trip.date || 'Flexible Date';
                            const duration = trip.duration || (trip.totalDurationmins ? `${Math.floor(trip.totalDurationmins / 60)}h ${trip.totalDurationmins % 60}m` : 'N/A');
                            const displayCost = trip.cost || trip.totalCost || 0;

                            return (
                                <div key={trip.id} className="trip-ticket glass-panel animate-slide-up">
                                    <div className="ticket-left">
                                        <div className="ticket-route">
                                            <div className="city-code">{fromCity.substring(0, 3).toUpperCase()}</div>
                                            <div className="route-arrow">
                                                <span className="duration-label">{duration}</span>
                                                <div className="arrow-line">────────────────</div>
                                                <ArrowRight size={14} className="arrow-head" />
                                            </div>
                                            <div className="city-code">{toCity.substring(0, 3).toUpperCase()}</div>
                                        </div>
                                        <div className="ticket-meta">
                                            <span className="ticket-date"><Calendar size={14} className="mr-1" /> {date}</span>
                                            <span className={`status-badge ${trip.status ? trip.status.toLowerCase() : 'saved'}`}>{trip.status || 'Saved'}</span>
                                        </div>
                                    </div>

                                    <div className="ticket-divider"></div>

                                    <div className="ticket-right">
                                        <div className="ticket-price">
                                            <span className="label">Total</span>
                                            <span className="value">₹{displayCost}</span>
                                        </div>
                                        <button
                                            className="view-btn"
                                            onClick={() => setSelectedTrip(trip)}
                                        >
                                            View Details
                                        </button>
                                    </div>
                                </div>
                            );
                        })
                    ) : (
                        <div className="col-span-full text-center py-12 text-muted">
                            No {activeTab} trips found.
                        </div>
                    )}
                </div>
            </div>

            {/* Details Modal */}
            {selectedTrip && (
                <div className="modal-overlay animate-fade-in" onClick={() => setSelectedTrip(null)}>
                    <div className="modal-content trip-details-modal animate-slide-up" onClick={e => e.stopPropagation()}>
                        <div className="modal-header">
                            <div>
                                <h2 className="text-xl font-bold">{selectedTrip.from} to {selectedTrip.to}</h2>
                                <p className="text-sm text-muted">{selectedTrip.date}</p>
                            </div>
                            <button className="modal-close-btn" onClick={() => setSelectedTrip(null)}>
                                <X size={24} />
                            </button>
                        </div>
                        <div className="modal-body scroll-y">
                            <JourneyDetails
                                journey={selectedTrip.fullDetails || selectedTrip}
                                isCompleted={selectedTrip.status === 'Completed'}
                                bookedHotel={selectedTrip.bookedHotel}
                            />
                        </div>
                    </div>
                </div>
            )}
        </Layout>
    );
};

export default MyTripsPage;
