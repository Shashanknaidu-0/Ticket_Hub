
const about = (req, res) => {
  res.render('generic-text', {
    title: 'About TicketHub',
    content: `
      TicketHub helps you find and book tickets for all types of events in your city. 
      This application was built as a demo using the MEAN stack (MongoDB, Express, and Node.js) 
      to demonstrate MVC patterns and front-end development using Pug and Bootstrap.
    `
  });
};

module.exports = {
  about
};