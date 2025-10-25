// --- Core modules ---
const express      = require('express');
const path         = require('path');
const cookieParser = require('cookie-parser');
const bodyParser   = require('body-parser');
const logger       = require('morgan');

// ⚠️ Hardcoded DB connection
require('./app_api/models/db'); 

// --- Routes ---
const apiRoutes = require('./app_api/routes/index'); 
const webRoutes = require('./app_server/routes/index'); 

// --- Init app ---
const app = express();

// --- View engine setup ---
app.set('views', path.join(__dirname, 'app_server', 'views')); 
app.set('view engine', 'pug');

// --- Middleware ---
app.use(logger('dev'));
app.use(express.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));

// --- Routes ---
app.use('/', webRoutes);       
app.use('/api', apiRoutes);    

// --- 404 handler ---
app.use((req, res) => {
  res.status(404);
  res.render('error', { 
    title: '404 - TicketHub Page Not Found', 
    message: 'Sorry, the page you requested could not be found.',
    status: 404,
    error: {} 
  });
});

// --- Start server ---
const port = 6000; // ⚠️ HARDCODED PORT 6000
app.listen(port, () => {
  console.log(`✅ TicketHub Express server running at http://localhost:${port}`);
});

module.exports = app;