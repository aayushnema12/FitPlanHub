import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import './Payment.css';

const Payment = () => {
  const { planId } = useParams();
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const [plan, setPlan] = useState(null);
  const [loading, setLoading] = useState(true);
  const [processing, setProcessing] = useState(false);
  const [formData, setFormData] = useState({
    cardNumber: '',
    cardHolder: '',
    expiryMonth: '',
    expiryYear: '',
    cvv: '',
    cardType: ''
  });
  const [errors, setErrors] = useState({});

  React.useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }
    fetchPlan();
  }, [planId, isAuthenticated]);

  const fetchPlan = async () => {
    try {
      const response = await axios.get(`/api/plans/${planId}`);
      setPlan(response.data);
    } catch (error) {
      console.error('Error fetching plan:', error);
      navigate('/');
    } finally {
      setLoading(false);
    }
  };

  const detectCardType = (number) => {
    const num = number.replace(/\s/g, '');
    if (/^4/.test(num)) return 'visa';
    if (/^5[1-5]/.test(num)) return 'mastercard';
    if (/^3[47]/.test(num)) return 'amex';
    return 'unknown';
  };

  const formatCardNumber = (value) => {
    const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    const matches = v.match(/\d{4,16}/g);
    const match = matches && matches[0] || '';
    const parts = [];
    for (let i = 0, len = match.length; i < len; i += 4) {
      parts.push(match.substring(i, i + 4));
    }
    if (parts.length) {
      return parts.join(' ');
    } else {
      return v;
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;

    if (name === 'cardNumber') {
      const formatted = formatCardNumber(value);
      const cardType = detectCardType(formatted);
      setFormData({
        ...formData,
        cardNumber: formatted,
        cardType
      });
    } else {
      setFormData({
        ...formData,
        [name]: value
      });
    }

    // Clear error for this field
    if (errors[name]) {
      setErrors({ ...errors, [name]: '' });
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.cardNumber || formData.cardNumber.replace(/\s/g, '').length < 13) {
      newErrors.cardNumber = 'Please enter a valid card number';
    }

    if (!formData.cardHolder || formData.cardHolder.length < 3) {
      newErrors.cardHolder = 'Please enter cardholder name';
    }

    if (!formData.expiryMonth || !formData.expiryYear) {
      newErrors.expiry = 'Please select expiry date';
    } else {
      const expiryDate = new Date(2000 + parseInt(formData.expiryYear), parseInt(formData.expiryMonth) - 1);
      const today = new Date();
      if (expiryDate < today) {
        newErrors.expiry = 'Card has expired';
      }
    }

    if (!formData.cvv || formData.cvv.length < 3) {
      newErrors.cvv = 'Please enter CVV';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setProcessing(true);

    try {
      // Simulate payment processing delay
      await new Promise(resolve => setTimeout(resolve, 2000));

      // Process subscription after payment
      const response = await axios.post(`/api/subscriptions/${planId}`, {
        paymentMethod: 'card',
        cardType: formData.cardType,
        last4: formData.cardNumber.replace(/\s/g, '').slice(-4)
      });

      // Navigate to confirmation page
      navigate(`/payment/confirmation/${planId}`, {
        state: {
          plan: plan,
          paymentDetails: {
            cardType: formData.cardType,
            last4: formData.cardNumber.replace(/\s/g, '').slice(-4),
            amount: plan.price
          },
          transactionId: response.data.subscription.transactionId
        }
      });
    } catch (error) {
      alert(error.response?.data?.message || 'Payment processing failed. Please try again.');
      setProcessing(false);
    }
  };

  if (loading) {
    return <div className="loading">💳 Loading payment...</div>;
  }

  if (!plan) {
    return <div className="error">Plan not found</div>;
  }

  const currentYear = new Date().getFullYear();
  const years = Array.from({ length: 10 }, (_, i) => currentYear + i);
  const months = Array.from({ length: 12 }, (_, i) => {
    const month = i + 1;
    return month.toString().padStart(2, '0');
  });

  return (
    <div className="payment-page">
      <div className="payment-container">
        <div className="payment-header">
          <h1>💳 Secure Payment</h1>
          <p className="payment-subtitle">Complete your subscription purchase</p>
        </div>

        <div className="payment-content">
          <div className="order-summary">
            <h2>Order Summary</h2>
            <div className="summary-card">
              <div className="plan-info-summary">
                <h3>{plan.title}</h3>
                <p className="trainer-name-summary">by {plan.trainer?.name}</p>
                <div className="plan-details-summary">
                  <span>Duration: {plan.duration} {plan.durationUnit || 'days'}</span>
                </div>
              </div>
              <div className="price-summary">
                <span className="price-label">Total Amount</span>
                <span className="price-value">₹{plan.price}</span>
              </div>
            </div>
            <div className="security-badge">
              <span className="lock-icon">🔒</span>
              <span>Secure Payment • Your data is encrypted</span>
            </div>
          </div>

          <div className="payment-form-section">
            <h2>Payment Details</h2>
            <form onSubmit={handleSubmit} className="payment-form">
              <div className="form-group">
                <label>Card Number</label>
                <div className="card-input-wrapper">
                  <input
                    type="text"
                    name="cardNumber"
                    value={formData.cardNumber}
                    onChange={handleInputChange}
                    placeholder="1234 5678 9012 3456"
                    maxLength="19"
                    className={errors.cardNumber ? 'error' : ''}
                    required
                  />
                  {formData.cardType && formData.cardType !== 'unknown' && (
                    <span className="card-type-icon">
                      {formData.cardType === 'visa' && '💳'}
                      {formData.cardType === 'mastercard' && '💳'}
                      {formData.cardType === 'amex' && '💳'}
                    </span>
                  )}
                </div>
                {errors.cardNumber && <span className="error-message">{errors.cardNumber}</span>}
              </div>

              <div className="form-group">
                <label>Cardholder Name</label>
                <input
                  type="text"
                  name="cardHolder"
                  value={formData.cardHolder}
                  onChange={handleInputChange}
                  placeholder="John Doe"
                  className={errors.cardHolder ? 'error' : ''}
                  required
                />
                {errors.cardHolder && <span className="error-message">{errors.cardHolder}</span>}
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Expiry Date</label>
                  <div className="expiry-inputs">
                    <select
                      name="expiryMonth"
                      value={formData.expiryMonth}
                      onChange={handleInputChange}
                      className={errors.expiry ? 'error' : ''}
                      required
                    >
                      <option value="">Month</option>
                      {months.map(month => (
                        <option key={month} value={month}>{month}</option>
                      ))}
                    </select>
                    <select
                      name="expiryYear"
                      value={formData.expiryYear}
                      onChange={handleInputChange}
                      className={errors.expiry ? 'error' : ''}
                      required
                    >
                      <option value="">Year</option>
                      {years.map(year => (
                        <option key={year} value={year.toString().slice(-2)}>{year}</option>
                      ))}
                    </select>
                  </div>
                  {errors.expiry && <span className="error-message">{errors.expiry}</span>}
                </div>

                <div className="form-group">
                  <label>CVV</label>
                  <input
                    type="text"
                    name="cvv"
                    value={formData.cvv}
                    onChange={handleInputChange}
                    placeholder="123"
                    maxLength="4"
                    className={errors.cvv ? 'error' : ''}
                    required
                  />
                  {errors.cvv && <span className="error-message">{errors.cvv}</span>}
                </div>
              </div>

              <div className="payment-actions">
                <button
                  type="button"
                  onClick={() => navigate(-1)}
                  className="btn-cancel"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="btn-pay"
                  disabled={processing}
                >
                  {processing ? (
                    <>
                      <span className="spinner"></span>
                      Processing...
                    </>
                  ) : (
                    `Pay ₹${plan.price}`
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Payment;

