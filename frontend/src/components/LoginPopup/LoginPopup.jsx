import React, { useEffect, useRef, useState, useContext } from 'react';
import { StoreContext } from '../../context/StoreContext';
import './LoginPopup.css';

const LoginPopup = ({ show, onClose, initialIsLogin }) => {
  const { loginUser, registerUser } = useContext(StoreContext);
  const [isLogin, setIsLogin] = useState(true);
  const [agreedToTerms, setAgreedToTerms] = useState(false);
  const modalRef = useRef(null);

  useEffect(() => {
    if (initialIsLogin !== undefined) {
      setIsLogin(initialIsLogin);
      setAgreedToTerms(false);
    }
  }, [initialIsLogin]);

  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === 'Escape' && show) {
        onClose();
      }
    };

    if (show) {
      document.body.style.overflow = 'hidden';
      document.addEventListener('keydown', handleEsc);
    }

    return () => {
      document.body.style.overflow = 'unset';
      document.removeEventListener('keydown', handleEsc);
    };
  }, [show, onClose]);

  if (!show) return null;

  const toggleLogin = () => {
    setIsLogin(!isLogin);
    setAgreedToTerms(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const username = formData.get('username') || '';
    const email = formData.get('email');
    const password = formData.get('password');
    if (isLogin) {
      const success = loginUser(username, email, password, agreedToTerms);
      if (!success) {
        setIsLogin(false); // Switch to register mode
      }
    } else {
      registerUser(username, email, password);
    }
  };

  const handleForgotPassword = () => {
    alert('Forgot password? Please contact support@example.com');
  };

  return (
    <div className="login-popup-overlay" ref={modalRef} onClick={onClose}>
      <div className="login-popup-content" onClick={(e) => e.stopPropagation()}>
        <div className="login-popup-header">
          <h2>{isLogin ? 'Login' : 'Create Account'}</h2>
          <button className="close-btn" onClick={onClose}>&times;</button>
        </div>
        <form onSubmit={handleSubmit} className="login-form">
          <div className="form-group">
            <label htmlFor="username">Username</label>
            <input
              id="username"
              type="text"
              name="username"
              placeholder="Enter your username"
            />
            <label htmlFor="email">Email</label>
            <input
              id="email"
              type="email"
              name="email"
              required
              placeholder="Enter your email"
            />
          </div>
          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              id="password"
              type="password"
              name="password"
              required
              placeholder="Enter your password"
            />
          </div>
          {isLogin ? (
            <>
              <div className="form-group checkbox-group">
                <label className="checkbox-label">
                  <input
                    type="checkbox"
                    checked={agreedToTerms}
                    onChange={(e) => setAgreedToTerms(e.target.checked)}
                  />
                  By Continuing, I agree to the terms and conditions.
                </label>
              </div>
              <p className="forgot-password">
                <span onClick={handleForgotPassword}>Forgot Password?</span>
              </p>
            </>
          ) : null}
          <button type="submit" className="login-btn" disabled={isLogin && !agreedToTerms}>
            {isLogin ? 'Login' : 'Create Account'}
          </button>
        </form>
        <p className="signup-link">
          {isLogin ? "Don't have an account?" : "Already have an account? Login here."}{' '}
          <span onClick={toggleLogin} style={{ cursor: 'pointer', color: '#007bff' }}>
            {isLogin ? 'Create Account' : 'Sign In'}
          </span>
        </p>
      </div>
    </div>
  );
};

export default LoginPopup;
