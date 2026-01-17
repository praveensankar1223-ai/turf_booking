# 📋 Step-by-Step Setup Instructions

## ⚠️ Before You Start

Make sure you have these installed:
- ✅ Node.js (v16 or higher) - Download from https://nodejs.org
- ✅ MongoDB - Download from https://www.mongodb.com/try/download/community

## 🚀 Setup Process

### Step 1: Install MongoDB (if not already installed)

**Windows:**
1. Download MongoDB Community Server
2. Run the installer
3. Select "Complete" installation
4. Install MongoDB as a Service
5. MongoDB will start automatically

**To check if MongoDB is running:**
```bash
# Open Command Prompt and run:
mongo --version
```

### Step 2: Install Project Dependencies

**Option A: Quick Setup (Recommended)**
1. Double-click `setup.bat` in the project folder
2. Follow the prompts
3. Done!

**Option B: Manual Setup**

Open Command Prompt/Terminal in the project folder:

```bash
# 1. Install frontend dependencies
npm install

# 2. Install backend dependencies
cd backend
npm install

# 3. Return to root folder
cd ..
```

### Step 3: Seed the Database (Optional but Recommended)

This will add sample turfs and bookings to test the app:

```bash
cd backend
npm run seed
cd ..
```

You should see:
```
✅ Connected to MongoDB
🗑️  Cleared existing data
✅ Added 6 sample turfs
✅ Added 2 sample bookings
🎉 Database seeded successfully!
```

### Step 4: Start the Backend Server

**Open Terminal 1:**
```bash
cd backend
npm run dev
```

You should see:
```
✅ Connected to MongoDB
🚀 Server is running on http://localhost:5000
```

Keep this terminal open!

### Step 5: Start the Frontend

**Open Terminal 2 (NEW terminal):**
```bash
npm run dev
```

You should see:
```
VITE v7.x.x  ready in xxx ms

➜  Local:   http://localhost:5173/
➜  press h + enter to show help
```

### Step 6: Open the Application

Open your browser and go to:
```
http://localhost:5173
```

## 🎯 Testing the Application

### Test 1: View Sample Turfs
1. You should see the home page with "Available Turfs"
2. If you seeded the database, you'll see 6 turfs

### Test 2: Make a Booking
1. Click "Book Now" on any turf
2. Fill in the form:
   - Name: Your Name
   - Email: your@email.com
   - Phone: 1234567890
   - Date: Tomorrow's date
   - Time Slot: Any available slot
   - Duration: 1 or 2 hours
3. Click "Confirm Booking"
4. You should see "Booking created successfully!"

### Test 3: View Your Bookings
1. Click "📋 My Bookings" tab
2. Enter your email in the search box
3. You should see your booking

### Test 4: Admin Panel
1. Click "⚙️ Admin Panel" tab
2. You should see statistics dashboard
3. Try adding a new turf:
   - Click "➕ Add New Turf"
   - Fill in the details
   - Click "Add Turf"

### Test 5: Cancel a Booking
1. Go to "📋 My Bookings"
2. Find your booking
3. Click "Cancel Booking"
4. Confirm the cancellation

## 🔧 Troubleshooting

### Problem: "Cannot connect to MongoDB"
**Solution:**
1. Make sure MongoDB is installed
2. Check if MongoDB service is running:
   - Windows: Open Services → Look for "MongoDB Server"
   - If not running, start it
3. Check if port 27017 is available

### Problem: "Port 5000 already in use"
**Solution:**
1. Close any other application using port 5000
2. Or change the port in `backend/.env`:
   ```
   PORT=5001
   ```
3. Also update the API URL in frontend components

### Problem: "Port 5173 already in use"
**Solution:**
- Vite will automatically use a different port (5174, 5175, etc.)
- Check the terminal output for the actual port

### Problem: Frontend shows "Failed to load turfs"
**Solution:**
1. Make sure backend is running (Terminal 1)
2. Check backend terminal for errors
3. Verify MongoDB is running
4. Try restarting the backend

### Problem: "npm: command not found"
**Solution:**
- Node.js is not installed properly
- Reinstall Node.js from https://nodejs.org
- Restart your terminal after installation

## 📝 Important URLs

- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:5000
- **API Test**: http://localhost:5000/api/turfs (should show turfs in JSON)
- **MongoDB Connection**: mongodb://localhost:27017/turf_booking

## 🎉 Success Checklist

- [ ] MongoDB installed and running
- [ ] Dependencies installed (frontend and backend)
- [ ] Database seeded with sample data
- [ ] Backend server running (Terminal 1)
- [ ] Frontend server running (Terminal 2)
- [ ] Application opens in browser
- [ ] Can see sample turfs
- [ ] Can make a booking
- [ ] Can view bookings
- [ ] Admin panel works

## 🆘 Still Having Issues?

Check these files for detailed information:
- `README.md` - Complete documentation
- `PROJECT_SUMMARY.md` - Overview of what was built
- `QUICKSTART.md` - Quick reference guide

## 🚀 You're All Set!

Once everything is working, you can:
1. Customize the turfs in Admin Panel
2. Test the booking flow
3. Explore the code in `src/` folder
4. Modify styles in `App.css`
5. Add new features as needed

Happy Coding! 🏟️
