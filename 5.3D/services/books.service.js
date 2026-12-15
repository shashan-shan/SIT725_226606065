const mongoose = require("mongoose");
const Book = require("../models/book.model");

//fields allowed in a request
const ALLOWED_FIELDS = [
  "id",
  "title",
  "author",
  "year",
  "genre",
  "summary",
  "price",
];

//Create and return an error
function httpError(status, message, errors = []) {
  const err = new Error(message);
  err.status = status;
  err.errors = errors;
  return err;
}

// Get all books
const getAllBooks = () => Book.find({}, { _id: 0, __v: 0 });

// Get one exact book
const getBookById = (id) => Book.findOne({ id }, { _id: 0, __v: 0 });

// Check the body for any fields that are forigen
function checkFields(body) {
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    throw httpError(400, "Request body must be a JSON object");
  }
  const unknown = [];
  for (const key in body) {
    if (!ALLOWED_FIELDS.includes(key)) {
      unknown.push(key);
    }
  }
  if (unknown.length > 0) {
    throw httpError(400, `Unknown field(s) not allowed: ${unknown.join(", ")}`);
  }
}

// Formate database errors into messages before sending
function cleanError(err) {
  if (err.status) {
    return err;
  }

  if (err instanceof mongoose.Error.ValidationError) {
    const errors = [];

    for (const field in err.errors) {
      const problem = err.errors[field];
      let message;

      if (problem.name === "CastError") {
        message = `${field} has the wrong type`;
      } else {
        message = problem.message;
      }

      errors.push({ field: field, message: message });
    }

    return httpError(400, "Validation failed", errors);
  }

  if (err.code === 11000) {
    return httpError(409, "A book with this id already exists");
  }

  return err;
}

// Create a book
async function createBook(body) {
  try {
    checkFields(body);
    if (await Book.exists({ id: body.id })) {
      throw httpError(409, `A book with id '${body.id}' already exists`);
    }
    const book = new Book(body);
    await book.save(); // schema checks run here
    return book.toJSON();
  } catch (err) {
    throw cleanError(err);
  }
}

// Update a book (all fields must be sent and id is immutable)
async function updateBook(id, body) {
  try {
    checkFields(body);
    if (body.id !== undefined && body.id !== id) {
      throw httpError(400, "id cannot be changed");
    }
    const book = await Book.findOne({ id });
    if (!book) {
      throw httpError(404, `Book with id '${id}' not found`);
    }
    book.overwrite({ ...body, id: book.id }); // replace all fields, keep the same id
    await book.save(); // same schema checks as create
    return book.toJSON();
  } catch (err) {
    throw cleanError(err);
  }
}

module.exports = { getAllBooks, getBookById, createBook, updateBook };
