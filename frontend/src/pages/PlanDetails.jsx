import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import './PlanDetails.css';

const FollowTrainerButton = ({ trainerId }) => {
  const [isFollowing, setIsFollowing] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    checkFollowing();
  }, [trainerId]);

  const checkFollowing = async () => {
    try {
      const response = await axios.get(`/api/follow/check/${trainerId}`);
      setIsFollowing(response.data.isFollowing);
    } catch (error) {
      console.error('Error checking follow status:', error);
    }
  };

  const handleToggle = async (e) => {
    e.stopPropagation();
    setLoading(true);
    try {
      if (isFollowing) {
        await axios.delete(`/api/follow/${trainerId}`);
        setIsFollowing(false);
      } else {
        await axios.post(`/api/follow/${trainerId}`);
        setIsFollowing(true);
      }
    } catch (error) {
      alert(error.response?.data?.message || 'Error updating follow status');
    } finally {
      setLoading(false);
    }
  };

  return (
    <button
      onClick={handleToggle}
      className={`follow-trainer-btn ${isFollowing ? 'following' : ''}`}
      disabled={loading}
    >
      {loading ? '...' : isFollowing ? '✓ Following' : '+ Follow Trainer'}
    </button>
  );
};

const PlanDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isAuthenticated, user } = useAuth();
  const [plan, setPlan] = useState(null);
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [loading, setLoading] = useState(true);
  const [subscribing, setSubscribing] = useState(false);
  const [comments, setComments] = useState([]);
  const [newComment, setNewComment] = useState('');
  const [rating, setRating] = useState(5);
  const [activeTab, setActiveTab] = useState('overview');
  const [progress, setProgress] = useState([]);

  useEffect(() => {
    fetchPlan();
    if (isAuthenticated) {
      checkSubscription();
      fetchComments();
      if (isSubscribed) {
        fetchProgress();
      }
    }
  }, [id, isAuthenticated, isSubscribed]);

  const fetchPlan = async () => {
    try {
      const response = await axios.get(`/api/plans/${id}`);
      setPlan(response.data);
    } catch (error) {
      console.error('Error fetching plan:', error);
    } finally {
      setLoading(false);
    }
  };

  const checkSubscription = async () => {
    try {
      const response = await axios.get(`/api/subscriptions/check/${id}`);
      setIsSubscribed(response.data.isSubscribed);
    } catch (error) {
      console.error('Error checking subscription:', error);
    }
  };

  const fetchComments = async () => {
    try {
      const response = await axios.get(`/api/comments/plan/${id}`);
      setComments(response.data);
    } catch (error) {
      console.error('Error fetching comments:', error);
    }
  };

  const fetchProgress = async () => {
    try {
      const response = await axios.get(`/api/progress/plan/${id}`);
      setProgress(response.data);
    } catch (error) {
      console.error('Error fetching progress:', error);
    }
  };

  const handleSubscribe = () => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }
    // Navigate to payment page
    navigate(`/payment/${id}`);
  };

  const handleAddComment = async (e) => {
    e.preventDefault();
    if (!newComment.trim()) return;

    try {
      const response = await axios.post(`/api/comments/plan/${id}`, {
        content: newComment,
        rating
      });
      setComments([response.data, ...comments]);
      setNewComment('');
      setRating(5);
      fetchPlan(); // Refresh to update rating
    } catch (error) {
      alert(error.response?.data?.message || 'Error adding comment');
    }
  };

  const handleDeleteComment = async (commentId) => {
    if (!window.confirm('Delete this comment?')) return;

    try {
      await axios.delete(`/api/comments/${commentId}`);
      setComments(comments.filter(c => c._id !== commentId));
      fetchPlan();
    } catch (error) {
      alert(error.response?.data?.message || 'Error deleting comment');
    }
  };

  const handleAddProgress = async () => {
    try {
      await axios.post(`/api/progress/plan/${id}`, {
        workoutDate: new Date(),
        completed: true
      });
      fetchProgress();
    } catch (error) {
      alert(error.response?.data?.message || 'Error adding progress');
    }
  };

  if (loading) {
    return <div className="loading">💪 Loading plan details...</div>;
  }

  if (!plan) {
    return <div className="error">Plan not found</div>;
  }

  const canViewFullDetails = isAuthenticated && isSubscribed;

  return (
    <div className="plan-details-page">
      <div className="plan-header-section">
        <div className="plan-header-card">
          <div className="plan-title-section">
            <h1>{plan.title}</h1>
            <div className="plan-rating-large">
              {plan.averageRating > 0 ? (
                <>
                  <div className="rating-display">
                    <span className="rating-stars-large">
                      {'⭐'.repeat(Math.round(plan.averageRating))}
                    </span>
                    <span className="rating-value-large">{plan.averageRating.toFixed(1)}/5</span>
                  </div>
                  <span className="rating-count-large">Based on {plan.totalRatings} {plan.totalRatings === 1 ? 'review' : 'reviews'}</span>
                </>
              ) : (
                <span className="no-rating">No ratings yet</span>
              )}
            </div>
          </div>
          <div className="trainer-link-section">
            <Link to={`/trainer/${plan.trainer?._id}`} className="trainer-link">
              <span className="trainer-icon">👨‍💼</span>
              <span>{plan.trainer?.name || 'Unknown Trainer'}</span>
            </Link>
            {isAuthenticated && plan.trainer?._id && (
              <FollowTrainerButton trainerId={plan.trainer._id} />
            )}
          </div>
          <div className="plan-meta">
            <div className="meta-item">
              <span className="meta-icon">💰</span>
              <span className="plan-price">₹{plan.price}</span>
            </div>
            <div className="meta-item">
              <span className="meta-icon">⏱️</span>
              <span>{plan.duration} {plan.durationUnit || 'days'}</span>
            </div>
            <div className="meta-item">
              <span className="meta-icon">👥</span>
              <span>{plan.subscribers?.length || 0} subscribers</span>
            </div>
          </div>
        </div>
      </div>

      {!canViewFullDetails && (
        <div className="subscribe-prompt">
          <div className="prompt-content">
            <h3>🔒 Unlock Full Access</h3>
            <p>
              {isAuthenticated
                ? 'Subscribe to access workout schedules, exercises, and track your progress!'
                : 'Login and subscribe to access the complete fitness program!'}
            </p>
            {isAuthenticated && !isSubscribed && (
              <button onClick={handleSubscribe} className="subscribe-btn">
                💳 Subscribe for ₹{plan.price}
              </button>
            )}
            {!isAuthenticated && (
              <button onClick={() => navigate('/login')} className="subscribe-btn">
                🔐 Login to Subscribe
              </button>
            )}
          </div>
        </div>
      )}

      {canViewFullDetails && (
        <div className="plan-tabs">
          <button
            className={activeTab === 'overview' ? 'tab active' : 'tab'}
            onClick={() => setActiveTab('overview')}
          >
            📋 Overview
          </button>
          <button
            className={activeTab === 'schedule' ? 'tab active' : 'tab'}
            onClick={() => setActiveTab('schedule')}
          >
            📅 Schedule
          </button>
          <button
            className={activeTab === 'progress' ? 'tab active' : 'tab'}
            onClick={() => setActiveTab('progress')}
          >
            📊 Progress
          </button>
          <button
            className={activeTab === 'comments' ? 'tab active' : 'tab'}
            onClick={() => setActiveTab('comments')}
          >
            💬 Comments ({comments.length})
          </button>
        </div>
      )}

      <div className="plan-content">
        {activeTab === 'overview' && (
          <div className="content-section">
            <h2>📝 Description</h2>
            <p className="plan-description">{plan.description}</p>
            {plan.exercises && plan.exercises.length > 0 && (
              <div className="exercises-preview">
                <h3>💪 Sample Exercises</h3>
                <div className="exercises-list">
                  {plan.exercises.slice(0, 3).map((ex, idx) => (
                    <div key={idx} className="exercise-item">
                      <span className="exercise-name">{ex.name}</span>
                      <span className="exercise-sets">{ex.sets} sets × {ex.reps} reps</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {activeTab === 'schedule' && canViewFullDetails && (
          <div className="content-section">
            <h2>📅 Workout Schedule</h2>
            {plan.schedule && plan.schedule.length > 0 ? (
              <div className="schedule-grid">
                {plan.schedule.map((day, idx) => (
                  <div key={idx} className="calendar-day-card">
                    <div className="day-header">
                      <span className="day-number">Day {day.day}</span>
                      <span className="workout-type-badge">{day.workoutType}</span>
                    </div>
                    <div className="day-content">
                      <div className="workout-duration">
                        <span className="meta-icon">⏱️</span>
                        {day.duration}
                      </div>
                      {day.exercises && (
                        <ul className="mini-exercise-list">
                          {day.exercises.slice(0, 4).map((ex, i) => (
                            <li key={i} className="mini-exercise-item">{ex}</li>
                          ))}
                          {day.exercises.length > 4 && (
                            <li className="more-exercises">
                              +{day.exercises.length - 4} more exercises
                            </li>
                          )}
                        </ul>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="no-content">No schedule available yet.</p>
            )}
          </div>
        )}

        {activeTab === 'progress' && canViewFullDetails && (
          <div className="content-section">
            <div className="progress-header">
              <h2>📊 Your Progress</h2>
              <button onClick={handleAddProgress} className="btn-primary">
                ➕ Log Workout
              </button>
            </div>
            {progress.length > 0 ? (
              <div className="progress-list">
                {progress.map((entry) => (
                  <div key={entry._id} className="progress-item">
                    <div className="progress-date">
                      {new Date(entry.workoutDate).toLocaleDateString()}
                    </div>
                    <div className="progress-status">
                      {entry.completed ? '✅ Completed' : '⏳ In Progress'}
                    </div>
                    {entry.notes && <p className="progress-notes">{entry.notes}</p>}
                  </div>
                ))}
              </div>
            ) : (
              <p className="no-content">No progress logged yet. Start your first workout!</p>
            )}
          </div>
        )}

        {activeTab === 'comments' && canViewFullDetails && (
          <div className="content-section">
            <h2>💬 Community Comments</h2>
            <form onSubmit={handleAddComment} className="comment-form">
              <div className="rating-input-section">
                <label>Your Rating:</label>
                <div className="rating-stars-selector">
                  {[5, 4, 3, 2, 1].map(r => (
                    <button
                      key={r}
                      type="button"
                      className={`star-btn ${rating >= r ? 'active' : ''}`}
                      onClick={() => setRating(r)}
                    >
                      ⭐
                    </button>
                  ))}
                  <span className="rating-display-text">{rating}/5</span>
                </div>
              </div>
              <textarea
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                placeholder="Share your experience with this plan..."
                rows="3"
                required
              />
              <button type="submit" className="btn-primary">Post Comment</button>
            </form>
            <div className="comments-list">
              {comments.length > 0 ? (
                comments.map((comment) => (
                  <div key={comment._id} className="comment-item">
                    <div className="comment-header">
                      <div className="comment-author-section">
                        <span className="comment-author">{comment.user?.name}</span>
                        <div className="comment-rating-display">
                          <span className="comment-rating-stars">
                            {'⭐'.repeat(comment.rating)}
                          </span>
                          <span className="comment-rating-value">{comment.rating}/5</span>
                        </div>
                      </div>
                      {comment.user?._id === user?.id && (
                        <button
                          onClick={() => handleDeleteComment(comment._id)}
                          className="delete-comment-btn"
                        >
                          🗑️
                        </button>
                      )}
                    </div>
                    <p className="comment-content">{comment.content}</p>
                    <span className="comment-date">
                      {new Date(comment.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                ))
              ) : (
                <p className="no-content">No comments yet. Be the first to review!</p>
              )}
            </div>
          </div>
        )}
      </div>

      <button onClick={() => navigate(-1)} className="back-btn">
        ← Back
      </button>
    </div>
  );
};

export default PlanDetails;
