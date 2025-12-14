import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import './UserProfile.css';

const UserProfile = () => {
  const { user } = useAuth();
  const [joinedPlans, setJoinedPlans] = useState([]);
  const [following, setFollowing] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchUserData();
  }, []);

  const fetchUserData = async () => {
    try {
      const [subscriptionsRes, followingRes] = await Promise.all([
        axios.get('/api/subscriptions'),
        axios.get('/api/follow/following')
      ]);

      setJoinedPlans(subscriptionsRes.data.map(sub => sub.plan).filter(p => p));
      setFollowing(followingRes.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching user data:', error);
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="loading">💪 Loading profile...</div>;
  }

  return (
    <div className="user-profile-page">
      <div className="profile-header-card">
        <div className="profile-header">
          <div className="profile-info">
            <h1>👤 {user?.name}</h1>
            <p className="profile-email">{user?.email}</p>
            <p className="profile-role">
              {user?.role === 'trainer' ? '🏋️ Trainer' : '👤 User'}
            </p>
          </div>
        </div>
        <div className="profile-stats">
          <div className="stat-item">
            <span className="stat-value">{joinedPlans.length}</span>
            <span className="stat-label">Plans Joined</span>
          </div>
          <div className="stat-item">
            <span className="stat-value">{following.length}</span>
            <span className="stat-label">Following</span>
          </div>
        </div>
      </div>

      <div className="profile-sections">
        <div className="profile-section">
          <h2>✅ Plans Joined ({joinedPlans.length})</h2>
          {joinedPlans.length === 0 ? (
            <div className="empty-section">
              <p>You haven't joined any plans yet.</p>
              <Link to="/" className="browse-link">Browse Plans</Link>
            </div>
          ) : (
            <div className="plans-grid">
              {joinedPlans.map((plan) => (
                <div key={plan._id} className="plan-card">
                  <div className="plan-card-header">
                    <h3>{plan.title}</h3>
                    {plan.averageRating > 0 && (
                      <span className="rating-badge">
                        ⭐ {plan.averageRating.toFixed(1)}/5
                      </span>
                    )}
                  </div>
                  <div className="trainer-link-section">
                    <Link to={`/trainer/${plan.trainer?._id}`} className="trainer-link">
                      <span className="trainer-icon">👨‍💼</span>
                      <span>{plan.trainer?.name}</span>
                    </Link>
                  </div>
                  <div className="plan-details">
                    <span className="plan-price">₹{plan.price}</span>
                    <span className="plan-duration">
                      {plan.duration} {plan.durationUnit || 'days'}
                    </span>
                  </div>
                  <Link to={`/plans/${plan._id}`} className="view-plan-btn">
                    View Details →
                  </Link>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="profile-section">
          <h2>👥 Trainers You Follow ({following.length})</h2>
          {following.length === 0 ? (
            <div className="empty-section">
              <p>You're not following any trainers yet.</p>
              <Link to="/" className="browse-link">Discover Trainers</Link>
            </div>
          ) : (
            <div className="trainers-grid">
              {following.map((trainer) => (
                <Link key={trainer._id} to={`/trainer/${trainer._id}`} className="trainer-card">
                  <div className="trainer-avatar">👨‍💼</div>
                  <h3>{trainer.name}</h3>
                  <p className="trainer-email">{trainer.email}</p>
                  {trainer.bio && <p className="trainer-bio">{trainer.bio}</p>}
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default UserProfile;

