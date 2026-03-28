import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Turf from './models/Turf.js';
import Booking from './models/Booking.js';

dotenv.config();

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/turf_booking';

// Sample turf data
const sampleTurfs = [
  {
    name: 'Green Field Sports Arena',
    type: 'Football',
    location: 'Downtown, City Center',
    pricePerHour: 1000,
    description: 'Premium football turf with floodlights and changing rooms',
    isAvailable: true
  },
  {
    name: 'Cricket Masters Ground',
    type: 'Cricket',
    location: 'North Stadium Complex',
    pricePerHour: 1500,
    description: 'Professional cricket pitch with practice nets',
    isAvailable: true
  },
  {
    name: 'Basketball Court Pro',
    type: 'Basketball',
    location: 'Sports Complex, West Wing',
    pricePerHour: 800,
    description: 'Indoor basketball court with wooden flooring',
    isAvailable: true
  },
  {
    name: 'Tennis Paradise',
    type: 'Tennis',
    location: 'East Garden Area',
    pricePerHour: 600,
    description: 'Clay court tennis facility with professional equipment',
    isAvailable: true
  },
  {
    name: 'Badminton Arena',
    type: 'Badminton',
    location: 'Indoor Sports Complex',
    pricePerHour: 500,
    description: 'AC badminton courts with professional shuttlecocks',
    isAvailable: true
  },
  {
    name: 'Multi-Sport Mega Arena',
    type: 'Multi-Sport',
    location: 'Central Sports Hub',
    pricePerHour: 1200,
    description: 'Large arena suitable for football, cricket, and other sports',
    isAvailable: true
  },
  {
    name: 'Urban Skaters Turf',
    type: 'Skating',
    location: 'Riverside Park',
    pricePerHour: 850,
    description: 'Outdoor skating rink with safety padding and coaching',
    isAvailable: true
  },
  {
    name: 'Elite Cricket Academy Turf',
    type: 'Cricket',
    location: 'West Town Sports Cluster',
    pricePerHour: 1800,
    description: 'Indoor cricket facility with all-weather pitch and nets',
    isAvailable: true
  },
  {
    name: 'Vintage Volleyball Court',
    type: 'Volleyball',
    location: 'Beachside Arena',
    pricePerHour: 700,
    description: 'Sand volleyball court with lighting and referee booth',
    isAvailable: true
  }
];

const seedDatabase = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(MONGODB_URI);
    console.log('✅ Connected to MongoDB');

    // Clear existing data
    await Turf.deleteMany({});
    await Booking.deleteMany({});
    console.log('🗑️  Cleared existing data');

    // Insert sample turfs
    const turfs = await Turf.insertMany(sampleTurfs);
    console.log(`✅ Added ${turfs.length} sample turfs`);

    // Create some sample bookings
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    const sampleBookings = [
      {
        turfId: turfs[0]._id,
        turfName: turfs[0].name,
        customerName: 'John Doe',
        email: 'john@example.com',
        phone: '9876543210',
        date: tomorrow,
        timeSlot: '10:00-11:00',
        duration: 2,
        pricePerHour: turfs[0].pricePerHour,
        totalAmount: turfs[0].pricePerHour * 2,
        status: 'confirmed'
      },
      {
        turfId: turfs[1]._id,
        turfName: turfs[1].name,
        customerName: 'Jane Smith',
        email: 'jane@example.com',
        phone: '9876543211',
        date: tomorrow,
        timeSlot: '14:00-15:00',
        duration: 3,
        pricePerHour: turfs[1].pricePerHour,
        totalAmount: turfs[1].pricePerHour * 3,
        status: 'confirmed'
      }
    ];

    const bookings = await Booking.insertMany(sampleBookings);
    console.log(`✅ Added ${bookings.length} sample bookings`);

    console.log('\n🎉 Database seeded successfully!');
    console.log('\n📊 Summary:');
    console.log(`   - Turfs: ${turfs.length}`);
    console.log(`   - Bookings: ${bookings.length}`);
    console.log('\n🚀 You can now start the server and test the application!');

    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();
