const express = require('express');
const router = express.Router();
// Controllers (browser layer)
const ctrlEvents = require('../controllers/events');
const ctrlOthers = require('../controllers/others');
const ctrlMain = require('../controllers/main'); 

/* ----------------- Event Pages (Dynamic) ----------------- */

// Home page (list of events)
router.get('/', ctrlEvents.homelist);

// 🟢 FIX: STATIC route for ADD must come BEFORE dynamic ID route
router.get('/event/add', ctrlEvents.addEventForm); // ⬅️ MOVED TO TOP
router.post('/event/add', ctrlEvents.doAddEvent);

// Event info page (Read One)
router.get('/event/:eventid', ctrlEvents.eventInfo); // ⬅️ MOVED AFTER ADD ROUTE

// Edit event form (Update)
router.get('/event/:eventid/edit', ctrlEvents.editEventForm);
router.post('/event/:eventid/edit', ctrlEvents.doEditEvent);

// Delete event
router.post('/event/:eventid/delete', ctrlEvents.doDeleteEvent);

/* ----------------- Booking Pages (Dynamic) ----------------- */

// Add booking form (Create)
router.get('/event/:eventid/booking/add', ctrlEvents.addBookingForm);
router.post('/event/:eventid/booking/add', ctrlEvents.doAddBooking);

/* ----------------- Other Pages ----------------- */
router.get('/about', ctrlOthers.about);
router.get('/signin', ctrlMain.signin);
router.post('/signin', ctrlMain.doSignin);
router.get('/register', ctrlMain.register);
router.post('/register', ctrlMain.doRegister);

module.exports = router;