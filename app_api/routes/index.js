const express = require('express');
const router = express.Router();
const ctrlEvents = require('../controllers/events'); 

/* ----------------- Event (Location) Routes ----------------- */
router.get('/events', ctrlEvents.eventsList); // GET all [cite: 193]
router.post('/events', ctrlEvents.eventsCreate); // POST new [cite: 193]
router.get('/events/:eventid', ctrlEvents.eventsReadOne); // GET one [cite: 193]
router.put('/events/:eventid', ctrlEvents.eventsUpdateOne); // PUT update [cite: 194]
router.delete('/events/:eventid', ctrlEvents.eventsDeleteOne); // DELETE [cite: 194]

/* ----------------- Booking (Review) Routes ----------------- */
router.post('/events/:eventid/bookings', ctrlEvents.bookingsCreate); // POST new booking [cite: 194]
router.get('/events/:eventid/bookings/:bookingid', ctrlEvents.bookingsReadOne); // GET one booking [cite: 195]
router.put('/events/:eventid/bookings/:bookingid', ctrlEvents.bookingsUpdateOne); // PUT update [cite: 195]
router.delete('/events/:eventid/bookings/:bookingid', ctrlEvents.bookingsDeleteOne); // DELETE [cite: 195]

module.exports = router;