const express = require('express');
const { connectDB } = require('./config/db');
const app = express();
const port = process.env.PORT || 3000;

// Connect to MongoDB
connectDB();

// Body parser
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// set the view engine to ejs
app.set('view engine', 'ejs');

// routes
app.use('/profile', require('./routes/profile')());
app.use('/api/comments', require('./routes/comments')());
app.use('/api/users', require('./routes/users')());

// Fallback for root
app.get('/', (req, res) => res.redirect('/profile/default'));

// start server
if (process.env.NODE_ENV !== 'test') {
    app.listen(port, () => {
        console.log('Express started. Listening on %s', port);
    });
}

module.exports = app;
