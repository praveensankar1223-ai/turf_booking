import { useState, useEffect } from 'react';
import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

function BookTurf() {
  const [turfs, setTurfs] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [selectedTurf, setSelectedTurf] = useState(null);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState({ type: '', text: '' });
  
  const [bookingData, setBookingData] = useState({
    customerName: '',
    email: '',
    phone: '',
    date: '',
    timeSlot: '',
    duration: '1'
  });

  useEffect(() => {
    fetchTurfs();
  }, []);

  const fetchTurfs = async () => {
    try {
      const response = await axios.get(`${API_URL}/turfs`);
      setTurfs(response.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching turfs:', error);
      setMessage({ type: 'error', text: 'Failed to load turfs. Make sure backend is running.' });
      setLoading(false);
    }
  };

  const handleBookClick = (turf) => {
    setSelectedTurf(turf);
    setShowModal(true);
  };

  const handleInputChange = (e) => {
    setBookingData({
      ...bookingData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {
      const booking = {
        ...bookingData,
        turfId: selectedTurf._id,
        turfName: selectedTurf.name,
        pricePerHour: selectedTurf.pricePerHour,
        totalAmount: selectedTurf.pricePerHour * parseInt(bookingData.duration)
      };

      await axios.post(`${API_URL}/bookings`, booking);
      
      setMessage({ type: 'success', text: 'Booking created successfully!' });
      setShowModal(false);
      setBookingData({
        customerName: '',
        email: '',
        phone: '',
        date: '',
        timeSlot: '',
        duration: '1'

      });
      
      setTimeout(() => setMessage({ type: '', text: '' }), 1000);
    } catch (error) {
      setMessage({ type: 'error', text: error.response?.data?.message || 'Failed to create booking' });
    }
  };

  if (loading) {
    return <div className="loading">Loading turfs....</div>;
  }

  return (
    <div>
      <h2 className="section-title">🏟️ Available Turfs</h2>
      
      {message.text && (
        <div className={`message ${message.type}`}>
          {message.text}
        </div>
      )}

      <div className="turf-grid">
        {turfs.map((turf) => (
          <div key={turf._id} className="turf-card">
            <h3>{turf.name}</h3>
            <p><strong>Type:</strong> {turf.type}</p>
            <p><strong>Location:</strong> {turf.location}</p>
            <p><strong>Price:</strong> ₹{turf.pricePerHour}/hour</p>
            <p><strong>Status:</strong> {turf.isAvailable ? '✅ Available' : '❌ Not Available'}</p>
            <p style={{ fontSize: '0.9rem', marginTop: '0.5rem' }}>{turf.description}</p>
            <button 
              className="book-btn" 
              onClick={() => handleBookClick(turf)}
              disabled={!turf.isAvailable}
            >
              Book Now
            </button>
          </div>
        ))}
      </div>

      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h2>Book {selectedTurf.name}</h2>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Name *</label>
                <input
                  type="text"
                  name="customerName"
                  value={bookingData.customerName}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>Email *</label>
                <input
                  type="email"
                  name="email"
                  value={bookingData.email}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>Phone *</label>
                <input
                  type="tel"
                  name="phone"
                  value={bookingData.phone}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>Date *</label>
                <input
                  type="date"
                  name="date"
                  value={bookingData.date}
                  onChange={handleInputChange}
                  min={new Date().toISOString().split('T')[0]}
                  required
                />
              </div>

              <div className="form-group">
                <label>Time Slot *</label>
                <select
                  name="timeSlot"
                  value={bookingData.timeSlot}
                  onChange={handleInputChange}
                  required
                >
                  <option value="">Select Time</option>
                  <option value="06:00-07:00">06:00 - 07:00</option>
                  <option value="07:00-08:00">07:00 - 08:00</option>
                  <option value="08:00-09:00">08:00 - 09:00</option>
                  <option value="09:00-10:00">09:00 - 10:00</option>
                  <option value="10:00-11:00">10:00 - 11:00</option>
                  <option value="11:00-12:00">11:00 - 12:00</option>
                  <option value="12:00-13:00">12:00 - 13:00</option>
                  <option value="13:00-14:00">13:00 - 14:00</option>
                  <option value="14:00-15:00">14:00 - 15:00</option>
                  <option value="15:00-16:00">15:00 - 16:00</option>
                  <option value="16:00-17:00">16:00 - 17:00</option>
                  <option value="17:00-18:00">17:00 - 18:00</option>
                  <option value="18:00-19:00">18:00 - 19:00</option>
                  <option value="19:00-20:00">19:00 - 20:00</option>
                  <option value="20:00-21:00">20:00 - 21:00</option>
                  <option value="21:00-22:00">21:00 - 22:00</option>
                </select>
              </div>

              <div className="form-group">
                <label>Duration (hours) *</label>
                <select
                  name="duration"
                  value={bookingData.duration}
                  onChange={handleInputChange}
                  required
                >
                  <option value="1">1 hour</option>
                  <option value="2">2 hours</option>
                  <option value="3">3 hours</option>
                  <option value="4">4 hours</option>
                </select>
              </div>

              <div className="form-group">
                <p><strong>Total Amount:</strong> ₹{selectedTurf.pricePerHour * parseInt(bookingData.duration)}</p>
              </div>

              <div className="modal-actions">
                <button type="submit" className="submit-btn">Confirm Booking</button>
                <button type="button" className="cancel-btn" onClick={() => setShowModal(false)}>Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default BookTurf;
