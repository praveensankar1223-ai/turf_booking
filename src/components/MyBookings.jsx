import { useState, useEffect } from 'react';
import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

function MyBookings() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState({ type: '', text: '' });
  const [searchEmail, setSearchEmail] = useState('');

  useEffect(() => {
    fetchBookings();

    const handleBookingsUpdated = () => fetchBookings();
    window.addEventListener('bookingsUpdated', handleBookingsUpdated);

    return () => {
      window.removeEventListener('bookingsUpdated', handleBookingsUpdated);
    };
  }, []);

  const getLocalBookings = () => {
    try {
      return JSON.parse(localStorage.getItem('localBookings') || '[]');
    } catch {
      return [];
    }
  };

  const saveLocalBookings = (bookings) => {
    localStorage.setItem('localBookings', JSON.stringify(bookings));
  };

  const fetchBookings = async () => {
    try {
      const response = await axios.get(`${API_URL}/bookings`);
      const localBookings = getLocalBookings();
      const merged = [...localBookings, ...(Array.isArray(response.data) ? response.data : [])];
      setBookings(merged);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching bookings:', error);
      const localBookings = getLocalBookings();
      setBookings(localBookings);
      setMessage({ type: 'error', text: 'Failed to load bookings from server; showing local bookings.' });
      setLoading(false);
    }
  };

  const handleCancelBooking = async (bookingId) => {
    if (!window.confirm('Are you sure you want to cancel this booking?')) {
      return;
    }

    try {
      await axios.patch(`${API_URL}/bookings/${bookingId}`, { status: 'cancelled' });
      setMessage({ type: 'success', text: 'Booking cancelled successfully' });
      fetchBookings();
      setTimeout(() => setMessage({ type: '', text: '' }), 3000);
    } catch (error) {
      console.warn('Cancel API failed, updating local booking status', error);
      const localBookings = getLocalBookings();
      const updated = localBookings.map((b) =>
        b._id === bookingId ? { ...b, status: 'cancelled' } : b
      );
      saveLocalBookings(updated);
      setBookings(updated);
      setMessage({ type: 'success', text: 'Booking cancelled locally (offline mode).' });
      setTimeout(() => setMessage({ type: '', text: '' }), 3000);
    }
  };

  const filteredBookings = searchEmail
    ? bookings.filter(booking => 
        booking.email.toLowerCase().includes(searchEmail.toLowerCase())
      )
    : bookings;

  if (loading) {
    return <div className="loading">Loading bookings...</div>;
  }

  return (
    <div>
      <h2 className="section-title">📋 My Bookings</h2>

      {message.text && (
        <div className={`message ${message.type}`}>
          {message.text}
        </div>
      )}

      <div className="form-group" style={{ maxWidth: '400px', margin: '0 auto 2rem' }}>
        <input
          type="email"
          placeholder="Search by email..."
          value={searchEmail}
          onChange={(e) => setSearchEmail(e.target.value)}
          style={{ background: 'white' }}
        />
      </div>

      {filteredBookings.length === 0 ? (
        <div style={{ textAlign: 'center', color: 'white', fontSize: '1.2rem' }}>
          No bookings found
        </div>
      ) : (
        <div className="bookings-list">
          {filteredBookings.map((booking) => (
            <div key={booking._id} className="booking-card">
              <h3>{booking.turfName}</h3>
              <p><strong>Customer:</strong> {booking.customerName}</p>
              <p><strong>Email:</strong> {booking.email}</p>
              <p><strong>Phone:</strong> {booking.phone}</p>
              <p><strong>Date:</strong> {new Date(booking.date).toLocaleDateString()}</p>
              <p><strong>Time:</strong> {booking.timeSlot}</p>
              <p><strong>Duration:</strong> {booking.duration} hour(s)</p>
              <p><strong>Total Amount:</strong> ₹{booking.totalAmount}</p>
              <span className={`status-badge ${booking.status}`}>
                {booking.status.toUpperCase()}
              </span>
              {booking.status === 'confirmed' && (
                <button 
                  className="cancel-booking-btn"
                  onClick={() => handleCancelBooking(booking._id)}
                >
                  Cancel Booking
                </button>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default MyBookings;
