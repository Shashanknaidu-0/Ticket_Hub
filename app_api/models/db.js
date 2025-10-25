const mongoose = require('mongoose');

// ⚠️ HARDCODED: Using the Atlas URI directly. Ensure this string is correct.
// Replace <YOUR_PASSWORD> and host with your verified credentials.
const dbURI = "mongodb+srv://shashanknaidu1st_db_user:shashankdontforget@cluster0.x4sbg73.mongodb.net/TicketHub?retryWrites=true&w=majority";

mongoose.set('strictQuery', true);
mongoose.connect(dbURI); // Corrected simple syntax

// Connection Event Handlers
mongoose.connection.on('connected', () => {
  console.log(`✅ Mongoose connected to ${dbURI}`);
});
mongoose.connection.on('error', err => {
  console.log('❌ Mongoose connection error:', err);
});
mongoose.connection.on('disconnected', () => {
  console.log('⚠️ Mongoose disconnected');
});

// Graceful Shutdown Function
const gracefulShutdown = (msg, cb) => {
  mongoose.connection.close(() => {
    console.log(`🔌 Mongoose disconnected through ${msg}`);
    cb();
  });
};

// Nodemon restart logic
process.once('SIGUSR2', () => {
  gracefulShutdown('nodemon restart', () => process.kill(process.pid, 'SIGUSR2'));
});

// App termination logic
process.on('SIGINT', () => gracefulShutdown('app termination', () => process.exit(0)));

// Platform shutdown logic
process.on('SIGTERM', () => gracefulShutdown('platform shutdown', () => process.exit(0)));

// Load models exactly once
require('./event');