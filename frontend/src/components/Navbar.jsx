import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Navbar.css';

const Navbar = () => {
  const { isAuthenticated, user, logout, isTrainer } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-brand">
          <img src="/favicon.svg" alt="F" className="navbar-logo" /> FitPlanHub
        </Link>
        <div className="navbar-links">
          <Link to="/health-guide" className="nav-link">
            <span className="nav-icon">🏥</span> HEALTH GUIDE
          </Link>
          <Link to="/trainers" className="nav-link">
            <span className="nav-icon">🏆</span> TRAINERS
          </Link>
          {isAuthenticated ? (
            <>
              {isTrainer ? (
                <Link to="/trainer/dashboard" className="nav-link">
                  Dashboard
                </Link>
              ) : (
                <>
                  <Link to="/feed" className="nav-link">
                    My Feed
                  </Link>
                  <Link to="/profile" className="nav-link">
                    👤 Profile
                  </Link>
                </>
              )}
              <span className="nav-user">Welcome, {user?.name}</span>
              <button onClick={handleLogout} className="nav-button">
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="nav-link">
                Login
              </Link>
              <Link to="/signup" className="nav-button">
                Sign Up
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

