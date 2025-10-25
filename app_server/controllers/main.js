/* controllers/main.js */

// Sign In GET
const signin = (req, res) => {
  res.render('signin', { title: 'Sign In to TicketHub' });
};

// Sign In POST (Dummy implementation)
const doSignin = (req, res) => {
  const { email, password } = req.body;
  console.log("Sign In Submitted:", email, password);
  res.render('signin', { title: 'Sign In to TicketHub', message: 'Login successful (dummy)' });
};

// Register GET
const register = (req, res) => {
  res.render('register', { title: 'Register for TicketHub' });
};

// Register POST (Dummy implementation)
const doRegister = (req, res) => {
  const { name, email, password } = req.body;
  console.log("Register Submitted:", name, email, password);
  res.render('register', { title: 'Register for TicketHub', message: 'Registration successful (dummy)' });
};

module.exports = {
  signin,
  doSignin,
  register,
  doRegister
};