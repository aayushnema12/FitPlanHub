import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, useLocation, Link } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import './PaymentConfirmation.css';

const PaymentConfirmation = () => {
  const { planId } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [plan, setPlan] = useState(location.state?.plan || null);
  const [paymentDetails] = useState(location.state?.paymentDetails || null);
  const [transactionId] = useState(location.state?.transactionId || null);
  const [loading, setLoading] = useState(!plan);

  useEffect(() => {
    if (!plan) {
      fetchPlan();
    }
  }, [planId]);

  const fetchPlan = async () => {
    try {
      const response = await axios.get(`/api/plans/${planId}`);
      setPlan(response.data);
    } catch (error) {
      console.error('Error fetching plan:', error);
    } finally {
      setLoading(false);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  if (loading) {
    return <div className="loading">Loading confirmation...</div>;
  }

  if (!plan) {
    return <div className="error">Plan not found</div>;
  }

  return (
    <div className="confirmation-page">
      <div className="confirmation-container no-print">
        <div className="success-icon">
          <div className="checkmark-circle">
            <span className="checkmark">✓</span>
          </div>
        </div>

        <h1>Payment Successful!</h1>
        <p className="confirmation-subtitle">
          Your subscription has been confirmed. You now have full access to the plan.
        </p>

        <div className="confirmation-details">
          <div className="detail-card">
            <h2>Plan Details</h2>
            <div className="detail-item">
              <span className="detail-label">Plan Name</span>
              <span className="detail-value">{plan.title}</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Trainer</span>
              <span className="detail-value">{plan.trainer?.name}</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Duration</span>
              <span className="detail-value">{plan.duration} {plan.durationUnit || 'days'}</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Amount Paid</span>
              <span className="detail-value price">₹{plan.price}</span>
            </div>
          </div>

          {paymentDetails && (
            <div className="detail-card">
              <h2>Payment Information</h2>
              <div className="detail-item">
                <span className="detail-label">Payment Method</span>
                <span className="detail-value">
                  {paymentDetails.cardType === 'visa' && '💳'}
                  {paymentDetails.cardType === 'mastercard' && '💳'}
                  {paymentDetails.cardType === 'amex' && '💳'}
                  {' '}
                  {paymentDetails.cardType?.charAt(0).toUpperCase() + paymentDetails.cardType?.slice(1)}
                  {' •••• '}
                  {paymentDetails.last4}
                </span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Transaction ID</span>
                <span className="detail-value">{transactionId || 'TXN' + Date.now().toString().slice(-8)}</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Date</span>
                <span className="detail-value">{new Date().toLocaleDateString()}</span>
              </div>
            </div>
          )}
        </div>

        <div className="confirmation-actions">
          <button onClick={handlePrint} className="btn-print-receipt">
            🖨️ Print Receipt
          </button>
          <Link to={`/plans/${planId}`} className="btn-view-plan">
            View Plan Details
          </Link>
          <Link to="/feed" className="btn-go-feed">
            Go to My Feed
          </Link>
        </div>
      </div>

      {/* Printable Receipt Section - Hidden on screen, visible on print */}
      <div className="printable-receipt">
        <div className="receipt-header">
          <h1>FITPLAN HUB</h1>
          <p>Official Payment Receipt</p>
        </div>

        <div className="receipt-body">
          <div className="receipt-row">
            <span className="receipt-label">Date:</span>
            <span className="receipt-value">{new Date().toLocaleString()}</span>
          </div>
          <div className="receipt-row">
            <span className="receipt-label">Transaction ID:</span>
            <span className="receipt-value">{transactionId || 'TXN' + Date.now().toString().slice(-8)}</span>
          </div>

          <hr className="receipt-divider" />

          <div className="receipt-section-title">Payer Details</div>
          <div className="receipt-row">
            <span className="receipt-label">Name:</span>
            <span className="receipt-value">{user?.name || 'Guest User'}</span>
          </div>
          <div className="receipt-row">
            <span className="receipt-label">Email:</span>
            <span className="receipt-value">{user?.email || 'N/A'}</span>
          </div>

          <hr className="receipt-divider" />

          <div className="receipt-section-title">Subscription Details</div>
          <div className="receipt-row">
            <span className="receipt-label">Plan:</span>
            <span className="receipt-value">{plan.title}</span>
          </div>
          <div className="receipt-row">
            <span className="receipt-label">Trainer:</span>
            <span className="receipt-value">{plan.trainer?.name}</span>
          </div>
          <div className="receipt-row">
            <span className="receipt-label">Duration:</span>
            <span className="receipt-value">{plan.duration} {plan.durationUnit || 'days'}</span>
          </div>

          <hr className="receipt-divider" />

          <div className="receipt-total-row">
            <span className="receipt-label">Total Amount Paid:</span>
            <span className="receipt-total-value">₹{plan.price}</span>
          </div>
        </div>

        <div className="receipt-footer">
          <p>Thank you for choosing FitPlan Hub!</p>
          <p className="website-url">www.fitplanhub.com</p>
        </div>
      </div>
    </div>
  );
};

export default PaymentConfirmation;

