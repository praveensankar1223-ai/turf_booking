import { useState, useEffect } from 'react';
import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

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

const generateId = () => Date.now().toString(36) + Math.random().toString(36).substring(2);

function AdminPanel () {
  const [turfs, setTurfs] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [currentTurf, setCurrentTurf] = useState(null);
  const [message, setMessage] = useState({ type: '', text: '' });
  
  const [turfData, setTurfData] = useState({
    name: '',
    type: '',
    location: '',
    pricePerHour: '',
    description: '',
    isAvailable: true
  });

  useEffect(() => {
    fetchTurfs();
    fetchBookings();
  }, []);

  const fetchTurfs = async () => {
    try {
      const response = await axios.get(`${API_URL}/turfs`);
      const apiTurfs = Array.isArray(response.data) ? response.data : [];
      const localTurfs = getLocalTurfs();
      const mergedTurfs = [...localTurfs, ...apiTurfs.filter((t) => !localTurfs.some((lt) => lt._id === t._id))];
      setTurfs(mergedTurfs.length > 0 ? mergedTurfs : localTurfs);
      saveLocalTurfs(mergedTurfs);
    } catch (error) {
      console.error('Error fetching turfs:', error);
      const localTurfs = getLocalTurfs();
      setTurfs(localTurfs);
    }
  };

  const fetchBookings = async () => {
    try {
      const response = await axios.get(`${API_URL}/bookings`);
      setBookings(response.data);
    } catch (error) {
      console.error('Error fetching bookings:', error);
    }
  };

  const handleAddTurf = () => {
    setEditMode(false);
    setTurfData({
      name: '',
      type: '',
      location: '',
      pricePerHour: '',
      description: '',
      isAvailable: true
    });
    setShowModal(true);
  };

  const handleEditTurf = (turf) => {
    setEditMode(true);
    setCurrentTurf(turf);
    setTurfData({
      name: turf.name,
      type: turf.type,
      location: turf.location,
      pricePerHour: turf.pricePerHour,
      description: turf.description,
      isAvailable: turf.isAvailable
    });
    setShowModal(true);
  };

  const handleDeleteTurf = async (turfId) => {
    if (!window.confirm('Are you sure you want to delete this turf?')) {
      return;
    }

    try {
      await axios.delete(`${API_URL}/turfs/${turfId}`);
      setMessage({ type: 'success', text: 'Turf deleted successfully' });
      fetchTurfs();
      window.dispatchEvent(new Event('turfsUpdated'));
      setTimeout(() => setMessage({ type: '', text: '' }), 3000);
    } catch (error) {
      console.warn('Delete turf API failed, updating local data', error);
      const localTurfs = getLocalTurfs();
      const updatedTurfs = localTurfs.filter((t) => t._id !== turfId);
      saveLocalTurfs(updatedTurfs);
      setTurfs(updatedTurfs);
      setMessage({ type: 'success', text: 'Turf deleted locally (offline mode).' });
      window.dispatchEvent(new Event('turfsUpdated'));
      setTimeout(() => setMessage({ type: '', text: '' }), 3000);
    }
  };

  const handleInputChange = (e) => {
    const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
    setTurfData({
      ...turfData,
      [e.target.name]: value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const payload = {
      ...turfData,
      pricePerHour: Number(turfData.pricePerHour),
    };

    try {
      if (editMode) {
        await axios.put(`${API_URL}/turfs/${currentTurf._id}`, payload);
        setMessage({ type: 'success', text: 'Turf updated successfully' });
      } else {
        await axios.post(`${API_URL}/turfs`, payload);
        setMessage({ type: 'success', text: 'Turf added successfully' });
      }

      setShowModal(false);
      fetchTurfs();
      window.dispatchEvent(new Event('turfsUpdated'));
      setTimeout(() => setMessage({ type: '', text: '' }), 3000);
    } catch (error) {
      console.warn('Save turf API failed, using local storage', error);
      const localTurfs = getLocalTurfs();

      if (editMode) {
        const updatedTurfs = localTurfs.map((t) =>
          t._id === currentTurf._id
            ? { ...t, ...payload, _id: t._id }
            : t
        );
        saveLocalTurfs(updatedTurfs);
        setTurfs(updatedTurfs);
        setMessage({ type: 'success', text: 'Turf updated locally (offline mode).' });
      } else {
        const newTurf = { _id: generateId(), ...payload, isAvailable: true };
        const updatedTurfs = [...localTurfs, newTurf];
        saveLocalTurfs(updatedTurfs);
        setTurfs(updatedTurfs);
        setMessage({ type: 'success', text: 'Turf added locally (offline mode).' });
      }

      setShowModal(false);
      window.dispatchEvent(new Event('turfsUpdated'));
      setTimeout(() => setMessage({ type: '', text: '' }), 3000);
    }
  };

  const stats = {
    totalTurfs: turfs.length,
    totalBookings: bookings.length,
    confirmedBookings: bookings.filter(b => b.status === 'confirmed').length,
    totalRevenue: bookings
      .filter(b => b.status === 'confirmed')
      .reduce((sum, b) => sum + b.totalAmount, 0)
  };

  return (
    <div>
      <h2 className="section-title">⚙️ Admin Panel</h2>

      {message.text && (
        <div className={`message ${message.type}`}>
          {message.text}
        </div>
      )}

      <div className="admin-stats">
        <div className="stat-card">
          <h3>{stats.totalTurfs}</h3>
          <p>Total Turfs</p>
        </div>
        <div className="stat-card">
          <h3>{stats.totalBookings}</h3>
          <p>Total Bookings</p>
        </div>
        <div className="stat-card">
          <h3>{stats.confirmedBookings}</h3>
          <p>Confirmed Bookings</p>
        </div>
        <div className="stat-card">
          <h3>₹{stats.totalRevenue}</h3>
          <p>Total Revenue</p>
        </div>
      </div>

      <button className="add-turf-btn" onClick={handleAddTurf}>
        ➕ Add New Turf
      </button>

      <div className="turf-grid">
        {turfs.map((turf) => (
          <div key={turf._id} className="admin-turf-card">
            <h3>{turf.name}</h3>
            <p><strong>Type:</strong> {turf.type}</p>
            <p><strong>Location:</strong> {turf.location}</p>
            <p><strong>Price:</strong> ₹{turf.pricePerHour}/hour</p>
            <p><strong>Status:</strong> {turf.isAvailable ? '✅ Available' : '❌ Not Available'}</p>
            <div className="turf-actions">
              <button className="edit-btn" onClick={() => handleEditTurf(turf)}>
                ✏️ Edit
              </button>
              <button className="delete-btn" onClick={() => handleDeleteTurf(turf._id)}>
                🗑️ Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h2>{editMode ? 'Edit Turf' : 'Add New Turf'}</h2>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Turf Name *</label>
                <input
                  type="text"
                  name="name"
                  value={turfData.name}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>Type *</label>
                <select
                  name="type"
                  value={turfData.type}
                  onChange={handleInputChange}
                  required
                >
                  <option value="">Select Type</option>
                  <option value="Football">Football</option>
                  <option value="Cricket">Cricket</option>
                  <option value="Basketball">Basketball</option>
                  <option value="Tennis">Tennis</option>
                  <option value="Badminton">Badminton</option>
                  <option value="Multi-Sport">Multi-Sport</option>
                </select>
              </div>

              <div className="form-group">
                <label>Location *</label>
                <input
                  type="text"
                  name="location"
                  value={turfData.location}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>Price per Hour (₹) *</label>
                <input
                  type="number"
                  name="pricePerHour"
                  value={turfData.pricePerHour}
                  onChange={handleInputChange}
                  required
                  min="0"
                />
              </div>

              <div className="form-group">
                <label>Description</label>
                <textarea
                  name="description"
                  value={turfData.description}
                  onChange={handleInputChange}
                  rows="3"
                />
              </div>

              <div className="form-group">
                <label>
                  <input
                    type="checkbox"
                    name="isAvailable"
                    checked={turfData.isAvailable}
                    onChange={handleInputChange}
                  />
                  {' '}Available for Booking
                </label>
              </div>

              <div className="modal-actions">
                <button type="submit" className="submit-btn">
                  {editMode ? 'Update' : 'Add'} Turf
                </button>
                <button type="button" className="cancel-btn" onClick={() => setShowModal(false)}>
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default AdminPanel;
