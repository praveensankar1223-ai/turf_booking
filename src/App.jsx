import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import BookTurf from './components/BookTurf';
import MyBookings from './components/MyBookings';
import AdminPanel from './components/AdminPanel';
import Login from './components/Login';
import './App.css';

function App() {
  const [activeTab, setActiveTab] = useState('book');
  const [user, setUser] = useState(null);

  useEffect(() => {
    // Check if user is already logged in
    const savedUser = localStorage.getItem('turfUser');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  const handleLogin = (userData) => {
    setUser(userData);
  };

  const handleLogout = () => {
    localStorage.removeItem('turfUser');
    setUser(null);
  };

  if (!user) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <Router>
      <div className="App">
        <header className="header">
          <div className="header-content">
            <div>
              <h1><i className="fa-solid fa-futbol"></i> TurfMaster</h1>
              <p className="subtitle">Premium Sports Turf Booking System</p>
            </div>
            <div className="user-info">
              <span className="welcome-text"><i className="fa-solid fa-user"></i> Welcome, {user.name}!</span>
              <button className="logout-btn" onClick={handleLogout}>
                🚪 Logout
              </button>
            </div>
          </div>
        </header>

        <nav className="nav-tabs">
          <Link 
            to="/" 
            className={activeTab === 'book' ? 'active' : ''}
            onClick={() => setActiveTab('book')}
          >
            <i className="fa-solid fa-futbol"></i> Book Turf
          </Link>
          <Link 
            to="/my-bookings" 
            className={activeTab === 'bookings' ? 'active' : ''}
            onClick={() => setActiveTab('bookings')}
          >
            <i className="fa-solid fa-list-check"></i> My Bookings
          </Link>
          <Link 
            to="/admin" 
            className={activeTab === 'admin' ? 'active' : ''}
            onClick={() => setActiveTab('admin')}
          >
            <i className="fa-solid fa-gear"></i> Admin Panel
          </Link>
        </nav>

        <main className="main-content">
          <Routes>
            <Route path="/" element={<BookTurf />} />
            <Route path="/my-bookings" element={<MyBookings />} />
            <Route path="/admin" element={<AdminPanel />} />
          </Routes>
        </main>

        <footer className="footer">
          <p>&copy; 2026 TurfMaster. All rights reserved.</p>
        </footer>
      </div>
    </Router>
  );
}

export default App;
