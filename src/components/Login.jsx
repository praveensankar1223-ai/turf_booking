import { useState } from 'react';
import PropTypes from 'prop-types';
import Toast from './Toast';

function Login({ onLogin }) {
  const [isSignUp, setIsSignUp] = useState(true);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    name: ''
  });
  const [toast, setToast] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    setToast(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setToast(null);

    // Basic validation
    if (!formData.email || !formData.password) {
      setToast({ message: 'Please fill in all fields', type: 'error' });
      setIsLoading(false);
      return;
    }

    if (isSignUp && !formData.name) {
      setToast({ message: 'Please enter your name', type: 'error' });
      setIsLoading(false);
      return;
    }

    // Simulate API call
    setTimeout(() => {
      const user = {
        name: formData.name || formData.email.split('@')[0],
        email: formData.email
      };
      setToast({ 
        message: `Welcome ${user.name}! Login successful.`, 
        type: 'success' 
      });
      setTimeout(() => {
        localStorage.setItem('turfUser', JSON.stringify(user));
        onLogin(user);
        setIsLoading(false);
      }, 1000);
    }, 1000);
  };

  const toggleMode = () => {
    setIsSignUp(!isSignUp);
    setToast(null);
    setFormData({ email: '', password: '', name: '' });
  };

  return (
    <div className="split-login-container">
      {/* Toast Notifications */}
      {toast && (
        <Toast 
          message={toast.message} 
          type={toast.type} 
          onClose={() => setToast(null)}
        />
      )}
      
      {/* Decorative Shapes */}
      <div className="deco-shape deco-yellow"></div>
      <div className="deco-shape deco-red"></div>
      
      {/* Floating Circles */}
      <div className="bg-circle bg-circle-1"></div>
      <div className="bg-circle bg-circle-2"></div>
      <div className="bg-circle bg-circle-3"></div>
      <div className="bg-circle bg-circle-4"></div>
      
      <div className="split-login-wrapper">
        {/* Left Panel */}
        <div className="split-panel left-panel">
          <div className="panel-content" key={`panel-${isSignUp}`}>
            <div className="brand-logo">
              <span className="logo-icon">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
                  <line x1="16" y1="2" x2="16" y2="6"/>
                  <line x1="8" y1="2" x2="8" y2="6"/>
                  <line x1="3" y1="10" x2="21" y2="10"/>
                  <circle cx="12" cy="15" r="3"/>
                  <path d="M12 15V13"/>
                  <path d="M13.5 15.5L12 15"/>
                </svg>
              </span>
              <span className="logo-text">TurfMaster</span>
            </div>
            
            <h2 className="panel-title">
              {isSignUp ? 'Welcome Back!' : 'Hello, Friend!'}
            </h2>
            <p className="panel-subtitle">
              {isSignUp 
                ? 'To keep connected with us please login with your personal info'
                : 'Enter your personal details and start journey with us'
              }
            </p>
            
            <button className="switch-btn" onClick={toggleMode}>
              {isSignUp ? 'SIGN IN' : 'SIGN UP'}
            </button>
          </div>
        </div>

        {/* Right Panel */}
        <div className="split-panel right-panel">
          <div className="form-content" key={`form-${isSignUp}`}>
            <h2 className="form-title">
              {isSignUp ? 'Create Account' : 'Sign In'}
            </h2>
            
            <div className="social-login">
              <button className="social-btn" title="Facebook">
                <span>f</span>
              </button>
              <button className="social-btn" title="Google">
                <span>G+</span>
              </button>
              <button className="social-btn" title="LinkedIn">
                <span>in</span>
              </button>
            </div>

            <p className="form-divider">
              {isSignUp ? 'or use your email for registration:' : 'or use your account:'}
            </p>

            <form onSubmit={handleSubmit} className="split-form">
              {isSignUp && (
                <div className="input-wrapper">
                  <span className="input-icon">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
                    </svg>
                  </span>
                  <input
                    type="text"
                    name="name"
                    placeholder="Name"
                    value={formData.name}
                    onChange={handleInputChange}
                    className="split-input"
                  />
                </div>
              )}

              <div className="input-wrapper">
                <span className="input-icon">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
                  </svg>
                </span>
                <input
                  type="email"
                  name="email"
                  placeholder="Email"
                  value={formData.email}
                  onChange={handleInputChange}
                  className="split-input"
                  autoComplete="email"
                />
              </div>

              <div className="input-wrapper">
                <span className="input-icon">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm-6 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm3.1-9H8.9V6c0-1.71 1.39-3.1 3.1-3.1 1.71 0 3.1 1.39 3.1 3.1v2z"/>
                  </svg>
                </span>
                <input
                  type="password"
                  name="password"
                  placeholder="Password"
                  value={formData.password}
                  onChange={handleInputChange}
                  className="split-input"
                  autoComplete={isSignUp ? 'new-password' : 'current-password'}
                />
              </div>

              {!isSignUp && (
                <a href="#" className="forgot-link">Forgot your password?</a>
              )}

              <button type="submit" className="submit-btn-split" disabled={isLoading}>
                {isLoading ? 'Loading...' : (isSignUp ? 'SIGN UP' : 'SIGN IN')}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

Login.propTypes = {
  onLogin: PropTypes.func.isRequired
};

export default Login;
