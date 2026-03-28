import { useState, useEffect } from 'react';
import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

const DEFAULT_TURFS = [
  { _id: '000000000000000000000001', name: 'Green Valley Sports Complex', type: 'Football', location: 'Downtown', pricePerHour: 750, description: 'Floodlit turf with club facilities.', isAvailable: true },
  { _id: '000000000000000000000002', name: 'Elite Cricket Ground', type: 'Cricket', location: 'Suburbs', pricePerHour: 1200, description: 'Pitch with practice nets and umpire stand.', isAvailable: true },
  { _id: '000000000000000000000003', name: 'City Basketball Court', type: 'Basketball', location: 'City Center', pricePerHour: 450, description: 'Indoor court with coach available.', isAvailable: true },
  { _id: '000000000000000000000004', name: 'Tennis Pro Court', type: 'Tennis', location: 'East Garden', pricePerHour: 650, description: 'Professional staff and good lighting.', isAvailable: true }
];

const getLocalTurfs = () => {
  try {
    return JSON.parse(localStorage.getItem('localTurfs') || '[]');
  } catch {
    return [];
  }
};

const saveLocalTurfs = (turfs) => {
  localStorage.setItem('localTurfs', JSON.stringify(turfs));
};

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

const generateId = () => Date.now().toString(36) + Math.random().toString(36).substring(2);

