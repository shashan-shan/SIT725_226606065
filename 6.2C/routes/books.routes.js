const express = require('express');
const router = express.Router();

const Controllers = require('../controllers');

router.get('/', Controllers.booksController.getAllBooks);
router.get('/:id', Controllers.booksController.getBookById);
router.get('/:id/age', Controllers.booksController.getBookAge);

module.exports = router;
