# 🚀 Quick Start Guide

## Step 1: Install MongoDB

### Option A: Local MongoDB (Recommended for Development)
1. Download MongoDB Community Server from: https://www.mongodb.com/try/download/community
2. Install and start MongoDB service
3. MongoDB will run on: `mongodb://localhost:27017`

### Option B: MongoDB Atlas (Cloud)
1. Sign up at: https://www.mongodb.com/cloud/atlas
2. Create a free cluster
3. Get your connection string
4. Update `backend/.env` with your connection string

## Step 2: Start Backend Server

Open a terminal and run:
```bash
cd backend
npm run dev
```

You should see:
```
✅ Connected to MongoDB
🚀 Server is running on http://localhost:5000
```

## Step 3: Start Frontend

Open a NEW terminal and run:
```bash
npm run dev
```

The app will open at: http://localhost:5173

## 🎯 Testing the Application

### 1. Add Some Turfs (Admin Panel)
- Click "⚙️ Admin Panel"
- Click "➕ Add New Turf"
- Fill in details:
  - Name: "Green Field Sports Arena"
  - Type: "Football"
  - Location: "Downtown, City Center"
  - Price per Hour: 1000
  - Description: "Premium football turf with floodlights"
- Click "Add Turf"

### 2. Make a Booking
- Go to "🏟️ Book Turf" tab
- Click "Book Now" on any turf
- Fill in your details
- Select date and time slot
- Click "Confirm Booking"

### 3. View Your Bookings
- Go to "📋 My Bookings" tab
- Search by your email
- View all your bookings
- Cancel if needed

## 🔧 Troubleshooting

### Backend not connecting to MongoDB?
- Make sure MongoDB is installed and running
- Check if port 27017 is available
- Verify `.env` file in backend folder

### Frontend showing errors?
- Make sure backend is running on port 5000
- Check browser console for errors
- Verify all dependencies are installed

### Port already in use?
- Backend: Change PORT in `backend/.env`
- Frontend: Change port in `vite.config.js`

## 📝 Default Configuration

- **Frontend**: http://localhost:5173
- **Backend**: http://localhost:5000
- **MongoDB**: mongodb://localhost:27017/turf_booking

## 🎉 You're all set!

Your turf booking system is ready to use. Happy booking! 🏟️
