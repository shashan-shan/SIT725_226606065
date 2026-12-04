// Import the service
const booksService = require('../services/books.service');

// GET /api/books
exports.getAllBooks = async (req, res) => {
  const items = await booksService.getAllBooks();
  res.status(200).json({
    statusCode: 200,
    data: items,
    message: 'Books retrieved using service'
  });
};

// GET /api/books/:id
exports.getBookById = async (req, res) => {
  const book = await booksService.getBookById(req.params.id);
  if (!book) {
    return res.status(404).json({
      statusCode: 404,
      data: null,
      message: `Book with id '${req.params.id}' not found`
    });
  }
  res.status(200).json({
    statusCode: 200,
    data: book,
    message: 'Book retrieved using service'
  });
};
