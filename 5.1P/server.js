const express = require('express');
const path = require('path');

const PORT = 3000;

//Init app & express
const app = express();
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

//Routes
const booksRoutes = require('./routes/books.routes');
app.use('/api/books', booksRoutes);

//404 and error handlers
app.use((req, res) => res.status(404).json({ message: 'Not found' }));
app.use((err, _req, res, _next) => {
  console.error(err);
  res.status(500).json({ message: 'Server error' });
});

//Start server
app.listen(PORT, () => console.log(`Server is running at http://localhost:${PORT}`));