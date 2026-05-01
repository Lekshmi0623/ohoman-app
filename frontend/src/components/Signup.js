import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';

function Signup() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validation
    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      return;
    }
    
    if (formData.password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }
    
    setLoading(true);
    setError('');
    setMessage('');
    
    try {
      // Signup request
      const response = await axios.post('http://localhost:5000/api/auth/signup', {
        name: formData.name, 
        email: formData.email, 
        password: formData.password
      });
      
      console.log('Signup response:', response.data);
      
      if (response.data.user) {
        // Store user data immediately after signup
        localStorage.setItem('userId', response.data.user.id);
        localStorage.setItem('userName', response.data.user.name);
        localStorage.setItem('userEmail', response.data.user.email);
        
        setMessage('Account created successfully! Redirecting to dashboard...');
        
        // Redirect to dashboard after 1 second
        setTimeout(() => {
          navigate('/dashboard');
        }, 1000);
      } else {
        setError('Signup failed. Please try again.');
        setLoading(false);
      }
    } catch (error) {
      console.error('Signup error:', error);
      if (error.response && error.response.data) {
        setError(error.response.data.message || 'Signup failed');
      } else {
        setError('Network error. Make sure the backend server is running.');
      }
      setLoading(false);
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
          <p className="auth-subtitle">Join Us Today!</p>
          <h2>Create an account</h2>
        </div>
        
        <div className="premium-auth-body">
          {message && <div className="premium-alert success">{message}</div>}
          {error && <div className="premium-alert error">{error}</div>}
          
          <form onSubmit={handleSubmit}>
            <div className="premium-input-group">
              <label>👤 Full Name</label>
              <input 
                type="text" 
                name="name"
                placeholder="Enter your full name" 
                value={formData.name} 
                onChange={handleChange} 
                required 
              />
            </div>
            
            <div className="premium-input-group">
              <label>📧 Email Address</label>
              <input 
                type="email" 
                name="email"
                placeholder="Enter your email" 
                value={formData.email} 
                onChange={handleChange} 
                required 
              />
            </div>
            
            <div className="premium-input-group">
              <label>🔒 Password</label>
              <div className="password-wrapper-premium">
                <input 
                  type={showPassword ? "text" : "password"} 
                  name="password"
                  placeholder="Create a password (min 6 characters)" 
                  value={formData.password} 
                  onChange={handleChange} 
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
            
            <div className="premium-input-group">
              <label>✓ Confirm Password</label>
              <div className="password-wrapper-premium">
                <input 
                  type={showConfirmPassword ? "text" : "password"} 
                  name="confirmPassword"
                  placeholder="Confirm your password" 
                  value={formData.confirmPassword} 
                  onChange={handleChange} 
                  required 
                />
                <span 
                  className="password-toggle-premium"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                >
                  {showConfirmPassword ? '🙈' : '👁️'}
                </span>
              </div>
            </div>
            
            <button type="submit" className="premium-auth-btn" disabled={loading}>
              {loading ? <span className="btn-spinner"></span> : 'Create Account'}
              {!loading && ' →'}
            </button>
          </form>
          
          <div className="premium-auth-footer">
            <p>
              Already have an account? 
              <Link to="/login">Sign In</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Signup;