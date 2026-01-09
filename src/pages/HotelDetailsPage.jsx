import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Layout from '../components/layout/Layout';
import Button from '../components/common/Button';
import { Wifi, Clock, Coffee, MapPin, Star, Check, ArrowLeft, Shield, Utensils } from 'lucide-react';
import './HotelDetailsPage.css';

const HotelDetailsPage = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [selectedRoom, setSelectedRoom] = useState(null);

    // Mock detailed data (in a real app, fetch by ID)
    const hotelData = {
        name: id === 'h3' ? 'Luxury Express Stay' : (id === 'h1' ? 'Station View Hotel' : 'City Center Inn'),
        rating: id === 'h3' ? 4.8 : (id === 'h1' ? 4.2 : 3.8),
        location: 'Near Central Station, City Center',
        description: 'Experience comfort and luxury in the heart of the city. Perfect for business travelers and families alike, offering top-notch amenities and exceptional service.',
        amenities: [
            { icon: <Wifi size={18} />, label: 'Free High-Speed WiFi' },
            { icon: <Clock size={18} />, label: '24/7 Room Service' },
            { icon: <Coffee size={18} />, label: 'Complimentary Breakfast' },
            { icon: <Shield size={18} />, label: 'Sanitized Rooms' },
        ],
        rooms: [
            {
                id: 'r1',
                type: 'Standard Room',
                price: 1200,
                size: '250 sq.ft',
                features: ['Queen Bed', 'City View', 'Work Desk'],
                image: 'linear-gradient(135deg, #e0f2fe 0%, #bae6fd 100%)' // Placeholder
            },
            {
                id: 'r2',
                type: 'Deluxe Room',
                price: 1800,
                size: '350 sq.ft',
                features: ['King Bed', 'Balcony', 'Mini Bar', 'Bathtub'],
                image: 'linear-gradient(135deg, #fce7f3 0%, #fbcfe8 100%)' // Placeholder
            },
            {
                id: 'r3',
                type: 'Executive Suite',
                price: 3500,
                size: '500 sq.ft',
                features: ['King Bed', 'Living Area', 'Exec Lounge Access', 'Jacuzzi'],
                image: 'linear-gradient(135deg, #ddd6fe 0%, #c4b5fd 100%)' // Placeholder
            }
        ]
    };

    const handleBook = (room) => {
        // In a real app, this would pass specific room selection back to the booking flow
        // For now, we simulate selection and go to booking
        const confirm = window.confirm(`Book ${room.type} for ₹${room.price}/night?`);
        if (confirm) {
            navigate('/booking', {
                state: {
                    journey: { totalCost: 500, segments: [] }, // Mock or retrieve context
                    hotel: { ...hotelData, price: room.price, name: `${hotelData.name} (${room.type})` }
                }
            });
        }
    };

    return (
        <Layout>
            <div className="container section hotel-details-page">
                <button onClick={() => navigate(-1)} className="back-nav-btn mb-6 flex items-center text-muted hover:text-primary transition-colors">
                    <ArrowLeft size={18} className="mr-2" /> Back to Results
                </button>

                {/* Premium Hero Section */}
                <div className="hotel-hero glass-panel mb-8 animate-fade-in relative overflow-hidden p-0">
                    <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-bl from-blue-100/50 to-transparent rounded-bl-full pointer-events-none -z-0"></div>

                    <div className="flex flex-col md:flex-row h-full relative z-10">
                        {/* Left: Image Placeholder */}
                        <div className="w-full md:w-5/12 h-64 md:h-auto bg-gradient-to-br from-indigo-50 to-blue-100 flex items-center justify-center relative overflow-hidden">
                            <div className="absolute inset-0 opacity-10 pattern-grid"></div>
                            <div className="text-center z-10">
                                <div className="text-4xl mb-2">🏨</div>
                                <span className="text-muted font-bold tracking-widest text-sm uppercase">Hotel Preview</span>
                            </div>
                        </div>

                        {/* Right: Info */}
                        <div className="flex-1 p-8 flex flex-col justify-center">
                            <div className="flex justify-between items-start mb-4">
                                <div>
                                    <h1 className="text-4xl font-bold mb-2 text-gradient">{hotelData.name}</h1>
                                    <div className="flex items-center text-muted">
                                        <MapPin size={16} className="mr-1 text-primary" /> {hotelData.location}
                                    </div>
                                </div>
                                <div className="rating-badge big bg-white shadow-sm px-3 py-1 rounded-lg flex flex-col items-center">
                                    <div className="flex text-yellow-500 mb-1">
                                        {[...Array(5)].map((_, i) => (
                                            <Star key={i} size={12} fill={i < Math.floor(hotelData.rating) ? "currentColor" : "none"} strokeWidth={3} />
                                        ))}
                                    </div>
                                    <span className="font-bold text-lg leading-none">{hotelData.rating}</span>
                                </div>
                            </div>

                            <p className="text-gray-600 mb-8 leading-relaxed max-w-2xl">
                                {hotelData.description}
                            </p>

                            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                                {hotelData.amenities.map((amenity, idx) => (
                                    <div key={idx} className="amenity-pill glass-panel-sm flex items-center justify-center p-3 text-sm font-medium text-gray-700">
                                        <span className="mr-2 text-primary">{amenity.icon}</span>
                                        {amenity.label}
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Rooms Section */}
                <div className="rooms-section">
                    <h2 className="title-display text-2xl mb-6">Select your Sanctuary</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {hotelData.rooms.map(room => (
                            <div key={room.id} className="room-card glass-panel flex flex-col animate-slide-up">
                                <div className="room-image-header h-48 relative overflow-hidden" style={{ background: room.image }}>
                                    <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/50 to-transparent p-4 text-white">
                                        <h3 className="text-xl font-bold shadow-text">{room.type}</h3>
                                        <p className="text-sm opacity-90">{room.size}</p>
                                    </div>
                                </div>

                                <div className="p-5 flex flex-col flex-1">
                                    <ul className="space-y-3 mb-6 flex-1 room-features-list">
                                        {room.features.map((feature, i) => (
                                            <li key={i} className="flex items-start text-sm text-gray-700">
                                                <div className="mt-0.5 mr-2 bg-green-100 rounded-full p-0.5">
                                                    <Check size={10} className="text-green-600" />
                                                </div>
                                                {feature}
                                            </li>
                                        ))}
                                    </ul>

                                    <div className="pt-4 border-t border-dashed border-gray-200">
                                        <div className="flex justify-between items-end mb-4">
                                            <div className="price-tag">
                                                <span className="text-3xl font-bold text-primary block leading-none">₹{room.price}</span>
                                                <span className="text-xs text-muted font-medium">per night</span>
                                            </div>
                                            <div className="text-xs text-green-600 font-bold bg-green-50 px-2 py-1 rounded">
                                                Free Cancellation
                                            </div>
                                        </div>
                                        <Button className="w-full shadow-lg hover:shadow-xl transition-shadow" onClick={() => handleBook(room)}>
                                            Book This Room
                                        </Button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </Layout>
    );
};

export default HotelDetailsPage;
