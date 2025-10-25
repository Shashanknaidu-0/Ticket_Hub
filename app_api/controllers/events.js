const mongoose = require('mongoose');
// ⚠️ Removed: const Event = mongoose.model('Event'); 
// We will retrieve the model within each function to ensure it's registered.

/* ----------------- Helpers (Adapted from source patterns) ----------------- */
const sendError = (res, status, message, error = null) => {
  console.error(message, error || '');
  return res.status(status).json({ message, error });
};
const buildCoords = (lat, lng) => {
    const la = parseFloat(lat);
    const lo = parseFloat(lng);
    if (isNaN(la) || isNaN(lo)) return null;
    return [lo, la]; // [lng, lat]
};
// --- End Helpers ---


/* ----------------- Event CRUD ----------------- */

// GET /api/events (Events List)
module.exports.eventsList = async (req, res) => {
  try {
    const Event = mongoose.model('Event'); // 🟢 Retrieve model here
    const docs = await Event.find({});
    return res.status(200).json(docs);
  } catch (err) {
    return sendError(res, 500, 'Error fetching events', err);
  }
};

// POST /api/events (Create Event)
module.exports.eventsCreate = async (req, res) => {
  try {
    const Event = mongoose.model('Event'); // 🟢 Retrieve model here
    const coords = buildCoords(req.body.lat, req.body.lng);
    if (!coords) return sendError(res, 400, 'Invalid coordinates');

    const event = await Event.create({
      name: req.body.name, venue: req.body.venue, address: req.body.address,
      description: req.body.description, price: parseFloat(req.body.price) || 0,
      date: req.body.date, time: req.body.time,
      genres: req.body.genres ? req.body.genres.split(',').map(g => g.trim()) : [],
      coords: coords
    });
    return res.status(201).json(event);
  } catch (err) {
    return sendError(res, 400, 'Error creating event', err);
  }
};

// GET /api/events/:eventid (Read One Event)
module.exports.eventsReadOne = async (req, res) => {
  try {
    const Event = mongoose.model('Event'); // 🟢 Retrieve model here
    const { eventid } = req.params;
    if (!mongoose.isValidObjectId(eventid)) { return sendError(res, 400, 'Invalid event ID'); }
    const doc = await Event.findById(eventid);
    if (!doc) return sendError(res, 404, 'Event not found');
    return res.status(200).json(doc);
  } catch (err) {
    return sendError(res, 500, 'Error fetching event', err);
  }
};

// 🟢 PUT /api/events/:eventid (Update Event)
module.exports.eventsUpdateOne = async (req, res) => {
  try {
    const Event = mongoose.model('Event'); // 🟢 Retrieve model here
    const { eventid } = req.params;
    if (!mongoose.isValidObjectId(eventid)) { return sendError(res, 400, 'Invalid event ID'); }
    
    const coords = buildCoords(req.body.lat, req.body.lng);
    if (!coords) return sendError(res, 400, 'Invalid coordinates');
    
    const updated = await Event.findByIdAndUpdate(
      eventid,
      {
        name: req.body.name, venue: req.body.venue, address: req.body.address,
        description: req.body.description, price: parseFloat(req.body.price) || 0,
        date: req.body.date, time: req.body.time,
        genres: req.body.genres ? req.body.genres.split(',').map(g => g.trim()) : [],
        coords: coords
      },
      { new: true, runValidators: true }
    );
    
    if (!updated) return sendError(res, 404, 'Event not found');
    return res.status(200).json(updated);
  } catch (err) {
    return sendError(res, 400, 'Error updating event', err);
  }
};

// 🟢 DELETE /api/events/:eventid (Delete Event)
module.exports.eventsDeleteOne = async (req, res) => {
  try {
    const Event = mongoose.model('Event'); // 🟢 Retrieve model here
    const { eventid } = req.params;
    if (!mongoose.isValidObjectId(eventid)) { return sendError(res, 400, 'Invalid event ID'); }
    
    const deleted = await Event.findByIdAndDelete(eventid);
    if (!deleted) return sendError(res, 404, 'Event not found');
    
    return res.status(204).json({ message: 'Event deleted' });
  } catch (err) {
    return sendError(res, 500, 'Error deleting event', err);
  }
};


/* ----------------- Booking CRUD (Nested in Event) ----------------- */

// POST /api/events/:eventid/bookings (Create Booking)
module.exports.bookingsCreate = async (req, res) => {
  try {
    const Event = mongoose.model('Event'); // 🟢 Retrieve model here
    const { eventid } = req.params;
    if (!mongoose.isValidObjectId(eventid)) { return sendError(res, 400, 'Invalid event ID'); }
    const event = await Event.findById(eventid);
    if (!event) return sendError(res, 404, 'Event not found');
    
    const booking = {
      customerName: req.body.name, customerEmail: req.body.email,
      tickets: parseInt(req.body.tickets, 10), notes: req.body.notes
    };
    
    event.bookings.push(booking);
    await event.save();
    
    return res.status(201).json(event.bookings[event.bookings.length - 1]);
  } catch (err) {
    return sendError(res, 400, 'Error creating booking', err);
  }
};

// GET /api/events/:eventid/bookings/:bookingid (Read One Booking)
module.exports.bookingsReadOne = async (req, res) => {
  try {
    const Event = mongoose.model('Event'); // 🟢 Retrieve model here
    const { eventid, bookingid } = req.params;
    const event = await Event.findById(eventid);
    if (!event) return sendError(res, 404, 'Event not found');
    
    const booking = event.bookings.id(bookingid);
    if (!booking) return sendError(res, 404, 'Booking not found');
    
    return res.status(200).json(booking);
  } catch (err) {
    return sendError(res, 500, 'Error fetching booking', err);
  }
};

// 🟢 PUT /api/events/:eventid/bookings/:bookingid (Update Booking)
module.exports.bookingsUpdateOne = async (req, res) => {
  try {
    const Event = mongoose.model('Event'); // 🟢 Retrieve model here
    const { eventid, bookingid } = req.params;
    if (!mongoose.isValidObjectId(eventid)) { return sendError(res, 400, 'Invalid event ID'); }
    
    const event = await Event.findById(eventid);
    if (!event) return sendError(res, 404, 'Event not found');
    
    const booking = event.bookings.id(bookingid);
    if (!booking) return sendError(res, 404, 'Booking not found');
    
    booking.customerName = req.body.name || booking.customerName;
    booking.customerEmail = req.body.email || booking.customerEmail;
    booking.tickets = req.body.tickets ? parseInt(req.body.tickets, 10) : booking.tickets; 
    booking.notes = req.body.notes || booking.notes;

    await event.save();
    return res.status(200).json(booking);
  } catch (err) {
    return sendError(res, 400, 'Error updating booking', err);
  }
};

// 🟢 DELETE /api/events/:eventid/bookings/:bookingid (Delete Booking)
module.exports.bookingsDeleteOne = async (req, res) => {
  try {
    const Event = mongoose.model('Event'); // 🟢 Retrieve model here
    const { eventid, bookingid } = req.params;
    if (!mongoose.isValidObjectId(eventid)) { return sendError(res, 400, 'Invalid event ID'); }
    
    const event = await Event.findById(eventid);
    if (!event) return sendError(res, 404, 'Event not found');
    
    const booking = event.bookings.id(bookingid);
    if (!booking) return sendError(res, 404, 'Booking not found');
    
    booking.remove();
    await event.save();
    
    return res.status(204).json({ message: 'Booking deleted' });
  } catch (err) {
    return sendError(res, 500, 'Error deleting booking', err);
  }
};