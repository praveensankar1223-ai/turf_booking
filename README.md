# 🏟️ TurfMaster - Complete Turf Booking System

A full-stack turf booking system built with React.js, Node.js, Express, and MongoDB.

## 🚀 Features

- **Book Turf**: Browse available turfs and make bookings with date and time slots
- **My Bookings**: View and manage your bookings
- **Admin Panel**: Manage turfs, view statistics, and track revenue
- **Real-time Availability**: Check turf availability in real-time
- **Responsive Design**: Works on all devices

## 📁 Project Structure

```
turf_booking/
├── backend/              # Node.js + Express backend
│   ├── models/          # MongoDB schemas
│   ├── routes/          # API routes
│   ├── server.js        # Express server
│   └── package.json     # Backend dependencies
├── src/                 # React frontend
│   ├── components/      # React components
│   ├── App.jsx          # Main app component
│   └── App.css          # Styles
└── package.json         # Frontend dependencies
```

## 🛠️ Installation & Setup

### Prerequisites

- Node.js (v16 or higher)
- MongoDB (local or MongoDB Atlas)
- npm or yarn

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Configure environment variables:
   - Edit `backend/.env` file
   - Update `MONGODB_URI` if using MongoDB Atlas or different local URI

4. Start the backend server:
```bash
npm run dev
```

Backend will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to root directory:
```bash
cd ..
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

Frontend will run on `http://localhost:5173`

## 📡 API Endpoints

### Turfs
- `GET /api/turfs` - Get all turfs
- `GET /api/turfs/:id` - Get single turf
- `POST /api/turfs` - Create new turf
- `PUT /api/turfs/:id` - Update turf
- `DELETE /api/turfs/:id` - Delete turf

### Bookings
- `GET /api/bookings` - Get all bookings
- `GET /api/bookings/:id` - Get single booking
- `GET /api/bookings/user/:email` - Get bookings by email
- `POST /api/bookings` - Create new booking
- `PATCH /api/bookings/:id` - Update booking status
- `DELETE /api/bookings/:id` - Delete booking

## 🗄️ Database Schema

### Turf
```javascript
{
  name: String,
  type: String (Football, Cricket, Basketball, etc.),
  location: String,
  pricePerHour: Number,
  description: String,
  isAvailable: Boolean,
  createdAt: Date
}
```

### Booking
```javascript
{
  turfId: ObjectId,
  turfName: String,
  customerName: String,
  email: String,
  phone: String,
  date: Date,
  timeSlot: String,
  duration: Number,
  pricePerHour: Number,
  totalAmount: Number,
  status: String (confirmed, pending, cancelled),
  createdAt: Date
}
```

## 🎯 Usage

1. **Browse Turfs**: View all available turfs on the home page
2. **Book a Turf**: Click "Book Now" and fill in your details
3. **View Bookings**: Check your bookings in "My Bookings" tab
4. **Admin Panel**: Manage turfs and view statistics

## 🔧 Configuration

### MongoDB Connection

**Local MongoDB:**
```
MONGODB_URI=mongodb://localhost:27017/turf_booking
```

**MongoDB Atlas:**
```
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/turf_booking
```

### Backend Port
```
PORT=5000
```

## 📦 Technologies Used

### Frontend
- React 19
- React Router DOM
- Axios
- Vite

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- CORS

## 🚀 Deployment

### Frontend (Netlify)
1. Build the frontend:
```bash
npm run build
```

2. Deploy the `dist` folder to Netlify

3. Update API URL in components to your deployed backend URL

### Backend (Render/Railway/Heroku)
1. Push backend folder to a Git repository
2. Deploy to your preferred platform
3. Set environment variables on the platform

## 📝 Notes

- Make sure MongoDB is running before starting the backend
- Update the API URL in frontend components when deploying
- Default backend URL: `http://localhost:5000/api`

## 🤝 Contributing

Feel free to submit issues and enhancement requests!

## 📄 License

MIT License

