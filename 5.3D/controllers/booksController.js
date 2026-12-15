const booksService = require("../services/books.service");

// Send an error back to the client
function sendError(res, err, next) {
  if (!err.status) return next(err); // goes to the 500 handler
  res.status(err.status).json({
    statusCode: err.status,
    data: null,
    message: err.message,
    errors: err.errors,
  });
}

// GET /api/books
exports.getAllBooks = async (req, res) => {
  const items = await booksService.getAllBooks();
  res.status(200).json({
    statusCode: 200,
    data: items,
    message: "Books retrieved successfully",
  });
};

// GET /api/books/:id
exports.getBookById = async (req, res) => {
  const book = await booksService.getBookById(req.params.id);
  if (!book) {
    return res.status(404).json({
      statusCode: 404,
      data: null,
      message: `Book with id '${req.params.id}' not found`,
    });
  }
  res.status(200).json({
    statusCode: 200,
    data: book,
    message: "Book retrieved using service",
  });
};

// POST /api/books
exports.createBook = async (req, res, next) => {
  try {
    const book = await booksService.createBook(req.body);
    res
      .status(201)
      .json({ statusCode: 201, data: book, message: "Book created" });
  } catch (err) {
    sendError(res, err, next);
  }
};

// PUT /api/books/:id
exports.updateBook = async (req, res, next) => {
  try {
    const book = await booksService.updateBook(req.params.id, req.body);
    res
      .status(200)
      .json({ statusCode: 200, data: book, message: "Book updated" });
  } catch (err) {
    sendError(res, err, next);
  }
};
