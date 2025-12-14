import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import './UserFeed.css';

const UserFeed = () => {
  const { user } = useAuth();
  const [subscribedPlans, setSubscribedPlans] = useState([]);
  const [followedTrainersPlans, setFollowedTrainersPlans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeTab, setActiveTab] = useState('joined'); // 'joined' or 'following'

  useEffect(() => {
    fetchSubscribedPlans();
    fetchFollowedTrainersPlans();
  }, []);

  const fetchSubscribedPlans = async () => {
    try {
      const response = await axios.get('/api/subscriptions');
      const validPlans = response.data
        .map(sub => sub.plan)
        .filter(plan => plan !== null && plan !== undefined);
      setSubscribedPlans(validPlans);
    } catch (error) {
      console.error('Error fetching subscribed plans:', error);
      setError('Failed to load subscribed plans.');
    }
  };

  const fetchFollowedTrainersPlans = async () => {
    try {
      const response = await axios.get('/api/feed');
      setFollowedTrainersPlans(response.data);
    } catch (error) {
      console.error('Error fetching followed trainers plans:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleFollowTrainer = async (trainerId, e) => {
    e.stopPropagation();
    try {
      const response = await axios.get(`/api/follow/check/${trainerId}`);
      const isFollowing = response.data.isFollowing;

      if (isFollowing) {
        await axios.delete(`/api/follow/${trainerId}`);
      } else {
        await axios.post(`/api/follow/${trainerId}`);
      }
      fetchFollowedTrainersPlans();
    } catch (error) {
      alert(error.response?.data?.message || 'Error updating follow status');
    }
  };

  if (loading) {
    return <div className="loading">💪 Loading your feed...</div>;
  }

  return (
    <div className="user-feed">
      <div className="feed-header">
        <h1>📋 My Feed</h1>
        <p>Your joined plans and plans from trainers you follow</p>
      </div>

      <div className="feed-tabs">
        <button
          className={`tab ${activeTab === 'joined' ? 'active' : ''}`}
          onClick={() => setActiveTab('joined')}
        >
          ✅ Joined Plans ({subscribedPlans.length})
        </button>
        <button
          className={`tab ${activeTab === 'following' ? 'active' : ''}`}
          onClick={() => setActiveTab('following')}
        >
          👥 Following ({followedTrainersPlans.length})
        </button>
      </div>

      {activeTab === 'joined' && (
        <div className="feed-content">
          {subscribedPlans.length === 0 ? (
            <div className="empty-feed">
              <div className="empty-icon">💪</div>
              <p>You haven't joined any plans yet.</p>
              <p>Browse plans and subscribe to get started!</p>
              <Link to="/" className="browse-link">
                Browse All Plans
              </Link>
            </div>
          ) : (
            <div className="feed-items">
              {subscribedPlans.map((plan) => (
                <div key={plan._id} className="feed-item subscribed">
                  <div className="feed-item-header">
                    <div className="trainer-info">
                      <Link to={`/trainer/${plan.trainer?._id}`} className="trainer-link">
                        <span className="trainer-icon">👨‍💼</span>
                        <div>
                          <h3 className="trainer-name">{plan.trainer?.name}</h3>
                          <span className="trainer-email">{plan.trainer?.email}</span>
                        </div>
                      </Link>
                    </div>
                    <div className="item-badges">
                      <span className="subscribed-badge">✅ Joined</span>
                      {plan.averageRating > 0 && (
                        <span className="rating-badge">
                          ⭐ {plan.averageRating.toFixed(1)}/5 ({plan.totalRatings})
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="feed-item-content">
                    <h2>{plan.title}</h2>
                    <p className="plan-preview">{plan.description?.substring(0, 200)}...</p>
                    <div className="plan-meta">
                      <span className="plan-price">₹{plan.price}</span>
                      <span className="plan-duration">
                        {plan.duration} {plan.durationUnit || 'days'}
                      </span>
                    </div>
                    <div className="plan-actions">
                      <Link to={`/plans/${plan._id}`} className="view-plan-link">
                        View Plan Details →
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {activeTab === 'following' && (
        <div className="feed-content">
          {followedTrainersPlans.length === 0 ? (
            <div className="empty-feed">
              <div className="empty-icon">👥</div>
              <p>You're not following any trainers yet.</p>
              <p>Follow trainers to see their latest plans here!</p>
              <Link to="/" className="browse-link">
                Browse All Plans
              </Link>
            </div>
          ) : (
            <div className="feed-items">
              {followedTrainersPlans.map((plan) => {
                const trainerId = plan.trainer?._id;
                return (
                  <div key={plan._id} className="feed-item">
                    <div className="feed-item-header">
                      <div className="trainer-info">
                        <Link to={`/trainer/${trainerId}`} className="trainer-link">
                          <span className="trainer-icon">👨‍💼</span>
                          <div>
                            <h3 className="trainer-name">{plan.trainer?.name}</h3>
                            <span className="trainer-email">{plan.trainer?.email}</span>
                          </div>
                        </Link>
                      </div>
                      <div className="item-badges">
                        {plan.isSubscribed && (
                          <span className="subscribed-badge">✅ Joined</span>
                        )}
                        {plan.averageRating > 0 && (
                          <span className="rating-badge">
                            ⭐ {plan.averageRating.toFixed(1)}/5 ({plan.totalRatings})
                          </span>
                        )}
                      </div>
                    </div>
                    <div className="feed-item-content">
                      <h2>{plan.title}</h2>
                      <p className="plan-preview">{plan.description?.substring(0, 200)}...</p>
                      <div className="plan-meta">
                        <span className="plan-price">₹{plan.price}</span>
                        <span className="plan-duration">
                          {plan.duration} {plan.durationUnit || 'days'}
                        </span>
                      </div>
                      <div className="plan-actions">
                        <Link to={`/plans/${plan._id}`} className="view-plan-link">
                          View Plan Details →
                        </Link>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default UserFeed;
