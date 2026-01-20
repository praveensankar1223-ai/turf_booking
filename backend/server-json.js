import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Data file paths
const TURFS_FILE = path.join(__dirname, 'data', 'turfs.json');
const BOOKINGS_FILE = path.join(__dirname, 'data', 'bookings.json');

// Ensure data directory exists
const dataDir = path.join(__dirname, 'data');
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir);
}

// Initialize data files if they don't exist
if (!fs.existsSync(TURFS_FILE)) {
  fs.writeFileSync(TURFS_FILE, JSON.stringify([], null, 2));
}
if (!fs.existsSync(BOOKINGS_FILE)) {
  fs.writeFileSync(BOOKINGS_FILE, JSON.stringify([], null, 2));
}

// Helper functions
const readData = (file) => {
  try {
    const data = fs.readFileSync(file, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    return [];
  }
};

const writeData = (file, data) => {
  fs.writeFileSync(file, JSON.stringify(data, null, 2));
};

const generateId = () => {
  return Date.now().toString(36) + Math.random().toString(36).substring(2);
};

// TURF ROUTES
// Get all turfs
app.get('/api/turfs', (req, res) => {
  try {
    const turfs = readData(TURFS_FILE);
    res.json(turfs);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching turfs', error: error.message });
  }
});

// Get single turf
app.get('/api/turfs/:id', (req, res) => {
  try {
    const turfs = readData(TURFS_FILE);
    const turf = turfs.find(t => t._id === req.params.id);
    if (!turf) {
      return res.status(404).json({ message: 'Turf not found' });
    }
    res.json(turf);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching turf', error: error.message });
  }
});

// Create new turf
app.post('/api/turfs', (req, res) => {
  try {
    const turfs = readData(TURFS_FILE);
    const newTurf = {
      _id: generateId(),
      ...req.body,
      createdAt: new Date().toISOString()
    };
    
    // Validate required fields
    if (!newTurf.name || !newTurf.type || !newTurf.location || !newTurf.pricePerHour) {
      return res.status(400).json({ message: 'Missing required fields' });
    }
    
    turfs.push(newTurf);
    writeData(TURFS_FILE, turfs);
    res.status(201).json(newTurf);
  } catch (error) {
    res.status(400).json({ message: 'Error creating turf', error: error.message });
  }
});

// Update turf
app.put('/api/turfs/:id', (req, res) => {
  try {
    const turfs = readData(TURFS_FILE);
    const index = turfs.findIndex(t => t._id === req.params.id);
    
    if (index === -1) {
      return res.status(404).json({ message: 'Turf not found' });
    }
    
    turfs[index] = {
      ...turfs[index],
      ...req.body,
      _id: turfs[index]._id, // Keep original ID
      createdAt: turfs[index].createdAt // Keep original creation date
    };
    
    writeData(TURFS_FILE, turfs);
    res.json(turfs[index]);
  } catch (error) {
    res.status(400).json({ message: 'Error updating turf', error: error.message });
  }
});

// Delete turf
app.delete('/api/turfs/:id', (req, res) => {
  try {
    const turfs = readData(TURFS_FILE);
    const index = turfs.findIndex(t => t._id === req.params.id);
    
    if (index === -1) {
      return res.status(404).json({ message: 'Turf not found' });
    }
    
    turfs.splice(index, 1);
    writeData(TURFS_FILE, turfs);
    res.json({ message: 'Turf deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting turf', error: error.message });
  }
});

// BOOKING ROUTES
// Get all bookings
app.get('/api/bookings', (req, res) => {
  try {
    const bookings = readData(BOOKINGS_FILE);
    res.json(bookings);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching bookings', error: error.message });
  }
});

// Get bookings by user
app.get('/api/bookings/user/:userId', (req, res) => {
  try {
    const bookings = readData(BOOKINGS_FILE);
    const userBookings = bookings.filter(b => b.userId === req.params.userId);
    res.json(userBookings);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching bookings', error: error.message });
  }
});

// Get single booking
app.get('/api/bookings/:id', (req, res) => {
  try {
    const bookings = readData(BOOKINGS_FILE);
    const booking = bookings.find(b => b._id === req.params.id);
    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }
    res.json(booking);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching booking', error: error.message });
  }
});

// Create new booking
app.post('/api/bookings', (req, res) => {
  try {
    const bookings = readData(BOOKINGS_FILE);
    const turfs = readData(TURFS_FILE);
    
    // Verify turf exists
    const turf = turfs.find(t => t._id === req.body.turfId);
    if (!turf) {
      return res.status(404).json({ message: 'Turf not found' });
    }
    
    const newBooking = {
      _id: generateId(),
      ...req.body,
      createdAt: new Date().toISOString()
    };
    
    bookings.push(newBooking);
    writeData(BOOKINGS_FILE, bookings);
    res.status(201).json(newBooking);
  } catch (error) {
    res.status(400).json({ message: 'Error creating booking', error: error.message });
  }
});

// Update booking
app.put('/api/bookings/:id', (req, res) => {
  try {
    const bookings = readData(BOOKINGS_FILE);
    const index = bookings.findIndex(b => b._id === req.params.id);
    
    if (index === -1) {
      return res.status(404).json({ message: 'Booking not found' });
    }
    
    bookings[index] = {
      ...bookings[index],
      ...req.body,
      _id: bookings[index]._id,
      createdAt: bookings[index].createdAt
    };
    
    writeData(BOOKINGS_FILE, bookings);
    res.json(bookings[index]);
  } catch (error) {
    res.status(400).json({ message: 'Error updating booking', error: error.message });
  }
});

// Delete booking
app.delete('/api/bookings/:id', (req, res) => {
  try {
    const bookings = readData(BOOKINGS_FILE);
    const index = bookings.findIndex(b => b._id === req.params.id);
    
    if (index === -1) {
      return res.status(404).json({ message: 'Booking not found' });
    }
    
    bookings.splice(index, 1);
    writeData(BOOKINGS_FILE, bookings);
    res.json({ message: 'Booking deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting booking', error: error.message });
  }
});

// Root route
app.get('/', (req, res) => {
  res.json({ 
    message: 'Welcome to Turf Booking API (JSON File Storage)',
    storage: 'JSON files',
    endpoints: {
      turfs: '/api/turfs',
      bookings: '/api/bookings'
    }
  });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: 'Something went wrong!', error: err.message });
});

app.listen(PORT, () => {
  console.log(`🚀 Server is running on http://localhost:${PORT}`);
  console.log(`📁 Using JSON file storage`);
  console.log(`📂 Data directory: ${dataDir}`);
});
