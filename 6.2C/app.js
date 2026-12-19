const express = require('express');
const path = require('path');

const app = express();
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// Routes
const booksRoutes = require('./routes/books.routes');
app.use('/api/books', booksRoutes);

// 404 handler
function notFound(req, res) {
  res.status(404).json({ message: 'Not found' });
}

// Error handler
function errorHandler(err, req, res, next) {
  console.error(err);
  res.status(500).json({ message: 'Server error' });
}

app.use(notFound);
app.use(errorHandler);

module.exports = app;
