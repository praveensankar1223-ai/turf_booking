import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const generateId = () => {
  return Date.now().toString(36) + Math.random().toString(36).substring(2);
};

// Sample data
const turfs = [
  {
    _id: generateId(),
    name: 'Champions Arena',
    type: 'Football',
    location: 'Sector 18, Noida',
    pricePerHour: 1500,
    description: 'Professional grade football turf with floodlights',
    isAvailable: true,
    createdAt: new Date().toISOString()
  },
  {
    _id: generateId(),
    name: 'Cricket Masters Ground',
    type: 'Cricket',
    location: 'Indirapuram, Ghaziabad',
    pricePerHour: 2000,
    description: 'Full-size cricket ground with professional pitch',
    isAvailable: true,
    createdAt: new Date().toISOString()
  },
  {
    _id: generateId(),
    name: 'Hoops Central',
    type: 'Basketball',
    location: 'Connaught Place, Delhi',
    pricePerHour: 1000,
    description: 'Indoor basketball court with AC',
    isAvailable: true,
    createdAt: new Date().toISOString()
  },
  {
    _id: generateId(),
    name: 'Tennis Pro Court',
    type: 'Tennis',
    location: 'South Extension, Delhi',
    pricePerHour: 800,
    description: 'Clay court with coaching available',
    isAvailable: true,
    createdAt: new Date().toISOString()
  },
  {
    _id: generateId(),
    name: 'Smash Zone',
    type: 'Badminton',
    location: 'Dwarka, Delhi',
    pricePerHour: 600,
    description: '4 indoor badminton courts with wooden flooring',
    isAvailable: true,
    createdAt: new Date().toISOString()
  },
  {
    _id: generateId(),
    name: 'MultiSport Complex',
    type: 'Multi-Sport',
    location: 'Greater Kailash, Delhi',
    pricePerHour: 1800,
    description: 'Versatile sports facility for various games',
    isAvailable: true,
    createdAt: new Date().toISOString()
  },
  {
    _id: generateId(),
    name: 'Urban Skaters Turf',
    type: 'Skating',
    location: 'Riverside Park',
    pricePerHour: 850,
    description: 'Outdoor skating rink with safety padding and coaching',
    isAvailable: true,
    createdAt: new Date().toISOString()
  },
  {
    _id: generateId(),
    name: 'Elite Cricket Academy Turf',
    type: 'Cricket',
    location: 'West Town Sports Cluster',
    pricePerHour: 1800,
    description: 'Indoor cricket facility with all-weather pitch and nets',
    isAvailable: true,
    createdAt: new Date().toISOString()
  },
  {
    _id: generateId(),
    name: 'Vintage Volleyball Court',
    type: 'Volleyball',
    location: 'Beachside Arena',
    pricePerHour: 700,
    description: 'Sand volleyball court with lighting and referee booth',
    isAvailable: true,
    createdAt: new Date().toISOString()
  }
];

const bookings = [];

// Ensure data directory exists
const dataDir = path.join(__dirname, 'data');
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir);
}

// Write data to files
fs.writeFileSync(
  path.join(dataDir, 'turfs.json'),
  JSON.stringify(turfs, null, 2)
);

fs.writeFileSync(
  path.join(dataDir, 'bookings.json'),
  JSON.stringify(bookings, null, 2)
);

console.log('✅ Database seeded successfully!');
console.log(`📂 Data directory: ${dataDir}`);
console.log(`📝 Created ${turfs.length} turfs`);
console.log(`📝 Created ${bookings.length} bookings`);
