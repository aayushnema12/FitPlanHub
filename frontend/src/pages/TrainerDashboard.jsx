import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import './TrainerDashboard.css';

const TrainerDashboard = () => {
  const [plans, setPlans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingPlan, setEditingPlan] = useState(null);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    price: '',
    duration: '',
    durationUnit: 'days',
    schedule: [{ day: 1, workoutType: '', duration: '', exercises: [] }]
  });

  useEffect(() => {
    fetchPlans();
  }, []);

  const fetchPlans = async () => {
    try {
      const response = await axios.get('/api/trainer/plans');
      setPlans(response.data);
    } catch (error) {
      console.error('Error fetching plans:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleScheduleChange = (index, field, value) => {
    const newSchedule = [...formData.schedule];
    newSchedule[index] = { ...newSchedule[index], [field]: value };
    setFormData({ ...formData, schedule: newSchedule });
  };

  const addScheduleDay = () => {
    setFormData({
      ...formData,
      schedule: [...formData.schedule, { day: formData.schedule.length + 1, workoutType: '', duration: '', exercises: [] }]
    });
  };

  const removeScheduleDay = (index) => {
    const newSchedule = formData.schedule.filter((_, i) => i !== index);
    setFormData({ ...formData, schedule: newSchedule });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingPlan) {
        await axios.put(`/api/trainer/plans/${editingPlan._id}`, formData);
      } else {
        await axios.post('/api/trainer/plans', formData);
      }
      fetchPlans();
      resetForm();
    } catch (error) {
      alert(error.response?.data?.message || 'Error saving plan');
    }
  };

  const handleEdit = (plan) => {
    setEditingPlan(plan);
    setFormData({
      title: plan.title,
      description: plan.description,
      price: plan.price,
      duration: plan.duration,
      durationUnit: plan.durationUnit || 'days',
      schedule: plan.schedule && plan.schedule.length > 0 ? plan.schedule : [{ day: 1, workoutType: '', duration: '', exercises: [] }]
    });
    setShowForm(true);
  };

  const handleDelete = async (planId) => {
    if (!window.confirm('Are you sure you want to delete this plan?')) {
      return;
    }
    try {
      await axios.delete(`/api/trainer/plans/${planId}`);
      fetchPlans();
    } catch (error) {
      alert(error.response?.data?.message || 'Error deleting plan');
    }
  };

  const resetForm = () => {
    setFormData({
      title: '',
      description: '',
      price: '',
      duration: '',
      durationUnit: 'days',
      schedule: [{ day: 1, workoutType: '', duration: '', exercises: [] }]
    });
    setEditingPlan(null);
    setShowForm(false);
  };

  if (loading) {
    return <div className="loading">💪 Loading your plans...</div>;
  }

  return (
    <div className="trainer-dashboard">
      <div className="dashboard-header">
        <div>
          <h1>🏋️ Trainer Dashboard</h1>
          <p className="dashboard-subtitle">Manage your fitness plans and track performance</p>
        </div>
        <button onClick={() => setShowForm(!showForm)} className="btn-primary">
          {showForm ? '❌ Cancel' : '➕ Create New Plan'}
        </button>
      </div>

      {showForm && (
        <div className="plan-form-card">
          <h2>{editingPlan ? '✏️ Edit Plan' : '✨ Create New Plan'}</h2>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>📝 Title</label>
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleInputChange}
                placeholder="e.g., Fat Loss Beginner Plan"
                required
              />
            </div>
            <div className="form-group">
              <label>📄 Description</label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleInputChange}
                rows="4"
                placeholder="Describe your fitness plan..."
                required
              />
            </div>
            <div className="form-row">
              <div className="form-group">
                <label>💰 Price (₹)</label>
                <input
                  type="number"
                  name="price"
                  value={formData.price}
                  onChange={handleInputChange}
                  min="0"
                  step="0.01"
                  required
                />
              </div>
              <div className="form-group">
                <label>⏱️ Duration</label>
                <input
                  type="number"
                  name="duration"
                  value={formData.duration}
                  onChange={handleInputChange}
                  min="1"
                  required
                />
              </div>
              <div className="form-group">
                <label>📅 Unit</label>
                <select
                  name="durationUnit"
                  value={formData.durationUnit}
                  onChange={handleInputChange}
                >
                  <option value="days">Days</option>
                  <option value="weeks">Weeks</option>
                  <option value="months">Months</option>
                </select>
              </div>
            </div>

            <div className="schedule-section">
              <div className="schedule-header">
                <label>📅 Workout Schedule (Optional)</label>
                <button type="button" onClick={addScheduleDay} className="btn-add-day">
                  ➕ Add Day
                </button>
              </div>
              {formData.schedule.map((day, index) => (
                <div key={index} className="schedule-day-form">
                  <div className="schedule-day-header">
                    <span className="day-number">Day {day.day}</span>
                    {formData.schedule.length > 1 && (
                      <button type="button" onClick={() => removeScheduleDay(index)} className="btn-remove">
                        🗑️
                      </button>
                    )}
                  </div>
                  <div className="schedule-inputs">
                    <input
                      type="text"
                      placeholder="Workout Type (e.g., Upper Body)"
                      value={day.workoutType}
                      onChange={(e) => handleScheduleChange(index, 'workoutType', e.target.value)}
                    />
                    <input
                      type="text"
                      placeholder="Duration (e.g., 45 min)"
                      value={day.duration}
                      onChange={(e) => handleScheduleChange(index, 'duration', e.target.value)}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="form-actions">
              <button type="submit" className="btn-primary">
                {editingPlan ? '💾 Update Plan' : '✨ Create Plan'}
              </button>
              <button type="button" onClick={resetForm} className="btn-secondary">
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="plans-section">
        <h2>📋 My Plans ({plans.length})</h2>
        {plans.length === 0 ? (
          <div className="no-plans">
            <div className="no-plans-icon">💪</div>
            <p>You haven't created any plans yet. Create your first plan!</p>
          </div>
        ) : (
          <div className="plans-grid">
            {plans.map((plan) => (
              <div key={plan._id} className="plan-card">
                <div className="plan-card-header">
                  <h3>{plan.title}</h3>
                  {plan.averageRating > 0 && (
                    <span className="plan-rating-badge">
                      ⭐ {plan.averageRating.toFixed(1)}
                    </span>
                  )}
                </div>
                <p className="plan-description">{plan.description}</p>
                <div className="plan-stats">
                  <div className="stat">
                    <span className="stat-icon">💰</span>
                    <span className="plan-price">₹{plan.price}</span>
                  </div>
                  <div className="stat">
                    <span className="stat-icon">⏱️</span>
                    <span className="plan-duration">
                      {plan.duration} {plan.durationUnit || 'days'}
                    </span>
                  </div>
                  <div className="stat">
                    <span className="stat-icon">👥</span>
                    <span>{plan.subscribers?.length || 0} subscribers</span>
                  </div>
                </div>
                <div className="plan-actions">
                  <Link to={`/plans/${plan._id}`} className="btn-view">
                    👁️ View
                  </Link>
                  <button onClick={() => handleEdit(plan)} className="btn-edit">
                    ✏️ Edit
                  </button>
                  <button onClick={() => handleDelete(plan._id)} className="btn-delete">
                    🗑️ Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default TrainerDashboard;
