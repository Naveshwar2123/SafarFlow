import React from 'react';
import Card from '../common/Card';
import Badge from '../common/Badge';
import { Clock, Train, ArrowRight, IndianRupee } from 'lucide-react';
import './JourneyCard.css';

const JourneyCard = ({ journey, onSelect }) => {
    const { trainName, totalCost, totalDurationmins, departureTime, arrivalTime, segments, tags } = journey;
    const durationText = `${Math.floor(totalDurationmins / 60)}h ${totalDurationmins % 60}m`;

    // Get first and last mile modes
    const firstMile = segments.find(s => s.type === 'first_mile')?.mode;
    const lastMile = segments.find(s => s.type === 'last_mile')?.mode;

    return (
        <div className="journey-card glass-panel animate-slide-up" onClick={onSelect ? onSelect : undefined}>
            <div className="journey-card-header">
                <div className="journey-route-info">
                    <div className="journey-time">
                        <span className="time-large">{departureTime}</span>
                        <ArrowRight size={16} className="text-muted" />
                        <span className="time-large">{arrivalTime}</span>
                    </div>
                    <div className="journey-duration">
                        <Clock size={14} />
                        <span>{durationText}</span>
                    </div>
                </div>
                <div className="journey-cost">
                    <span className="text-xl font-bold text-primary">₹{totalCost}</span>
                </div>
            </div>

            <div className="journey-segments">
                <div className="segment-chain">
                    <span className="segment-mode">{firstMile}</span>
                    <span className="connector">→</span>
                    <span className="segment-main">
                        <Train size={16} /> {trainName}
                    </span>
                    <span className="connector">→</span>
                    <span className="segment-mode">{lastMile}</span>
                </div>
            </div>

            {tags.length > 0 && (
                <div className="journey-tags">
                    {tags.map(tag => (
                        <Badge key={tag} variant={tag === 'Cheapest' ? 'accent' : 'secondary'}>{tag}</Badge>
                    ))}
                </div>
            )}

            {onSelect && (
                <div className="journey-action-hint">
                    View Breakdown
                </div>
            )}
        </div>
    );
};

export default JourneyCard;
