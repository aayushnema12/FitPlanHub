import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import LandingPage from './pages/LandingPage';
import Login from './pages/Login';
import Signup from './pages/Signup';
import TrainerList from './pages/TrainerList';
import Footer from './components/Footer';
import TrainerDashboard from './pages/TrainerDashboard';
import PlanDetails from './pages/PlanDetails';
import UserFeed from './pages/UserFeed';
import TrainerProfile from './pages/TrainerProfile';
import UserProfile from './pages/UserProfile';
import HealthGuide from './pages/HealthGuide';
import Payment from './pages/Payment';
import PaymentConfirmation from './pages/PaymentConfirmation';
import ProtectedRoute from './components/ProtectedRoute';
import Navbar from './components/Navbar';

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="App">
          <Navbar />
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/trainers" element={<TrainerList />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route
              path="/trainer/dashboard"
              element={
                <ProtectedRoute>
                  <TrainerDashboard />
                </ProtectedRoute>
              }
            />
            <Route path="/plans/:id" element={<PlanDetails />} />
            <Route
              path="/feed"
              element={
                <ProtectedRoute>
                  <UserFeed />
                </ProtectedRoute>
              }
            />
            <Route path="/trainer/:id" element={<TrainerProfile />} />
            <Route
              path="/profile"
              element={
                <ProtectedRoute>
                  <UserProfile />
                </ProtectedRoute>
              }
            />
            <Route path="/health-guide" element={<HealthGuide />} />
            <Route
              path="/payment/:planId"
              element={
                <ProtectedRoute>
                  <Payment />
                </ProtectedRoute>
              }
            />
            <Route
              path="/payment/confirmation/:planId"
              element={
                <ProtectedRoute>
                  <PaymentConfirmation />
                </ProtectedRoute>
              }
            />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
          <Footer />
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;

