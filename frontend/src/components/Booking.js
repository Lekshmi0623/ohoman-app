import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';

function Booking() {
  const { providerId } = useParams();
  const [provider, setProvider] = useState(null);
  const [location, setLocation] = useState('');
  const [bookingDate, setBookingDate] = useState('');
  const [specialInstructions, setSpecialInstructions] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(true);
  const [bookingLoading, setBookingLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    fetchProvider();
  }, []);

  const fetchProvider = async () => {
    try {
      const response = await axios.get(`http://localhost:5000/api/providers/${providerId}`);
      setProvider(response.data);
      setLoading(false);
    } catch (error) {
      console.error('Error:', error);
      setLoading(false);
    }
  };

  const handleBooking = async () => {
    if (!location) {
      setMessage('❌ Please enter your location');
      return;
    }

    setBookingLoading(true);
    try {
      await axios.post('http://localhost:5000/api/bookings/create', {
        userId: localStorage.getItem('userId'),
        providerId: providerId,
        location: location,
        bookingDate: bookingDate,
        specialInstructions: specialInstructions
      });
      
      setMessage('✅ Booking Confirmed Successfully!');
      setTimeout(() => navigate('/my-bookings'), 2000);
    } catch (error) {
      setMessage('❌ Booking failed. Please try again.');
    } finally {
      setBookingLoading(false);
    }
  };

  if (loading) {
    return (
      <div style={{ textAlign: 'center', padding: '50px', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', minHeight: '100vh' }}>
        <div style={{ color: 'white' }}>Loading booking details...</div>
      </div>
    );
  }

  if (!provider) {
    return (
      <div style={{ textAlign: 'center', padding: '50px', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', minHeight: '100vh' }}>
        <div style={{ color: 'white' }}>Provider not found</div>
        <button onClick={() => navigate('/dashboard')} style={{ marginTop: '20px', padding: '10px 20px', background: 'white', border: 'none', borderRadius: '8px' }}>Back to Dashboard</button>
      </div>
    );
  }

  const gst = Math.round(provider.price * 0.18);
  const total = Math.round(provider.price * 1.18);

  return (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', padding: '40px' }}>
      <div style={{ maxWidth: '900px', margin: '0 auto', background: 'white', borderRadius: '20px', overflow: 'hidden', boxShadow: '0 20px 40px rgba(0,0,0,0.1)' }}>
        
        {/* Header */}
        <div style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', padding: '30px', textAlign: 'center', color: 'white' }}>
          <h1 style={{ margin: 0, fontSize: '28px' }}>Confirm Your Booking</h1>
          <p style={{ margin: '10px 0 0', opacity: 0.9 }}>Review details and complete your service request</p>
        </div>

        {/* Content */}
        <div style={{ padding: '30px' }}>
          {/* Provider Card */}
          <div style={{ background: '#f8f9fa', borderRadius: '15px', padding: '20px', marginBottom: '30px', display: 'flex', gap: '20px', flexWrap: 'wrap', alignItems: 'center' }}>
            <div style={{ width: '70px', height: '70px', background: 'linear-gradient(135deg, #667eea, #764ba2)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '35px' }}>
              {provider.service === 'Electrician' && '⚡'}
              {provider.service === 'Plumber' && '💧'}
              {provider.service === 'Cleaning' && '🧹'}
              {provider.service === 'Carpentry' && '🪵'}
              {provider.service === 'Painting' && '🎨'}
              {!['Electrician', 'Plumber', 'Cleaning', 'Carpentry', 'Painting'].includes(provider.service) && '🔧'}
            </div>
            <div style={{ flex: 1 }}>
              <h2 style={{ margin: 0, color: '#333' }}>{provider.name}</h2>
              <div style={{ display: 'flex', gap: '10px', marginTop: '8px', flexWrap: 'wrap' }}>
                <span style={{ background: '#e9ecef', padding: '4px 12px', borderRadius: '20px', fontSize: '12px' }}>⭐ {provider.rating}</span>
                <span style={{ background: '#e9ecef', padding: '4px 12px', borderRadius: '20px', fontSize: '12px' }}>{provider.service}</span>
                <span style={{ background: '#e9ecef', padding: '4px 12px', borderRadius: '20px', fontSize: '12px' }}>{provider.city || provider.location}</span>
              </div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div style={{ fontSize: '12px', color: '#888' }}>Total Price</div>
              <div style={{ fontSize: '32px', fontWeight: 'bold', color: '#667eea' }}>₹{provider.price}</div>
            </div>
          </div>

          {/* Form */}
          <div>
            <div style={{ marginBottom: '25px' }}>
              <label style={{ display: 'block', marginBottom: '8px', color: '#333', fontWeight: '500' }}>📍 Service Location</label>
              <textarea 
                rows="3"
                placeholder="Enter your full address with landmark, pincode, etc."
                value={location} 
                onChange={(e) => setLocation(e.target.value)} 
                style={{ width: '100%', padding: '12px', border: '2px solid #e9ecef', borderRadius: '10px', fontSize: '14px' }}
                required
              />
            </div>

            <div style={{ marginBottom: '25px' }}>
              <label style={{ display: 'block', marginBottom: '8px', color: '#333', fontWeight: '500' }}>📅 Preferred Date</label>
              <input 
                type="date" 
                value={bookingDate} 
                onChange={(e) => setBookingDate(e.target.value)} 
                min={new Date().toISOString().split('T')[0]}
                style={{ width: '100%', padding: '12px', border: '2px solid #e9ecef', borderRadius: '10px', fontSize: '14px' }}
              />
            </div>

            <div style={{ marginBottom: '25px' }}>
              <label style={{ display: 'block', marginBottom: '8px', color: '#333', fontWeight: '500' }}>📝 Special Instructions (Optional)</label>
              <textarea 
                rows="2"
                placeholder="Any specific requirements for the service provider"
                value={specialInstructions} 
                onChange={(e) => setSpecialInstructions(e.target.value)} 
                style={{ width: '100%', padding: '12px', border: '2px solid #e9ecef', borderRadius: '10px', fontSize: '14px' }}
              />
            </div>

            {/* Price Summary */}
            <div style={{ background: '#f8f9fa', borderRadius: '15px', padding: '20px', margin: '25px 0' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0' }}>
                <span>Service Charge</span>
                <span>₹{provider.price}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0' }}>
                <span>GST (18%)</span>
                <span>₹{gst}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '12px 0', borderTop: '2px solid #e9ecef', marginTop: '8px', fontWeight: 'bold', fontSize: '18px' }}>
                <span>Total Amount</span>
                <span style={{ color: '#667eea' }}>₹{total}</span>
              </div>
            </div>

            {message && (
              <div style={{ 
                padding: '12px', 
                borderRadius: '10px', 
                margin: '15px 0',
                background: message.includes('✅') ? '#d4edda' : '#f8d7da',
                color: message.includes('✅') ? '#155724' : '#721c24',
                textAlign: 'center'
              }}>
                {message}
              </div>
            )}

            <div style={{ display: 'flex', gap: '15px', marginTop: '25px' }}>
              <button onClick={() => navigate('/dashboard')} style={{ flex: 1, padding: '14px', background: '#f8f9fa', border: '1px solid #e9ecef', borderRadius: '10px', cursor: 'pointer' }}>
                ← Back
              </button>
              <button onClick={handleBooking} disabled={bookingLoading} style={{ flex: 1, padding: '14px', background: 'linear-gradient(135deg, #48bb78, #38a169)', border: 'none', borderRadius: '10px', color: 'white', fontWeight: 'bold', cursor: 'pointer' }}>
                {bookingLoading ? 'Processing...' : '✅ Confirm Booking'}
              </button>
            </div>

            <div style={{ display: 'flex', gap: '12px', alignItems: 'center', justifyContent: 'center', marginTop: '25px', paddingTop: '20px', borderTop: '1px solid #e9ecef', fontSize: '12px', color: '#888' }}>
              <span>🔒</span>
              <p style={{ margin: 0 }}>Your booking is secure and confirmed instantly</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Booking;