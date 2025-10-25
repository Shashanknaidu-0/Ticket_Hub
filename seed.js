// seed.js
const mongoose = require('mongoose');

// ⚠️ HARDCODED: Using the Atlas URI directly. Replace <YOUR_PASSWORD> and host
const dbURI = "mongodb://shashanknaidu1st_db_user:*****@cluster0.x4sbg73.mongodb.net:27017/?directConnection=true";

// Load DB connection + E vent model
require('./app_api/models/event'); 
const Event = mongoose.model('Event');

// Helper: Coordinate Builder (matching schema: [lng, lat])
const buildCoords = (lat, lng) => ([
  parseFloat(lng), 
  parseFloat(lat)
]);

(async () => {
  try {
    if (!dbURI) { throw new Error("❌ No MongoDB URI found (dbURI is missing)"); }
    
    // Connect directly to Atlas for seeding
    await mongoose.connect(dbURI); 
    console.log("✅ Connected to MongoDB Atlas for seeding");

    await Event.deleteMany({});
    console.log("🗑 Old events cleared");

    // --- Insert sample events for TicketHub ---
    await Event.create([
      {
        name: 'The Future of Tech Summit', venue: 'HICC', address: 'HITEC City, Hyderabad',
        description: 'A two-day conference on AI, ML, and Blockchain technology.',
        price: 99.99, date: new Date('2025-10-20'), time: '9:00 AM - 5:00 PM',
        genres: ['Tech', 'Conference', 'Networking'], coords: buildCoords(17.4480, 78.3918),
      },
      {
        name: 'Hyderabad Food Fest 2025', venue: 'Parade Ground', address: 'Secunderabad, Hyderabad',
        description: 'A celebration of global and local cuisine with live music.',
        price: 15.00, date: new Date('2025-11-05'), time: '4:00 PM - 10:00 PM',
        genres: ['Food', 'Culture', 'Outdoor'], coords: buildCoords(17.4468, 78.5026),
      },
      {
        name: 'Gachibowli Comedy Night', venue: 'Gachibowli Stadium', address: 'Gachibowli, Hyderabad',
        description: 'Featuring three national touring stand-up comedians.',
        price: 49.00, date: new Date('2025-12-01'), time: '7:30 PM - 9:30 PM',
        genres: ['Comedy', 'Entertainment'], coords: buildCoords(17.4401, 78.3489),
      }
    ]);
    console.log("🌱 Database seeded successfully with 3 events!");
  } catch (err) {
    console.error("❌ Seeding error:", err);
  } finally {
    await mongoose.disconnect();
    console.log("🔌 Disconnected from MongoDB");
  }
})();