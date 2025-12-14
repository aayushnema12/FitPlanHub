import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import './LandingPage.css';

const LandingPage = () => {
  const [plans, setPlans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    fetchPlans();
  }, []);

  const fetchPlans = async () => {
    try {
      const response = await axios.get('/api/plans');
      setPlans(response.data);
    } catch (error) {
      console.error('Error fetching plans:', error);
    } finally {
      setLoading(false);
    }
  };

  const filteredPlans = plans.filter(plan =>
    plan.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    (plan.trainer?.name || '').toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (loading) {
    return <div className="loading">💪 Loading plans...</div>;
  }

  return (
    <div className="landing-page">
      <div className="hero-section">
        <div className="hero-background-elements">
          <span className="float-item item-1">🏋️</span>
          <span className="float-item item-2">🏋️</span>
          <span className="float-item item-3">⚖️</span>
          <span className="float-item item-4">⚖️</span>
        </div>
        <div className="hero-content">
          <h1 className="hero-title">
            <span className="gradient-text">TRANSFORM</span> YOUR BODY
          </h1>
          <p className="hero-subtitle">Join elite trainers and unlock your potential</p>



          <div className="hero-actions">
            <Link to="/health-guide" className="health-guide-btn">
              🏥 Learn Health Basics
            </Link>
          </div>
          <div className="hero-stats">
            <div className="stat-box">
              <span className="stat-number">{plans.length}+</span>
              <span className="stat-label">Fitness Plans</span>
            </div>
            <div className="stat-box">
              <span className="stat-number">24/7</span>
              <span className="stat-label">Support</span>
            </div>
            <div className="stat-box">
              <span className="stat-number">100%</span>
              <span className="stat-label">Results</span>
            </div>
          </div>
        </div>
      </div>

      <div className="plans-section">
        <div className="hero-search">
          <span className="search-icon-emoji">🔍</span>
          <input
            type="text"
            placeholder="Find your perfect plan..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="hero-search-input"
          />
        </div>

        <div className="section-header">
          <h2>🔥 Available Fitness Plans</h2>
          <p>Choose your transformation journey</p>
        </div>
        <div className="plans-grid">
          {filteredPlans.length === 0 ? (
            <div className="no-plans">
              <div className="no-plans-icon">💪</div>
              <p>No plans found matching "{searchQuery}".</p>
            </div>
          ) : (
            filteredPlans.map((plan, index) => (
              <div
                key={plan._id}
                className="plan-card"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="plan-badge">
                  {plan.averageRating > 0 && (
                    <span className="rating-badge">
                      ⭐ {plan.averageRating.toFixed(1)} ({plan.totalRatings})
                    </span>
                  )}
                </div>
                <h3>{plan.title}</h3>
                <div className="trainer-info">
                  <Link to={`/trainer/${plan.trainer?._id}`} className="trainer-link-inline">
                    <span className="trainer-icon">👨‍💼</span>
                    <span className="trainer-name">{plan.trainer?.name || 'Unknown Trainer'}</span>
                  </Link>
                </div>
                <div className="plan-details">
                  <div className="detail-item">
                    <span className="detail-icon">💰</span>
                    <span className="plan-price">₹{plan.price}</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-icon">⏱️</span>
                    <span className="plan-duration">{plan.duration} {plan.durationUnit || 'days'}</span>
                  </div>
                </div>
                <Link to={`/plans/${plan._id}`} className="view-plan-btn">
                  View Details →
                </Link>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default LandingPage;

