import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';

function Dashboard() {
  const [providers, setProviders] = useState([]);
  const [filteredProviders, setFilteredProviders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [filters, setFilters] = useState({
    service: '',
    city: '',
    availableNow: false,
    sortBy: ''
  });
  const [cities, setCities] = useState([]);
  const [selectedProvider, setSelectedProvider] = useState(null);
  const [showQuickView, setShowQuickView] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    fetchProviders();
  }, []);

  useEffect(() => {
    applyFilters();
  }, [providers, filters]);

  const fetchProviders = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/providers');
      let providersData = Array.isArray(response.data) ? response.data : [];
      setProviders(providersData);
      setFilteredProviders(providersData);
      const uniqueCities = [...new Set(providersData.map(p => p.city).filter(Boolean))];
      setCities(uniqueCities);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching providers:', error);
      setError('Failed to load providers');
      setLoading(false);
    }
  };

  const applyFilters = () => {
    let filtered = [...providers];
    if (filters.service) filtered = filtered.filter(p => p.service === filters.service);
    if (filters.city) filtered = filtered.filter(p => p.city === filters.city);
    if (filters.availableNow) filtered = filtered.filter(p => p.availableNow === true);
    
    if (filters.sortBy === 'rating') filtered.sort((a, b) => b.rating - a.rating);
    else if (filters.sortBy === 'distance') filtered.sort((a, b) => a.distance - b.distance);
    else if (filters.sortBy === 'price-low') filtered.sort((a, b) => a.price - b.price);
    else if (filters.sortBy === 'price-high') filtered.sort((a, b) => b.price - a.price);
    
    setFilteredProviders(filtered);
  };

  const handleLogout = () => {
    localStorage.removeItem('userId');
    localStorage.removeItem('userName');
    navigate('/login');
  };

  const openQuickView = (provider) => {
    setSelectedProvider(provider);
    setShowQuickView(true);
  };

  const closeQuickView = () => {
    setShowQuickView(false);
    setSelectedProvider(null);
  };

  const services = ['Electrician', 'Plumber', 'Cleaning', 'Carpentry', 'Painting', 'AC Repair', 'Appliance Repair', 'Gardening'];

  if (loading) {
    return (
      <div className="loading-spinner">
        <div className="spinner"></div>
        <p>Loading amazing services...</p>
      </div>
    );
  }

  if (error) return <div className="error">{error}</div>;

  return (
    <div className="premium-dashboard">
      {/* Premium Navbar */}
      <nav className="premium-nav">
        <div className="nav-glow"></div>
        <div className="premium-container">
          <div className="logo-area">
            <div className="logo-icon">🏠</div>
            <div className="logo-text">
              <span className="logo-main">OhoMan</span>
              <span className="logo-sub">Premium Services</span>
            </div>
          </div>
          <div className="nav-actions">
            <Link to="/my-bookings" className="nav-btn">
              <span>📅</span>
              <span>My Bookings</span>
            </Link>
            <button onClick={handleLogout} className="nav-btn logout-btn">
              <span>🚪</span>
              <span>Logout</span>
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Banner */}
      <div className="hero-banner">
        <div className="hero-overlay"></div>
        <div className="hero-content-premium">
          <div className="welcome-badge">
            <span className="wave">👋</span>
            <span>Welcome back, {localStorage.getItem('userName') || 'User'}!</span>
          </div>
          <h1 className="hero-title">Find <span className="highlight">Trusted Professionals</span> Near You</h1>
          <p className="hero-subtitle">Connect with verified service providers at the best prices</p>
          <div className="hero-stats">
            <div className="hero-stat">
              <div className="hero-stat-number">{providers.length}+</div>
              <div className="hero-stat-label">Verified Pros</div>
            </div>
            <div className="hero-stat">
              <div className="hero-stat-number">{cities.length}</div>
              <div className="hero-stat-label">Cities</div>
            </div>
            <div className="hero-stat">
              <div className="hero-stat-number">4.8</div>
              <div className="hero-stat-label">Avg Rating</div>
            </div>
          </div>
        </div>
      </div>

      {/* Filter Section */}
      <div className="filter-section-premium">
        <div className="filter-header">
          <span className="filter-title">🔍 Find Your Service</span>
          <span className="filter-results">{filteredProviders.length} professionals found</span>
        </div>
        <div className="filter-grid-premium">
          <div className="filter-group-premium">
            <label>Service Category</label>
            <select onChange={(e) => setFilters({...filters, service: e.target.value})}>
              <option value="">All Services</option>
              {services.map(service => <option key={service} value={service}>{service}</option>)}
            </select>
          </div>
          <div className="filter-group-premium">
            <label>Location</label>
            <select onChange={(e) => setFilters({...filters, city: e.target.value})}>
              <option value="">All Cities</option>
              {cities.map(city => <option key={city} value={city}>{city}</option>)}
            </select>
          </div>
          <div className="filter-group-premium">
            <label>Sort By</label>
            <select onChange={(e) => setFilters({...filters, sortBy: e.target.value})}>
              <option value="">Recommended</option>
              <option value="rating">⭐ Top Rated</option>
              <option value="distance">📍 Nearest First</option>
              <option value="price-low">💰 Budget First</option>
              <option value="price-high">💰 Premium First</option>
            </select>
          </div>
          <div className="filter-group-premium checkbox-group">
            <label className="checkbox-label">
              <input type="checkbox" onChange={(e) => setFilters({...filters, availableNow: e.target.checked})} />
              <span className="checkbox-custom"></span>
              <span>Available Now</span>
            </label>
          </div>
        </div>
      </div>

      {/* Providers Grid */}
      {filteredProviders.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">🔍</div>
          <h3>No professionals found</h3>
          <p>Try adjusting your filters to find more options</p>
        </div>
      ) : (
        <div className="providers-premium-grid">
          {filteredProviders.map(provider => (
            <div key={provider._id} className="provider-premium-card">
              {provider.availableNow && <div className="premium-badge">Available Now</div>}
              <div className="card-premium-header">
                <div className="provider-premium-avatar">
                  {provider.service === 'Electrician' && '⚡'}
                  {provider.service === 'Plumber' && '💧'}
                  {provider.service === 'Cleaning' && '🧹'}
                  {provider.service === 'Carpentry' && '🪵'}
                  {provider.service === 'Painting' && '🎨'}
                  {!['Electrician', 'Plumber', 'Cleaning', 'Carpentry', 'Painting'].includes(provider.service) && '🔧'}
                </div>
                <div className="card-premium-info">
                  <h3 className="premium-name">{provider.name}</h3>
                  <div className="premium-rating">
                    <span className="stars">⭐ {provider.rating}</span>
                    <span className="reviews">(128 reviews)</span>
                  </div>
                </div>
                <div className="premium-price">
                  <span className="price-amount">₹{provider.price}</span>
                  <span className="price-unit">/ service</span>
                </div>
              </div>
              
              <div className="card-premium-body">
                <div className="premium-tags">
                  <span className="premium-tag">{provider.service}</span>
                  <span className="premium-tag">{provider.city || provider.location}</span>
                  <span className="premium-tag">{provider.distance || '2'} km away</span>
                </div>
                <div className="premium-features">
                  <div className="premium-feature">
                    <span>✅</span>
                    <span>Verified Professional</span>
                  </div>
                  <div className="premium-feature">
                    <span>🛡️</span>
                    <span>Insurance Covered</span>
                  </div>
                  <div className="premium-feature">
                    <span>💯</span>
                    <span>Work Guarantee</span>
                  </div>
                </div>
              </div>
              
              <div className="card-premium-footer">
                <button className="btn-quick-view" onClick={() => openQuickView(provider)}>
                  Quick View
                </button>
                <Link to={`/booking/${provider._id}`} className="btn-book-premium">
                  Book Now → 
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Quick View Modal */}
      {showQuickView && selectedProvider && (
        <div className="modal-overlay-quick" onClick={closeQuickView}>
          <div className="modal-content-quick" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close-quick" onClick={closeQuickView}>✕</button>
            
            <div className="modal-header-quick">
              <div className="modal-avatar-quick">
                {selectedProvider.service === 'Electrician' && '⚡'}
                {selectedProvider.service === 'Plumber' && '💧'}
                {selectedProvider.service === 'Cleaning' && '🧹'}
                {selectedProvider.service === 'Carpentry' && '🪵'}
                {selectedProvider.service === 'Painting' && '🎨'}
              </div>
              <div>
                <h2>{selectedProvider.name}</h2>
                <div className="modal-rating-quick">⭐ {selectedProvider.rating} · 128 reviews</div>
              </div>
            </div>

            <div className="modal-body-quick">
              <div className="modal-info-grid-quick">
                <div className="modal-info-item-quick">
                  <span className="modal-info-label-quick">Service</span>
                  <span className="modal-info-value-quick">{selectedProvider.service}</span>
                </div>
                <div className="modal-info-item-quick">
                  <span className="modal-info-label-quick">Location</span>
                  <span className="modal-info-value-quick">{selectedProvider.city || selectedProvider.location}</span>
                </div>
                <div className="modal-info-item-quick">
                  <span className="modal-info-label-quick">Distance</span>
                  <span className="modal-info-value-quick">{selectedProvider.distance || '2'} km</span>
                </div>
                <div className="modal-info-item-quick">
                  <span className="modal-info-label-quick">Experience</span>
                  <span className="modal-info-value-quick">{selectedProvider.experience || '5+ years'}</span>
                </div>
                <div className="modal-info-item-quick">
                  <span className="modal-info-label-quick">Phone</span>
                  <span className="modal-info-value-quick">{selectedProvider.phone || '+91 98765 43210'}</span>
                </div>
                <div className="modal-info-item-quick">
                  <span className="modal-info-label-quick">Price</span>
                  <span className="modal-info-value-quick price-highlight-quick">₹{selectedProvider.price}</span>
                </div>
              </div>

              <div className="modal-features-quick">
                <div className="modal-feature-quick">✅ Verified Professional</div>
                <div className="modal-feature-quick">🛡️ Insurance Covered</div>
                <div className="modal-feature-quick">💯 100% Work Guarantee</div>
                <div className="modal-feature-quick">🔧 Free Inspection</div>
              </div>

              <div className="modal-actions-quick">
                <button className="modal-cancel-quick" onClick={closeQuickView}>
                  Cancel
                </button>
                <Link to={`/booking/${selectedProvider._id}`} className="modal-book-quick" onClick={closeQuickView}>
                  Book Now →
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Dashboard;