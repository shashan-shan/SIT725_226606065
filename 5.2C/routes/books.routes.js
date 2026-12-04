const express = require('express');
const router = express.Router();

// Import all controllers from index.js
const Controllers = require('../controllers');

// Map endpoints to controller functions
router.get('/', Controllers.booksController.getAllBooks);
router.get('/:id', Controllers.booksController.getBookById);

module.exports = router;