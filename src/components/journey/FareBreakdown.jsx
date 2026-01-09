import React, { useState } from 'react';
import './FareBreakdown.css';

const FareBreakdown = ({ segments, totalCost }) => {
    // Calculate percentages for bar chart
    const data = segments.map(seg => ({
        label: seg.type === 'main' ? 'Main' : (seg.type === 'first_mile' ? 'First' : 'Last'),
        value: seg.cost,
        percent: (seg.cost / totalCost) * 100,
        color: seg.type === 'main' ? 'var(--primary)' : (seg.type === 'first_mile' ? 'var(--accent)' : 'var(--secondary)')
    }));

    return (
        <div className="fare-breakdown-container">
            <h4 className="details-title">Cost Analysis</h4>

            {/* Visual Bar */}
            <div className="fare-bar">
                {data.map((item, idx) => (
                    <div
                        key={idx}
                        className="fare-bar-segment"
                        style={{ width: `${item.percent}%`, backgroundColor: item.color }}
                        title={`${item.label}: ₹${Math.round(item.value)}`}
                    ></div>
                ))}
            </div>

            {/* Legend & Values */}
            <div className="fare-legend">
                {data.map((item, idx) => (
                    <div key={idx} className="legend-item">
                        <span className="legend-dot" style={{ backgroundColor: item.color }}></span>
                        <span className="legend-label">{item.label}</span>
                        <span className="legend-value">₹{Math.round(item.value)}</span>
                    </div>
                ))}
            </div>

            <div className="total-display">
                <span>Total Fare</span>
                <span className="total-amount">₹{totalCost}</span>
            </div>
        </div>
    );
};

export default FareBreakdown;
