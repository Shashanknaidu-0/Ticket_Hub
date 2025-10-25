const axios = require("axios");
// API URL uses the port defined in app.js
const apiUrl = "http://localhost:6000/api/events"; 

/* ========= HOMEPAGE: List all Events (Dynamic Data) ========= */
const homelist = async (req, res) => {
  try {
    const response = await axios.get(apiUrl); 
    const events = response.data; 
    
    res.render("index", {
      title: "TicketHub - Find & Book Events in Hyderabad",
      pageHeader: { title: "TicketHub", strapline: "Book tickets for the best events near you!" },
      events: events,
      apiBaseUrl: apiUrl 
    });
  } catch (err) {
    console.error("❌ Error loading events from API:", err.message);
    res.render("error", { title: "Error", message: "Could not load events from the API. Check API server (port 6000) and Atlas connection.", error: err });
  }
};

/* ========= EVENT DETAILS (Dynamic Read One) ========= */
const eventInfo = async (req, res) => {
    try {
        const eventid = req.params.eventid;
        // Fetch specific event data using the dynamic ID
        const response = await axios.get(`${apiUrl}/${eventid}`); 
        const event = response.data;
        
        res.render("event-info", {
            title: event.name,
            event: event 
        });
    } catch (err) {
        console.error("❌ Error loading event details:", err.message);
        res.render("error", { title: "Event Not Found", message: "Error loading event details." });
    }
};

/* ========= ADD EVENT (Create) ========= */
// ... existing functions ...

// ... existing functions ...

/* ========= ADD EVENT (Create) ========= */
const addEventForm = (req, res) => {
    // 🟢 This correctly loads the form view
    res.render("event-form", { title: "Add New Event", pageHeader: { title: "Add Event" } });
};

const doAddEvent = async (req, res) => {
    const apiUrl = "http://localhost:6000/api/events"; 
    // ... postData setup ...
    const postData = {
        name: req.body.name,
        venue: req.body.venue,
        address: req.body.address,
        description: req.body.description,
        price: req.body.price,
        date: req.body.date,
        time: req.body.time,
        genres: req.body.genres,
        lat: req.body.lat,
        lng: req.body.lng
    };

    try {
        await axios.post(apiUrl, postData); 
        res.redirect("/"); // 🟢 Successful redirect
    } catch (err) {
        console.error("❌ Error adding event:", err.message);
        // 🟢 FIX: Render a generic error view here, NOT the specific 'Event Not Found' message.
        res.render("error", { 
            title: "Error Creating Event", 
            message: "API or Mongoose validation failed. Try again.", 
            error: err.response ? err.response.data : err 
        });
    }
};

// ... rest of the file ...

/* ========= EDIT EVENT (Update) ========= */
const editEventForm = async (req, res) => {
    try {
        const eventid = req.params.eventid;
        const response = await axios.get(`${apiUrl}/${eventid}`); // Fetch current data
        
        res.render("event-edit-form", {
            title: `Edit ${response.data.name}`,
            pageHeader: { title: `Edit ${response.data.name}` },
            event: response.data
        });
    } catch (err) {
        console.error("❌ Error loading event for editing:", err.message);
        res.render("error", { message: "Event not found", error: err });
    }
};
const doEditEvent = async (req, res) => {
    try {
        const eventid = req.params.eventid;
        await axios.put(`${apiUrl}/${eventid}`, req.body); // PUT updated data to API
        res.redirect(`/event/${eventid}`);
    } catch (err) {
        console.error("❌ Error updating event:", err.message);
        res.render("error", { message: "Error updating event", error: err });
    }
};

/* ========= DELETE EVENT (Delete) ========= */
const doDeleteEvent = async (req, res) => {
    try {
        const eventid = req.params.eventid;
        await axios.delete(`${apiUrl}/${eventid}`); // DELETE request
        res.redirect("/");
    } catch (err) {
        console.error("❌ Error deleting event:", err.message);
        res.render("error", { message: "Error deleting event", error: err });
    }
};

/* ========= BOOKING FORM (Create) ========= */
// ⚠️ FIX: Updated to fetch ID from req.params
const addBookingForm = async (req, res) => {
    try {
        const eventid = req.params.eventid;
        // Fetch event details to display name in the form
        const response = await axios.get(`${apiUrl}/${eventid}`); 

        res.render("event-booking-form", {
            title: `Book Tickets for ${response.data.name}`,
            pageHeader: { title: `Book Tickets for ${response.data.name}` },
            event: response.data // Pass the full event object
        });
    } catch (err) {
        console.error("❌ Error loading booking form:", err.message);
        res.render("error", { message: "Error loading booking form", error: err });
    }
};

const doAddBooking = async (req, res) => {
    try {
        const eventid = req.params.eventid;
        // POST booking data to the nested API endpoint
        await axios.post(`${apiUrl}/${eventid}/bookings`, {     
            name: req.body.name, 
            email: req.body.email,
            tickets: parseInt(req.body.tickets, 10), 
            notes: req.body.notes
        });
        res.redirect(`/event/${eventid}`);
    } catch (err) {
        console.error("❌ Error saving booking:", err.message);
        res.render("error", { message: "Error saving booking", error: err });
    }
};

module.exports = {
  homelist, eventInfo, 
  addEventForm, doAddEvent, editEventForm, doEditEvent, doDeleteEvent, 
  addBookingForm, doAddBooking
};