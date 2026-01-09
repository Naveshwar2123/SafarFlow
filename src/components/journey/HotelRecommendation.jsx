import React from 'react';
import Card from '../common/Card';
import { Star, MapPin } from 'lucide-react';
import './HotelRecommendation.css';

const HOTELS = [
    { id: 'h1', name: 'Station View Hotel', rating: 4.2, price: 1200, dist: '0.5km' },
    { id: 'h2', name: 'City Center Inn', rating: 3.8, price: 850, dist: '1.2km' },
    { id: 'h3', name: 'Luxury Express Stay', rating: 4.8, price: 2500, dist: '0.2km' }
];

const HotelRecommendation = ({ destination }) => {
    const handleViewDeal = (hotelId) => {
        window.location.href = `/hotel/${hotelId}`; // Using direct nav for simplicity or useNavigate
    };

    return (
        <div className="hotel-section animate-fade-in">
            <h4 className="hotel-title title-display mb-4">Need a stay in {destination || 'the city'}?</h4>
            <div className="hotel-grid">
                {HOTELS.map((hotel, idx) => (
                    <div key={idx} className="hotel-card glass-panel">
                        <div className="hotel-image-placeholder relative">
                            <span className="absolute top-2 right-2 bg-white px-2 py-1 rounded-full text-xs font-bold shadow-sm flex items-center gap-1">
                                <MapPin size={10} /> {hotel.dist}
                            </span>
                        </div>
                        <div className="hotel-info">
                            <div className="flex justify-between items-start mb-2">
                                <h5 className="hotel-name font-bold text-lg leading-tight">{hotel.name}</h5>
                                <div className="flex items-center gap-1 bg-green-100 text-green-700 px-1.5 py-0.5 rounded text-xs font-bold">
                                    <Star size={10} fill="currentColor" /> {hotel.rating}
                                </div>
                            </div>

                            <div className="hotel-price mb-3">
                                <span className="text-xl font-bold text-primary">₹{hotel.price}</span>
                                <span className="text-xs text-muted">/night</span>
                            </div>

                            <button
                                className="hotel-book-btn w-full"
                                onClick={() => handleViewDeal(hotel.id)}
                            >
                                View Deal
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default HotelRecommendation;
