const booksService = require('../services/books.service');
const calculations = require('../utils/calculations');

// Sends a 404 reply when a book is missing
function sendNotFound(res, id) {
  res.status(404).json({
    statusCode: 404,
    data: null,
    message: `Book with id '${id}' not found`
  });
}

// GET /api/books
exports.getAllBooks = (req, res) => {
  const items = booksService.getAllBooks();
  res.status(200).json({
    statusCode: 200,
    data: items,
    message: 'Books retrieved using service'
  });
};

// GET /api/books/:id
exports.getBookById = (req, res) => {
  const id = req.params.id;
  const book = booksService.getBookById(id);

  if (!book) {
    return sendNotFound(res, id);
  }

  res.status(200).json({
    statusCode: 200,
    data: book,
    message: 'Book retrieved using service'
  });
};

// GET /api/books/:id/age
exports.getBookAge = (req, res) => {
  const id = req.params.id;
  const book = booksService.getBookById(id);

  if (!book) {
    return sendNotFound(res, id);
  }

  const currentYear = new Date().getFullYear();
  const age = calculations.getBookAge(book.year, currentYear);

  res.status(200).json({
    statusCode: 200,
    data: { id: book.id, title: book.title, age: age },
    message: 'Book age calculated'
  });
};
