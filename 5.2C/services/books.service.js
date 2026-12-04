const Book = require('../models/book.model');

const getAllBooks = () => Book.find({}, { _id: 0, __v: 0 });

const getBookById = (id) => Book.findOne({ id }, { _id: 0, __v: 0 });

module.exports = {
  getAllBooks,
  getBookById
};
