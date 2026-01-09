import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Circle, MapPin, Bus, Train, Phone, User, CloudLightning, Check, Star } from 'lucide-react';
import HotelRecommendation from './HotelRecommendation';
import FareBreakdown from './FareBreakdown';
import Toast from '../common/Toast';
import { saveTripToFirestore } from '../../utils/storage';
import './JourneyDetails.css';

const ICON_MAP = {
    'Cab': <div className="icon-wrapper bg-blue-100 text-blue-600"><Phone size={16} /></div>,
    'Auto': <div className="icon-wrapper bg-yellow-100 text-yellow-600"><User size={16} /></div>,
    'Train': <div className="icon-wrapper bg-indigo-100 text-primary"><Train size={16} /></div>,
    'Bus': <div className="icon-wrapper bg-red-100 text-red-600"><Bus size={16} /></div>,
    'Metro': <div className="icon-wrapper bg-purple-100 text-purple-600"><Train size={16} /></div>,
    'Walk': <div className="icon-wrapper bg-gray-100 text-gray-600"><User size={16} /></div>
};

const JourneyDetails = ({ journey, isCompleted, bookedHotel }) => {
    const { segments, totalCost } = journey;
    const [showToast, setShowToast] = useState(false);
    const navigate = useNavigate();

    const handleSave = async () => {
        try {
            // Construct a wrapper that MyTripsPage expects
            const tripToSave = {
                ...journey,
                from: journey.segments[0].from,
                to: journey.segments[journey.segments.length - 1].to,
                date: new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }), // e.g. 12 Oct 2025
                cost: journey.totalCost,
                duration: `${Math.floor(journey.totalDurationmins / 60)}h ${journey.totalDurationmins % 60}m`,
                status: 'Saved',
                type: 'upcoming',
                fullDetails: journey // Modal expects this
            };

            // Use Firestore if possible
            await saveTripToFirestore(tripToSave);
            setShowToast(true);
        } catch (error) {
            console.error("Failed to save trip", error);
            // Optionally show error toast here
        }
    };

    const handleBook = () => {
        navigate('/booking', { state: { journey } });
    };

    return (
        <div className="journey-details">
            <div className="details-section">
                <h4 className="details-title">Timeline</h4>
                <div className="timeline">
                    {segments.map((seg, index) => (
                        <div key={index} className="timeline-item">
                            <div className="timeline-left">
                                {ICON_MAP[seg.mode] || ICON_MAP['Walk']}
                                {index < segments.length - 1 && <div className="timeline-line"></div>}
                            </div>
                            <div className="timeline-content">
                                <div className="timeline-header">
                                    <span className="font-semibold">{seg.mode}</span>
                                    <span className="text-sm text-muted">
                                        {seg.distance}km • {seg.duration} mins
                                    </span>
                                </div>
                                <div className="timeline-route">
                                    {seg.from} <span className="arrow">→</span> {seg.to}
                                </div>
                                {seg.vehicle && (
                                    <div className="timeline-extra">
                                        <span className="badge-mini">{seg.vehicle}</span>
                                    </div>
                                )}
                            </div>
                            <div className="timeline-cost">
                                ₹{Math.round(seg.cost)}
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <div className="details-section">
                <FareBreakdown segments={segments} totalCost={totalCost} />
            </div>

            {bookedHotel && (
                <div className="hotel-section animate-fade-in">
                    <h4 className="hotel-title title-display mb-4">Your Booked Stay</h4>
                    <div className="hotel-card glass-panel" style={{ maxWidth: '400px' }}>
                        <div className="hotel-info">
                            <h5 className="hotel-name font-bold text-lg">{bookedHotel.name}</h5>
                            <div className="hotel-meta flex gap-2 text-sm text-muted mb-2">
                                <span className="hotel-rating flex items-center gap-1 text-yellow-600 font-bold"><Star size={12} fill="currentColor" /> {bookedHotel.rating}</span>
                                <span className="hotel-dist">• {bookedHotel.dist}</span>
                            </div>
                            <div className="hotel-price mb-2">
                                <span className="text-xl font-bold text-primary">₹{bookedHotel.price}</span>
                                <span className="text-xs text-muted">/night</span>
                            </div>
                            <div className="text-sm text-green-600 font-bold flex items-center gap-1">
                                <Check size={16} /> Booking Confirmed
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Passenger Details Section */}
            {journey.bookingDetails?.user && (
                <div className="details-section animate-fade-in mt-6">
                    <h4 className="details-title">Passenger Details</h4>
                    <div className="glass-panel p-4 flex flex-col gap-2 bg-blue-50/50 border-blue-100">
                        <div className="flex items-center gap-2">
                            <span className="font-semibold text-gray-700 w-16">Name:</span>
                            <span className="font-bold text-lg text-primary capitalize">{journey.bookingDetails.user.name}</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <span className="font-semibold text-gray-700 w-16">Email:</span>
                            <span>{journey.bookingDetails.user.email}</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <span className="font-semibold text-gray-700 w-16">Phone:</span>
                            <span>{journey.bookingDetails.user.phone}</span>
                        </div>
                        <div className="flex items-center gap-2 mt-2 pt-2 border-t border-blue-100">
                            <span className="font-semibold text-gray-700 w-16">Paid:</span>
                            <span className="font-bold text-green-600">₹{journey.bookingDetails.totalPaid}</span>
                            <span className="text-xs text-muted">({journey.bookingDetails.paymentMethod})</span>
                        </div>
                    </div>
                </div>
            )}

            {!isCompleted && !bookedHotel && (
                <>
                    <div className="details-actions">
                        <button className="book-btn outline mr-2" onClick={handleSave}>Save Plan</button>
                        <button className="book-btn" onClick={handleBook}>Proceed to Book</button>
                    </div>

                    <HotelRecommendation destination={journey.segments[journey.segments.length - 1].to} />
                </>
            )}

            {showToast && (
                <Toast
                    message="Plan saved successfully to My Trips!"
                    onClose={() => setShowToast(false)}
                />
            )}
        </div>
    );
};

export default JourneyDetails;
