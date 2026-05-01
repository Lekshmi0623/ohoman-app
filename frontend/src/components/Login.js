import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);
  const [showForgotModal, setShowForgotModal] = useState(false);
  const [resetEmail, setResetEmail] = useState('');
  const [resetLoading, setResetLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');
    
    try {
      const response = await axios.post('http://localhost:5000/api/auth/login', {
        email,
        password
      });
      
      console.log('Login response:', response.data);
      
      if (response.data.user) {
        // Store user data
        localStorage.setItem('userId', response.data.user.id);
        localStorage.setItem('userName', response.data.user.name);
        localStorage.setItem('userEmail', response.data.user.email);
        
        setSuccess('Login successful! Redirecting...');
        
        // Redirect to dashboard
        setTimeout(() => {
          navigate('/dashboard');
        }, 1000);
      } else {
        setError('Invalid email or password');
      }
    } catch (error) {
      console.error('Login error:', error);
      if (error.response && error.response.data) {
        setError(error.response.data.message || 'Login failed');
      } else {
        setError('Network error. Make sure the backend server is running.');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleForgotPassword = async () => {
    if (!resetEmail) {
      setError('Please enter your email address');
      return;
    }
    
    setResetLoading(true);
    try {
      await axios.post('http://localhost:5000/api/auth/forgot-password', {
        email: resetEmail
      });
      
      setSuccess('Password reset link has been sent to your email!');
      setTimeout(() => {
        setShowForgotModal(false);
        setResetEmail('');
        setTimeout(() => setSuccess(''), 3000);
      }, 2000);
    } catch (error) {
      setError(error.response?.data?.message || 'Email not found');
      setTimeout(() => setError(''), 3000);
    } finally {
      setResetLoading(false);
    }
  };

  return (
    <div className="premium-auth-container">
      <div className="premium-auth-bg">
        <div className="gradient-orb orb-1"></div>
        <div className="gradient-orb orb-2"></div>
        <div className="gradient-orb orb-3"></div>
      </div>
      
      <div className="premium-auth-card">
        <div className="premium-auth-header">
          <div className="auth-logo">
            <span className="logo-icon-premium">🏠</span>
            <span className="logo-text-premium">OhoMan</span>
          </div>
          <p className="auth-subtitle">Welcome Back!</p>
          <h2>Sign in to continue</h2>
        </div>
        
        <div className="premium-auth-body">
          {error && <div className="premium-alert error">{error}</div>}
          {success && <div className="premium-alert success">{success}</div>}
          
          <form onSubmit={handleSubmit}>
            <div className="premium-input-group">
              <label>📧 Email Address</label>
              <input 
                type="email" 
                placeholder="Enter your email" 
                value={email} 
                onChange={(e) => setEmail(e.target.value)} 
                required 
              />
            </div>
            
            <div className="premium-input-group">
              <label>🔒 Password</label>
              <div className="password-wrapper-premium">
                <input 
                  type={showPassword ? "text" : "password"} 
                  placeholder="Enter your password" 
                  value={password} 
                  onChange={(e) => setPassword(e.target.value)} 
                  required 
                />
                <span 
                  className="password-toggle-premium"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? '🙈' : '👁️'}
                </span>
              </div>
            </div>
            
            <div className="premium-forgot">
              <a href="#" onClick={(e) => { e.preventDefault(); setShowForgotModal(true); }}>
                Forgot Password?
              </a>
            </div>
            
            <button type="submit" className="premium-auth-btn" disabled={loading}>
              {loading ? <span className="btn-spinner"></span> : 'Sign In'}
              {!loading && ' →'}
            </button>
          </form>
          
          <div className="premium-auth-footer">
            <p>
              Don't have an account? 
              <Link to="/signup">Create Account</Link>
            </p>
          </div>
        </div>
      </div>

      {/* Forgot Password Modal */}
      {showForgotModal && (
        <div className="premium-modal-overlay" onClick={() => setShowForgotModal(false)}>
          <div className="premium-modal" onClick={(e) => e.stopPropagation()}>
            <div className="premium-modal-header">
              <h3>Reset Password</h3>
              <button className="premium-modal-close" onClick={() => setShowForgotModal(false)}>✕</button>
            </div>
            <div className="premium-modal-body">
              <p>Enter your email address and we'll send you a link to reset your password.</p>
              <div className="premium-input-group">
                <input 
                  type="email" 
                  placeholder="Enter your email" 
                  value={resetEmail} 
                  onChange={(e) => setResetEmail(e.target.value)} 
                />
              </div>
              <div className="premium-modal-actions">
                <button onClick={handleForgotPassword} disabled={resetLoading} className="premium-modal-btn primary">
                  {resetLoading ? 'Sending...' : 'Send Reset Link'}
                </button>
                <button onClick={() => setShowForgotModal(false)} className="premium-modal-btn secondary">
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Login;