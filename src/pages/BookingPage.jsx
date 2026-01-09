import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Layout from '../components/layout/Layout';
import Card from '../components/common/Card';
import Button from '../components/common/Button';
import Input from '../components/common/Input';
import { ArrowLeft, CheckCircle, CreditCard, User, Building } from 'lucide-react';
import { saveCompletedTripToFirestore } from '../utils/storage';
import './BookingPage.css';

const BookingPage = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const journey = location.state?.journey;

    const [step, setStep] = useState(1);
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: ''
    });
    const [selectedHotel, setSelectedHotel] = useState(null);
    const [paymentMethod, setPaymentMethod] = useState('');

    // Mock Hotels (Reusable or imported)
    const HOTELS = [
        { id: 'h1', name: 'Station View Hotel', rating: 4.2, price: 1200, dist: '0.5km' },
        { id: 'h2', name: 'City Center Inn', rating: 3.8, price: 850, dist: '1.2km' },
        { id: 'h3', name: 'Luxury Express Stay', rating: 4.8, price: 2500, dist: '0.2km' }
    ];

    if (!journey) {
        return (
            <Layout>
                <div className="container section text-center">
                    <h2>No journey selected</h2>
                    <Button onClick={() => navigate('/')}>Go Home</Button>
                </div>
            </Layout>
        );
    }

    const handleNext = () => {
        setStep(prev => prev + 1);
    };

    const handleBack = () => {
        setStep(prev => prev - 1);
    };

    const handleBooking = async () => {
        // Save the trip as confirmed/upcoming
        const bookingDetails = {
            user: formData,
            hotel: selectedHotel,
            paymentMethod,
            totalPaid: journey.totalCost + (selectedHotel ? selectedHotel.price : 0)
        };

        try {
            await saveCompletedTripToFirestore(journey, bookingDetails);
            alert('Booking Successful!');
            navigate('/plans');
        } catch (error) {
            console.error(error);
            alert('Booking failed. Please try again.');
        }
    };

    return (
        <Layout>
            <div className="container section">
                <button onClick={() => navigate(-1)} className="mb-4 flex items-center text-muted hover:text-primary">
                    <ArrowLeft size={16} className="mr-1" /> Back
                </button>

                <div className="booking-wizard">
                    {/* Progress Steps */}
                    <div className="wizard-steps mb-8">
                        <div className={`step-item ${step >= 1 ? 'active' : ''}`}>
                            <div className="step-circle">1</div>
                            <span>Sign Up</span>
                        </div>
                        <div className="step-line"></div>
                        <div className={`step-item ${step >= 2 ? 'active' : ''}`}>
                            <div className="step-circle">2</div>
                            <span>Review & Hotel</span>
                        </div>
                        <div className="step-line"></div>
                        <div className={`step-item ${step >= 3 ? 'active' : ''}`}>
                            <div className="step-circle">3</div>
                            <span>Payment</span>
                        </div>
                    </div>

                    <Card className="wizard-content glass-panel" padding="lg">
                        {step === 1 && (
                            <div className="step-content animate-fade-in">
                                <h2 className="text-2xl font-bold mb-6">Create your account</h2>
                                <div className="space-y-4 max-w-md mx-auto">
                                    <Input
                                        label="Full Name"
                                        placeholder="John Doe"
                                        value={formData.name}
                                        onChange={e => setFormData({ ...formData, name: e.target.value })}
                                    />
                                    <Input
                                        label="Email Address"
                                        placeholder="john@example.com"
                                        type="email"
                                        value={formData.email}
                                        onChange={e => setFormData({ ...formData, email: e.target.value })}
                                    />
                                    <Input
                                        label="Phone Number"
                                        placeholder="+91 98765 43210"
                                        value={formData.phone}
                                        onChange={e => setFormData({ ...formData, phone: e.target.value })}
                                    />
                                    <Button
                                        className="w-full mt-4"
                                        onClick={handleNext}
                                        disabled={!formData.name || !formData.email}
                                    >
                                        Continue
                                    </Button>
                                </div>
                            </div>
                        )}

                        {step === 2 && (
                            <div className="step-content animate-fade-in">
                                <h2 className="text-2xl font-bold mb-6">Review & Add Hotel</h2>

                                <div className="mb-8 p-4 bg-blue-50 rounded-lg border border-blue-100">
                                    <h3 className="font-bold text-lg mb-2">Trip Summary</h3>
                                    <div className="flex justify-between">
                                        <span>Total Transport Cost:</span>
                                        <span className="font-bold">₹{journey.totalCost}</span>
                                    </div>
                                </div>

                                <h3 className="font-bold text-xl mb-4">Select a Hotel (Optional)</h3>
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
                                    {HOTELS.map(hotel => (
                                        <div
                                            key={hotel.id}
                                            className={`hotel-select-card ${selectedHotel?.id === hotel.id ? 'selected' : ''}`}
                                            onClick={() => setSelectedHotel(selectedHotel?.id === hotel.id ? null : hotel)}
                                        >
                                            <div className="h-32 bg-gray-200 rounded-t-lg mb-3"></div>
                                            <div className="p-3">
                                                <h4 className="font-bold">{hotel.name}</h4>
                                                <p className="text-primary font-bold">₹{hotel.price}<span className="text-xs text-muted">/night</span></p>
                                                {selectedHotel?.id === hotel.id && <div className="selected-badge"><CheckCircle size={16} /> Selected</div>}
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                <div className="flex justify-between items-center border-t pt-4">
                                    <div className="text-xl font-bold">
                                        Total: ₹{journey.totalCost + (selectedHotel ? selectedHotel.price : 0)}
                                    </div>
                                    <div className="flex gap-2">
                                        <Button variant="secondary" onClick={handleBack}>Back</Button>
                                        <Button onClick={handleNext}>Proceed to Pay</Button>
                                    </div>
                                </div>
                            </div>
                        )}

                        {step === 3 && (
                            <div className="step-content animate-fade-in">
                                <h2 className="text-2xl font-bold mb-6">Payment</h2>

                                <div className="space-y-4 max-w-md mx-auto mb-8">
                                    {['UPI', 'Credit/Debit Card', 'Net Banking'].map(method => (
                                        <div
                                            key={method}
                                            className={`payment-option ${paymentMethod === method ? 'selected' : ''}`}
                                            onClick={() => setPaymentMethod(method)}
                                        >
                                            <div className="flex items-center gap-3">
                                                <div className="radio-circle"></div>
                                                <span className="font-semibold">{method}</span>
                                            </div>
                                            <CreditCard size={20} className="text-muted" />
                                        </div>
                                    ))}
                                </div>

                                <div className="flex justify-between items-center">
                                    <Button variant="secondary" onClick={handleBack}>Back</Button>
                                    <Button
                                        onClick={handleBooking}
                                        disabled={!paymentMethod}
                                    >
                                        Pay ₹{journey.totalCost + (selectedHotel ? selectedHotel.price : 0)}
                                    </Button>
                                </div>
                            </div>
                        )}
                    </Card>
                </div>
            </div>
        </Layout>
    );
};

export default BookingPage;
