import React from 'react';
import { X, Search, Map, CreditCard, Smile } from 'lucide-react';
import './UserGuideModal.css';

const UserGuideModal = ({ isOpen, onClose }) => {
    if (!isOpen) return null;

    const steps = [
        { icon: Search, title: '1. Plan Your Trip', desc: 'Enter Origin, Destination, and Date on the home page.' },
        { icon: Map, title: '2. Compare Routes', desc: 'We show you multiple options combining Train, Bus, Cab, and Metro.' },
        { icon: CreditCard, title: '3. Check Costs', desc: 'Expand any card to see a detailed fare breakdown.' },
        { icon: Smile, title: '4. Book & Relax', desc: 'Save your favorite plans or proceed to book instantly.' }
    ];

    return (
        <div className="modal-overlay animate-fade-in" onClick={onClose}>
            <div className="modal-content animate-slide-up" onClick={e => e.stopPropagation()}>
                <div className="modal-header">
                    <h2 className="text-2xl font-display font-bold">How to use SafarFlow</h2>
                    <button className="modal-close-btn" onClick={onClose}>
                        <X size={24} />
                    </button>
                </div>

                <div className="modal-body">
                    <div className="steps-grid">
                        {steps.map((step, idx) => (
                            <div key={idx} className="guide-step">
                                <div className="step-icon-wrapper">
                                    <step.icon size={24} />
                                </div>
                                <h3 className="font-bold text-lg mb-1">{step.title}</h3>
                                <p className="text-muted text-sm">{step.desc}</p>
                            </div>
                        ))}
                    </div>

                    <div className="modal-footer-note">
                        <p><strong>Pro Tip:</strong> Look for the "Cheapest" and "Fastest" tags to save money or time!</p>
                    </div>
                </div>

                <div className="modal-actions">
                    <button className="book-btn w-full" onClick={onClose}>Got it, Let's Go!</button>
                </div>
            </div>
        </div>
    );
};

export default UserGuideModal;