function BookTurf() {
  const [turfs, setTurfs] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [selectedTurf, setSelectedTurf] = useState(null);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState({ type: '', text: '' });
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedPrice, setSelectedPrice] = useState('all');
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [latestBooking, setLatestBooking] = useState(null);
  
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

    const handleTurfsUpdated = () => {
      fetchTurfs();
    };

    window.addEventListener('turfsUpdated', handleTurfsUpdated);

    return () => {
      window.removeEventListener('turfsUpdated', handleTurfsUpdated);
    };
  }, []);

  const fetchTurfs = async () => {
    try {
      const response = await axios.get(`${API_URL}/turfs`);
      const apiTurfs = Array.isArray(response.data) && response.data.length > 0 ? response.data : getLocalTurfs();
      const finalTurfs = apiTurfs.length > 0 ? apiTurfs : DEFAULT_TURFS;
      setTurfs(finalTurfs);
      saveLocalTurfs(finalTurfs);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching turfs:', error);
      const localTurfs = getLocalTurfs();
      const finalTurfs = localTurfs.length > 0 ? localTurfs : DEFAULT_TURFS;
      setTurfs(finalTurfs);
      setMessage({ type: 'error', text: 'Failed to load turfs from backend; using local/default list.' });
      setLoading(false);
    }
  };

  const handleBookClick = (turf) => {
    setSelectedTurf(turf);
    setBookingData((prev) => ({
      ...prev,
      date: prev.date || selectedDate
    }));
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
      const newLatest = {
        id: selectedTurf._id,
        turfName: selectedTurf.name,
        date: bookingData.date,
        timeSlot: bookingData.timeSlot,
        duration: bookingData.duration,
        totalAmount: selectedTurf.pricePerHour * parseInt(bookingData.duration)
      };
      setLatestBooking(newLatest);

      setShowModal(false);
      setBookingData({
        customerName: '',
        email: '',
        phone: '',
        date: '',
        timeSlot: '',
        duration: '1'
      });

      // update bookings list in other tab
      window.dispatchEvent(new Event('bookingsUpdated'));

      setTimeout(() => setMessage({ type: '', text: '' }), 1000);
    } catch (error) {
      console.warn('Booking API failed; saving locally:', error);
      const localBookings = getLocalBookings();
      const localBooking = {
        _id: generateId(),
        ...booking,
        status: 'confirmed',
        createdAt: new Date().toISOString()
      };
      const updatedLocalBookings = [...localBookings, localBooking];
      saveLocalBookings(updatedLocalBookings);

      setMessage({ type: 'success', text: 'Backend unavailable; booking saved locally.' });
      const latestLocal = {
        id: selectedTurf._id,
        turfName: selectedTurf.name,
        date: bookingData.date || selectedDate,
        timeSlot: bookingData.timeSlot,
        duration: bookingData.duration,
        totalAmount: selectedTurf.pricePerHour * parseInt(bookingData.duration)
      };
      setLatestBooking(latestLocal);
      setShowModal(false);
      setBookingData({
        customerName: '',
        email: '',
        phone: '',
        date: '',
        timeSlot: '',
        duration: '1'
      });
      window.dispatchEvent(new Event('bookingsUpdated'));
      setTimeout(() => setMessage({ type: '', text: '' }), 1000);
    }
  };

  if (loading) {
    return <div className="loading">Loading turfs...</div>;
  }

  const timeslots = ['09:00', '11:00', '13:00', '15:00', '17:00', '19:00'];

  const filteredTurfs = turfs.filter((turf) => {
    const matchesSearch = [turf.name, turf.location, turf.type]
      .join(' ')
      .toLowerCase()
      .includes(searchQuery.toLowerCase());

    let matchesPrice = true;
    if (selectedPrice === 'low') matchesPrice = turf.pricePerHour < 700;
    if (selectedPrice === 'mid') matchesPrice = turf.pricePerHour >= 700 && turf.pricePerHour <= 1300;
    if (selectedPrice === 'high') matchesPrice = turf.pricePerHour > 1300;

    return matchesSearch && matchesPrice;
  });

  return (
    <div>
      <h2 className="section-title"><i className="fa-solid fa-futbol"></i> Available Turfs</h2>
      
      <div className="filter-row">
        <input
          type="text"
          placeholder="Search by location, name or type..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="filter-input"
        />

        <select
          value={selectedPrice}
          onChange={(e) => setSelectedPrice(e.target.value)}
          className="filter-input"
        >
          <option value="all">All Prices</option>
          <option value="low">₹0 - ₹699</option>
          <option value="mid">₹700 - ₹1300</option>
          <option value="high">₹1301+</option>
        </select>

        <input
          type="date"
          value={selectedDate}
          onChange={(e) => setSelectedDate(e.target.value)}
          className="filter-input"
        />
      </div>

      {message.text && (
        <div className={`message ${message.type}`}>
          {message.text}
        </div>
      )}

      {filteredTurfs.length === 0 ? (
        <div className="no-turfs">No turfs found. Try changing filters or add turfs in admin panel.</div>
      ) : (
        <div className="turf-grid">
          {filteredTurfs.map((turf) => (
            <div key={turf._id} className="turf-card">
              <div className="turf-card-header">
                <h3>{turf.name}</h3>
                <span className="turf-price-tag">${turf.pricePerHour}/hour</span>
              </div>
              <div className="turf-meta">
                <span><i className="fa-solid fa-location-dot"></i> {turf.location}</span>
                <span><i className="fa-solid fa-badge-sports"></i> {turf.type}</span>
              </div>
              <p>{turf.description}</p>
              <div className="timeslot-grid">
                {timeslots.map((slot) => (
                  <button
                    key={`${turf._id}-${slot}`}
                    className="timeslot-btn"
                    onClick={() => setBookingData((prev) => ({ ...prev, timeSlot: `${slot}-${String(Number(slot.slice(0, 2)) + 1).padStart(2, '0')}:00` }))}
                    disabled={!turf.isAvailable}
                  >
                    {slot}
                  </button>
                ))}
              </div>

              <div className="turf-footer">
                <span className={turf.isAvailable ? 'available' : 'unavailable'}>
                  {turf.isAvailable ? <><i className="fa-solid fa-circle-check"></i> Available</> : <><i className="fa-solid fa-circle-xmark"></i> Not Available</>}
                </span>
                <button
                  className="book-btn"
                  onClick={() => handleBookClick(turf)}
                  disabled={!turf.isAvailable}
                >
                  Book Now
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {latestBooking && (
        <div className="booking-summary">
          <h2><i className="fa-solid fa-clipboard-list"></i> Booking Summary</h2>
          <div className="confirmed-booking-card">
            <h3>{latestBooking.turfName}</h3>
            <p><i className="fa-solid fa-calendar-days"></i> <strong>Date:</strong> {latestBooking.date || 'Not set'}</p>
            <p><i className="fa-solid fa-clock"></i> <strong>Time:</strong> {latestBooking.timeSlot || 'Not set'}</p>
            <p><i className="fa-solid fa-hourglass-half"></i> <strong>Duration:</strong> {latestBooking.duration} hour(s)</p>
            <p><i className="fa-solid fa-indian-rupee-sign"></i> <strong>Total:</strong> ₹{latestBooking.totalAmount}</p>
          </div>
        </div>
      )}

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
