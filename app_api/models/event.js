const mongoose = require('mongoose');

// 1. Booking Schema
const bookingSchema = new mongoose.Schema({
  customerName: { type: String, required: [true, 'Customer name is required'] },
  customerEmail: { type: String, required: [true, 'Email is required'] },
  tickets: { type: Number, required: [true, 'Ticket quantity is required'], min: 1 },
  notes: String,
  bookedOn: { type: Date, default: Date.now }
});

// 2. Event Schema
const eventSchema = new mongoose.Schema({
  name: { type: String, required: [true, 'Event name is required'], trim: true },
  venue: { type: String, required: [true, 'Venue is required'], trim: true },
  address: { type: String, required: [true, 'Address is required'], trim: true },
  description: { type: String, required: true },
  price: { type: Number, default: 0, min: 0 },
  date: { type: Date, required: true },
  time: String,
  genres: { type: [String], default: [] },
  coords: { 
      type: [Number],
      required: [true, 'Coordinates are required'],
      validate: {
          validator: function (value) { return value.length === 2; },
          message: 'Coordinates must be [lng, lat]',
      },
  }, 
  bookings: [bookingSchema] 
}, { timestamps: true });

// Create a 2dsphere index for location search
eventSchema.index({ coords: '2dsphere' });

// ⚠️ Register the model
mongoose.model('Event', eventSchema); // <-- This is the only line that must register the schema