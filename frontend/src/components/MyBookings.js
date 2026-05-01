import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

function MyBookings() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    try {
      const userId = localStorage.getItem('userId');
      const response = await axios.get(`http://localhost:5000/api/bookings/user/${userId}`);
      setBookings(response.data);
      setLoading(false);
    } catch (error) {
      console.error('Error:', error);
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div style={{ textAlign: 'center', padding: '50px', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', minHeight: '100vh', color: 'white' }}>
        Loading your bookings...
      </div>
    );
  }

  return (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', padding: '40px' }}>
      <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
        <div style={{ background: 'white', borderRadius: '20px', padding: '30px', marginBottom: '20px', textAlign: 'center' }}>
          <h1 style={{ margin: 0, color: '#333' }}>📅 My Bookings</h1>
          <p style={{ color: '#666' }}>Track all your service appointments</p>
          <Link to="/dashboard" style={{ display: 'inline-block', marginTop: '15px', color: '#667eea', textDecoration: 'none' }}>← Back to Dashboard</Link>
        </div>

        {bookings.length === 0 ? (
          <div style={{ background: 'white', borderRadius: '20px', padding: '60px', textAlign: 'center' }}>
            <div style={{ fontSize: '60px', marginBottom: '20px' }}>📅</div>
            <h3>No bookings yet</h3>
            <p>Book your first service to get started</p>
            <Link to="/dashboard" style={{ display: 'inline-block', marginTop: '20px', padding: '12px 30px', background: 'linear-gradient(135deg, #667eea, #764ba2)', color: 'white', textDecoration: 'none', borderRadius: '10px' }}>Browse Services</Link>
          </div>
        ) : (
          <div style={{ display: 'grid', gap: '20px' }}>
            {bookings.map(booking => (
              <div key={booking._id} style={{ background: 'white', borderRadius: '15px', padding: '20px', boxShadow: '0 2px 10px rgba(0,0,0,0.05)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px', flexWrap: 'wrap' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                    <div style={{ width: '50px', height: '50px', background: 'linear-gradient(135deg, #667eea, #764ba2)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '24px' }}>
                      {booking.service === 'Electrician' && '⚡'}
                      {booking.service === 'Plumber' && '💧'}
                      {booking.service === 'Cleaning' && '🧹'}
                      {!['Electrician', 'Plumber', 'Cleaning'].includes(booking.service) && '🔧'}
                    </div>
                    <div>
                      <h3 style={{ margin: 0, color: '#333' }}>{booking.provider?.name || 'Service Provider'}</h3>
                      <p style={{ margin: '5px 0 0', color: '#667eea', fontSize: '13px' }}>{booking.service}</p>
                    </div>
                  </div>
                  <div style={{ background: '#d4edda', padding: '5px 15px', borderRadius: '20px', color: '#155724', fontSize: '12px', fontWeight: 'bold' }}>
                    ✅ Confirmed
                  </div>
                </div>
                <div style={{ borderTop: '1px solid #e9ecef', paddingTop: '15px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', flexWrap: 'wrap', gap: '10px' }}>
                    <span>📍 {booking.location}</span>
                    <span>💰 ₹{booking.price}</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '10px' }}>
                    <span>📅 {new Date(booking.createdAt).toLocaleDateString()}</span>
                    <span>🆔 #{booking._id.slice(-8)}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default MyBookings;