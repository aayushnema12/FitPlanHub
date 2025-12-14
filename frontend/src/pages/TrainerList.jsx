import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import './TrainerList.css';

const TrainerList = () => {
    const [trainers, setTrainers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const [searchQuery, setSearchQuery] = useState('');

    useEffect(() => {
        fetchTrainers();
    }, []);

    const fetchTrainers = async () => {
        try {
            const response = await axios.get('/api/trainers');
            setTrainers(response.data);
            setLoading(false);
        } catch (error) {
            console.error('Error fetching trainers:', error);
            setError('Failed to load trainers.');
            setLoading(false);
        }
    };

    const filteredTrainers = trainers.filter(trainer =>
        trainer.name.toLowerCase().includes(searchQuery.toLowerCase())
    );

    if (loading) return <div className="loading">💪 Loading trainers...</div>;
    if (error) return <div className="error-container">{error}</div>;

    return (
        <div className="trainer-list-page">
            <div className="page-header">
                <h1>🏆 Elite Trainers</h1>
                <p>Expert guidance for your fitness journey</p>
                <div className="search-container">
                    <input
                        type="text"
                        placeholder="🔍 Search trainers by name..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="search-input"
                    />
                </div>
            </div>

            <div className="trainers-grid-page">
                {filteredTrainers.length === 0 ? (
                    <div className="no-trainers">
                        <p>No trainers found matching "{searchQuery}".</p>
                    </div>
                ) : (
                    filteredTrainers.map((trainer) => (
                        <Link key={trainer._id} to={`/trainer/${trainer._id}`} className="trainer-profile-card">
                            <div className="trainer-avatar-large">👨‍💼</div>
                            <div className="trainer-info-content">
                                <h2>{trainer.name}</h2>
                                <span className="trainer-role-badge">Certified Trainer</span>
                                <p className="trainer-email">{trainer.email}</p>
                                {trainer.bio ? (
                                    <p className="trainer-bio-preview">{trainer.bio.substring(0, 100)}...</p>
                                ) : (
                                    <p className="trainer-bio-preview">Ready to help you achieve your goals.</p>
                                )}
                                <span className="view-profile-text">View Profile & Plans →</span>
                            </div>
                        </Link>
                    ))
                )}
            </div>
        </div>
    );
};

export default TrainerList;
