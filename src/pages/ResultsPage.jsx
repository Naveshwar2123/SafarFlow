import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Layout from '../components/layout/Layout';
import JourneyCard from '../components/journey/JourneyCard';
import JourneyDetails from '../components/journey/JourneyDetails';
import { searchJourneys } from '../utils/journeyEngine';
import './ResultsPage.css';

const ResultsPage = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const [journeys, setJourneys] = useState([]);
    const [loading, setLoading] = useState(true);

    const [selectedJourneyId, setSelectedJourneyId] = useState(null);

    const { origin, destination, date, time } = location.state || {};

    useEffect(() => {
        if (!origin || !destination) {
            navigate('/');
            return;
        }

        const timer = setTimeout(() => {
            const results = searchJourneys({ origin, destination, date, time });
            setJourneys(results);
            setLoading(false);
        }, 1000); // Fake loading

        return () => clearTimeout(timer);
    }, [origin, destination, date, time, navigate]);

    return (
        <Layout>
            <div className="container section">
                <h2 className="text-2xl font-bold mb-4">
                    Journeys from {origin} to {destination}
                </h2>

                {loading ? (
                    <div className="loading-state">Finding best connections...</div>
                ) : (
                    <div className="results-grid">
                        {journeys.map(journey => (
                            <React.Fragment key={journey.id}>
                                <JourneyCard
                                    journey={journey}
                                    onSelect={() => setSelectedJourneyId(selectedJourneyId === journey.id ? null : journey.id)}
                                />
                                {selectedJourneyId === journey.id && (
                                    <JourneyDetails journey={journey} />
                                )}
                            </React.Fragment>
                        ))}
                    </div>
                )}
            </div>
        </Layout>
    );
};

export default ResultsPage;
