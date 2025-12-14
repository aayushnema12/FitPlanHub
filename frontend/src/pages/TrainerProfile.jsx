import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import './TrainerProfile.css';

const TrainerProfile = () => {
  const { id } = useParams();
  const { isAuthenticated } = useAuth();
  const [trainer, setTrainer] = useState(null);
  const [plans, setPlans] = useState([]);
  const [isFollowing, setIsFollowing] = useState(false);
  const [loading, setLoading] = useState(true);
  const [following, setFollowing] = useState(false);

  useEffect(() => {
    fetchTrainerProfile();
    fetchTrainerPlans();
    if (isAuthenticated) {
      checkFollowing();
    }
  }, [id, isAuthenticated]);

  const fetchTrainerProfile = async () => {
    try {
      const response = await axios.get(`/api/follow/trainer/${id}`);
      setTrainer(response.data.trainer);
      setIsFollowing(response.data.isFollowing);
    } catch (error) {
      console.error('Error fetching trainer:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchTrainerPlans = async () => {
    try {
      const response = await axios.get(`/api/plans/trainer/${id}`);
      setPlans(response.data);
    } catch (error) {
      console.error('Error fetching plans:', error);
    }
  };

  const checkFollowing = async () => {
    try {
      const response = await axios.get(`/api/follow/check/${id}`);
      setIsFollowing(response.data.isFollowing);
    } catch (error) {
      console.error('Error checking follow status:', error);
    }
  };

  const handleFollowToggle = async () => {
    if (!isAuthenticated) {
      alert('Please login to follow trainers');
      return;
    }

    setFollowing(true);
    try {
      if (isFollowing) {
        await axios.delete(`/api/follow/${id}`);
        setIsFollowing(false);
      } else {
        await axios.post(`/api/follow/${id}`);
        setIsFollowing(true);
      }
    } catch (error) {
      alert(error.response?.data?.message || 'Error updating follow status');
    } finally {
      setFollowing(false);
    }
  };

  if (loading) {
    return <div className="loading">Loading trainer profile...</div>;
  }

  if (!trainer) {
    return <div className="error">Trainer not found</div>;
  }

  return (
    <div className="trainer-profile-page">
      <div className="trainer-profile-card">
        <div className="trainer-header">
          <div className="trainer-info">
            <h1>{trainer.name}</h1>
            <p className="trainer-email">{trainer.email}</p>
            {trainer.bio && <p className="trainer-bio">{trainer.bio}</p>}
          </div>
          {isAuthenticated && (
            <button
              onClick={handleFollowToggle}
              className={`follow-btn ${isFollowing ? 'following' : ''}`}
              disabled={following}
            >
              {following
                ? 'Processing...'
                : isFollowing
                  ? '✓ Following'
                  : '+ Follow'}
            </button>
          )}
        </div>

        <div className="trainer-stats">
          <div className="stat-item">
            <span className="stat-value">{plans.length}</span>
            <span className="stat-label">Plans</span>
          </div>
          <div className="stat-item">
            <span className="stat-value">{trainer.followers?.length || 0}</span>
            <span className="stat-label">Followers</span>
          </div>
        </div>
      </div>

      <div className="trainer-plans-section">
        <h2>Fitness Plans by {trainer.name}</h2>
        {plans.length === 0 ? (
          <p className="no-plans">This trainer hasn't created any plans yet.</p>
        ) : (
          <div className="plans-grid">
            {plans.map((plan) => (
              <div key={plan._id} className="plan-card">
                <h3>{plan.title}</h3>
                <p className="plan-price">₹{plan.price}</p>
                <p className="plan-duration">
                  {plan.duration} {plan.durationUnit || 'days'}
                </p>
                <Link to={`/plans/${plan._id}`} className="view-plan-btn">
                  View Details
                </Link>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default TrainerProfile;

